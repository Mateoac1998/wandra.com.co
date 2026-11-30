import { NextResponse } from 'next/server';
import { products } from '../../../lib/catalog';
import { getSupabaseAdmin } from '../../../lib/supabase/admin';
import { getShippingQuote, ShippingQuoteError, type ShippingRate, type ShippingQuoteInput, type ShipmentSnapshot } from '../../../lib/envia';

import { inferShippingLogistics } from '../../../lib/shipping-logistics';

export const runtime = 'nodejs';
export const maxDuration = 60;

type CheckoutInput = {
  items?: { sku?: string; quantity?: number }[];
  customer?: { fullName?: string; email?: string; phone?: string; documentType?: string; documentNumber?: string; department?: string; stateCode?: string; city?: string; address?: string };
  shipping?: { optionId?: string; price?: number };
};

const variantIndex = new Map(products.flatMap((product) => product.variants.map((variant) => [variant.sku, { product, variant }] as const)));

function required(value: unknown) { return typeof value === 'string' && value.trim().length > 0; }

/**
 * Origen al que Mercado Pago devuelve al comprador y envía el webhook.
 * Tolera `NEXT_PUBLIC_SITE_URL` sin esquema (`wandra.com.co`), con barra final o con ruta, y siempre
 * usa el dominio canónico sin `www` (el carrito y el consentimiento viven en localStorage, por origen).
 * Devuelve null si ni la variable ni el origen de la solicitud producen una URL válida.
 */
function resolveReturnOrigin(configured: string | undefined, requestUrl: string) {
  const candidates = [configured?.trim(), new URL(requestUrl).origin];
  for (const candidate of candidates) {
    if (!candidate) continue;
    try {
      const url = new URL(/^https?:\/\//i.test(candidate) ? candidate : `https://${candidate}`);
      if (url.hostname === 'www.wandra.com.co') url.hostname = 'wandra.com.co';
      return url.origin;
    } catch { /* se prueba el siguiente candidato */ }
  }
  return null;
}

/** Clasifica el error de Supabase para el log del servidor (nunca se envía al navegador). */
function classifyOrderInsertError(error: { code?: string; message?: string }) {
  const message = (error.message || '').toLowerCase();
  const code = error.code || '';
  if (/invalid api key|jwt|apikey/.test(message) || code === 'PGRST301' || code === 'PGRST302') return 'llave de Supabase inválida o revocada (revisa SUPABASE_SERVICE_ROLE_KEY y NEXT_PUBLIC_SUPABASE_URL en Vercel)';
  if (/fetch failed|network|timeout|econn|enotfound|<html|unexpected token/.test(message)) return 'no hubo respuesta válida de Supabase (proyecto pausado, URL equivocada o red)';
  if (code === '42P01' || code === 'PGRST205' || code === 'PGRST204' || code === '42703') return 'la tabla `orders` o alguna de sus columnas no existe en este proyecto de Supabase';
  if (code === '42501') return 'permisos insuficientes sobre `orders` (RLS o grants)';
  if (code === '23502' || code === '23505' || code === '23514' || code === '23503') return 'una restricción de `orders` rechazó la fila (NOT NULL, UNIQUE, CHECK o FK)';
  if (code === '22P02' || code === '22003' || code === '42804') return 'un valor no encaja con el tipo de columna (por ejemplo total_amount entero con decimales)';
  return 'causa no clasificada: revisa code/message/details/hint';
}

export async function POST(request: Request) {
  const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;
  if (!accessToken) return NextResponse.json({ error: 'El pago aún no está configurado. Agrega MERCADOPAGO_ACCESS_TOKEN en Vercel.' }, { status: 503 });

  let input: CheckoutInput;
  try { input = await request.json(); } catch { return NextResponse.json({ error: 'Solicitud inválida.' }, { status: 400 }); }
  const customer = input.customer;
  if (!customer || !required(customer.fullName) || !required(customer.email) || !required(customer.phone) || !required(customer.documentType) || !required(customer.documentNumber) || !required(customer.city) || (!required(customer.department) && !required(customer.stateCode)) || !required(customer.address)) {
    return NextResponse.json({ error: 'Completa los datos requeridos para la compra, la factura y el envío.' }, { status: 400 });
  }
  if (!Array.isArray(input.items) || !input.items.length) return NextResponse.json({ error: 'Tu carrito está vacío.' }, { status: 400 });

  const requested = new Map<string, number>();
  for (const item of input.items) {
    const sku = item?.sku;
    const quantity = item?.quantity;
    if (!sku || typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1 || quantity > 24 || !variantIndex.has(sku)) {
      return NextResponse.json({ error: 'Uno de los productos del carrito ya no está disponible. Actualiza la página e inténtalo de nuevo.' }, { status: 400 });
    }
    requested.set(sku, Math.min((requested.get(sku) || 0) + quantity, 24));
  }

  // Prices are rebuilt from the server catalog, never trusted from the browser.
  const items = [...requested.entries()].map(([sku, quantity]) => {
    const entry = variantIndex.get(sku)!;
    return { id: sku, title: `${entry.product.name} · ${entry.variant.label}`, description: entry.product.description, quantity, currency_id: 'COP', unit_price: entry.variant.price };
  });
  const safeCustomer = customer as Required<NonNullable<CheckoutInput['customer']>>;

  let shippingRate: ShippingRate;
  let shipment: ShipmentSnapshot;
  try {
    const shippingInput: ShippingQuoteInput = {
      city: safeCustomer.city,
      department: safeCustomer.department,
      stateCode: safeCustomer.stateCode,
      address: safeCustomer.address,
      items: items.map((item) => {
        const { product, variant } = variantIndex.get(item.id)!;
        return { ...item, logistics: inferShippingLogistics(product.name, variant.label) };
      }),
    };
    const { rates, origin, destination, packages } = await getShippingQuote(shippingInput);
    const selectedRate = rates.find((rate) => rate.id === input.shipping?.optionId);
    if (!selectedRate) {
      return NextResponse.json({ error: 'La tarifa seleccionada ya no está disponible. Vuelve a cotizar el envío.' }, { status: 400 });
    }
    if (typeof input.shipping?.price !== 'number' || !Number.isFinite(input.shipping.price) || input.shipping.price !== selectedRate.price) {
      return NextResponse.json({ error: 'La tarifa de envío cambió. Vuelve a cotizar y confirma el nuevo total antes de pagar.' }, { status: 409 });
    }
    shippingRate = selectedRate;
    shipment = {
      origin,
      destination: {
        name: safeCustomer.fullName.trim(),
        phone: safeCustomer.phone.trim(),
        email: safeCustomer.email.trim(),
        street: safeCustomer.address.trim(),
        city: destination.city,
        state: destination.state,
        country: destination.country,
        postalCode: destination.postalCode || undefined,
      },
      packages,
    };
  } catch (error) {
    const message = error instanceof ShippingQuoteError
      ? error.message
      : 'No fue posible verificar la tarifa de envío.';
    console.error('Shipping checkout error', error);
    return NextResponse.json({ error: message }, { status: 422 });
  }

  const shippingItem = {
    id: `shipping-${shippingRate.id}`,
    title: `Envío · ${shippingRate.carrier} ${shippingRate.service}`,
    description: shippingRate.deliveryDays ? `Entrega estimada: ${shippingRate.deliveryDays} días` : 'Entrega nacional',
    quantity: 1,
    currency_id: 'COP',
    unit_price: shippingRate.price,
  };
  const paymentItems = [...items, shippingItem];
  const totalAmount = paymentItems.reduce((total, item) => total + (item.unit_price * item.quantity), 0);

  // Las URLs de retorno y del webhook se resuelven ANTES de registrar el pedido: si la configuración es
  // inválida no se crea un pedido `pending` huérfano ni se lanza una excepción sin controlar.
  const baseUrl = resolveReturnOrigin(process.env.NEXT_PUBLIC_SITE_URL, request.url);
  if (!baseUrl) {
    console.error('[checkout] NEXT_PUBLIC_SITE_URL inválida y sin origen de respaldo', { configured: process.env.NEXT_PUBLIC_SITE_URL });
    return NextResponse.json({ error: 'El sitio no está configurado correctamente para recibir pagos.', code: 'site_url_invalid' }, { status: 503 });
  }
  const notificationUrl = new URL('/api/webhooks/mercadopago', baseUrl);

  let orderId: string;
  try {
    const supabase = getSupabaseAdmin();
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        customer_name: safeCustomer.fullName.trim(),
        customer_email: safeCustomer.email.trim(),
        customer_phone: safeCustomer.phone.trim(),
        shipping_address: safeCustomer.address.trim(),
        shipping_city: `${safeCustomer.city.trim()}, ${(safeCustomer.department?.trim() || safeCustomer.stateCode?.trim())}`,
        total_amount: totalAmount,
        status: 'pending',
        items: { products: items, shipping: shippingRate, shipment },
      })
      .select('id')
      .single();

    if (orderError || !order) {
      // Sin datos del comprador: solo la información del error y el total, para ubicar la causa en los logs de Vercel.
      console.error('[checkout] order_insert_failed', {
        diagnosis: orderError ? classifyOrderInsertError(orderError) : 'Supabase no devolvió la fila insertada',
        code: orderError?.code,
        message: orderError?.message,
        details: orderError?.details,
        hint: orderError?.hint,
        totalAmount,
      });
      return NextResponse.json({ error: 'No fue posible registrar el pedido.', code: 'order_insert_failed' }, { status: 500 });
    }
    orderId = order.id;
  } catch (error) {
    console.error('[checkout] supabase_unavailable', error instanceof Error ? error.message : error);
    return NextResponse.json({ error: 'La base de datos no está configurada correctamente.', code: 'supabase_unavailable' }, { status: 503 });
  }

  const [firstName, ...lastName] = safeCustomer.fullName.trim().split(/\s+/);

  const response = await fetch('https://api.mercadopago.com/checkout/preferences', {
    method: 'POST',
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      items: paymentItems,
      external_reference: orderId,
      notification_url: notificationUrl.href,
      payer: { name: firstName, surname: lastName.join(' '), email: safeCustomer.email.trim(), phone: { number: safeCustomer.phone.trim() }, identification: { type: safeCustomer.documentType, number: safeCustomer.documentNumber.trim() } },
      back_urls: { success: `${baseUrl}/compra/resultado?estado=aprobado&referencia=${orderId}`, failure: `${baseUrl}/compra/resultado?estado=rechazado&referencia=${orderId}`, pending: `${baseUrl}/compra/resultado?estado=pendiente&referencia=${orderId}` },
      auto_return: 'approved',
    }),
  });
  const result = await response.json().catch(() => null) as { init_point?: string } | null;
  if (!response.ok || !result?.init_point) {
    console.error('Mercado Pago preference error', response.status, result);
    return NextResponse.json({ error: 'No fue posible iniciar el pago. Verifica la configuración de Mercado Pago e inténtalo nuevamente.' }, { status: 502 });
  }

  return NextResponse.json({ init_point: result.init_point, orderId });
}

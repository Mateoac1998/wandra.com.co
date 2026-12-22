const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const rates = [
  { id: 'coordinadora::standard', carrier: 'coordinadora', service: 'standard', price: 9000, currency: 'COP' },
  { id: 'tcc::standard', carrier: 'tcc', service: 'standard', price: 11000, currency: 'COP' },
];

function checkout({ siteUrl = 'https://example.com', insertError = null } = {}) {
  const captured = { orders: [], preferences: [] };
  const source = fs.readFileSync(path.join(__dirname, '../app/api/checkout/route.ts'), 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  const module = { exports: {} };
  new Function('module', 'exports', 'require', 'fetch', 'process', compiled)(module, module.exports, (id) => {
    if (id === 'next/server') return { NextResponse: { json: (data, options) => Response.json(data, options) } };
    if (id.endsWith('/catalog')) return { products: [{ name: 'Kombucha', description: 'Test', variants: [{ sku: 'KC050', label: '500 ml', price: 12000 }] }] };
    if (id.endsWith('/envia')) return {
      ShippingQuoteError: Error,
      getShippingQuote: async ({ items }) => ({
        rates,
        origin: { street: 'Test origin', city: '63001000', state: 'QU', country: 'CO' },
        destination: { city: '05266000', state: 'AN', country: 'CO', postalCode: '' },
        packages: items.map((item) => item.logistics),
      }),
    };
    if (id.endsWith('/shipping-logistics')) return { inferShippingLogistics: () => ({ weight: .82, length: 6, width: 6, height: 24.4 }) };
    if (id.endsWith('/supabase/admin')) return { getSupabaseAdmin: () => ({
      from: () => ({ insert: (order) => { captured.orders.push(order); return { select: () => ({ single: async () => (insertError ? { data: null, error: insertError } : { data: { id: 'order-test' }, error: null }) }) }; } }),
    }) };
    throw new Error(id);
  }, async (_url, options) => {
    captured.preferences.push(JSON.parse(options.body));
    return Response.json({ init_point: 'https://example.com/pay' });
  }, { env: { MERCADOPAGO_ACCESS_TOKEN: 'test-only', NEXT_PUBLIC_SITE_URL: siteUrl } });
  return { post: module.exports.POST, captured };
}

const request = (optionId, price) => new Request('https://example.com/api/checkout', {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
    items: [{ sku: 'KC050', quantity: 2 }],
    customer: { fullName: 'Test Buyer', email: 'buyer@example.com', phone: '3000000000', documentType: 'CC', documentNumber: '1000', city: 'Envigado', department: 'Antioquia', address: 'Test address' },
    shipping: { optionId, price },
  }),
});

test('chosen carrier and shipping amount are persisted and added once to Mercado Pago', async () => {
  const { post, captured } = checkout();
  const response = await post(request('tcc::standard', 11000));
  assert.equal(response.status, 200);
  assert.equal(captured.orders[0].total_amount, 35000);
  assert.deepEqual(captured.orders[0].items.shipping, rates[1]);
  assert.deepEqual(captured.orders[0].items.shipment.destination, {
    name: 'Test Buyer', email: 'buyer@example.com', phone: '3000000000', street: 'Test address',
    city: '05266000', state: 'AN', country: 'CO', postalCode: undefined,
  });
  assert.equal(captured.orders[0].items.shipment.packages[0].weight, .82);
  assert.equal(captured.preferences[0].external_reference, 'order-test');
  assert.equal(captured.preferences[0].items.at(-1).unit_price, 11000);
  assert.equal(captured.preferences[0].items.reduce((sum, item) => sum + item.unit_price * item.quantity, 0), 35000);
});

test('a stale or tampered shipping price cannot create an order or preference', async () => {
  const { post, captured } = checkout();
  const response = await post(request('tcc::standard', 1));
  assert.equal(response.status, 409);
  assert.equal(captured.orders.length, 0);
  assert.equal(captured.preferences.length, 0);
});

test('NEXT_PUBLIC_SITE_URL sin esquema o con www no rompe el checkout y vuelve al dominio con www', async () => {
  for (const siteUrl of ['wandra.com.co', 'www.wandra.com.co', 'https://www.wandra.com.co/', ' https://wandra.com.co ']) {
    const { post, captured } = checkout({ siteUrl });
    const response = await post(request('tcc::standard', 11000));
    assert.equal(response.status, 200, siteUrl);
    assert.equal(captured.preferences[0].notification_url, 'https://www.wandra.com.co/api/webhooks/mercadopago', siteUrl);
    assert.match(captured.preferences[0].back_urls.success, /^https:\/\/www\.wandra\.com\.co\/compra\/resultado\?estado=aprobado&referencia=order-test$/, siteUrl);
  }
});

test('una NEXT_PUBLIC_SITE_URL inválida cae al origen de la solicitud en lugar de lanzar una excepción', async () => {
  const { post, captured } = checkout({ siteUrl: 'http://' });
  const response = await post(request('tcc::standard', 11000));
  assert.equal(response.status, 200);
  assert.equal(captured.preferences[0].notification_url, 'https://example.com/api/webhooks/mercadopago');
});

test('si Supabase rechaza el pedido responde 500 con código estable, sin llamar a Mercado Pago ni filtrar el error', async () => {
  const logged = [];
  const original = console.error;
  console.error = (...args) => logged.push(args);
  try {
    const { post, captured } = checkout({ insertError: { code: 'PGRST301', message: 'Invalid API key', details: 'x', hint: 'y' } });
    const response = await post(request('tcc::standard', 11000));
    assert.equal(response.status, 500);
    assert.deepEqual(await response.json(), { error: 'No fue posible registrar el pedido.', code: 'order_insert_failed' });
    assert.equal(captured.preferences.length, 0);
    const entry = logged.find((args) => args[0] === '[checkout] order_insert_failed');
    assert.ok(entry);
    assert.match(entry[1].diagnosis, /llave de Supabase/);
    assert.equal(entry[1].code, 'PGRST301');
    assert.equal(JSON.stringify(entry).includes('buyer@example.com'), false);
  } finally { console.error = original; }
});

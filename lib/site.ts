const DEFAULT_SITE_URL = 'https://www.wandra.com.co';

/**
 * Origen canónico del sitio: `NEXT_PUBLIC_SITE_URL` con respaldo en https://www.wandra.com.co.
 * El dominio canónico es siempre el que lleva `www` (en Vercel, `wandra.com.co` redirige con 308 a `www.wandra.com.co`):
 * si la variable apunta al dominio sin `www` se normaliza, para que sitemap, canonical y metadatos nunca mezclen los dos hosts.
 */
function resolveSiteUrl(raw: string | undefined) {
  try {
    const url = new URL((raw ?? '').trim() || DEFAULT_SITE_URL);
    if (url.hostname === 'www.wandra.com.co' || url.hostname === 'wandra.com.co') {
      url.hostname = 'www.wandra.com.co';
      url.protocol = 'https:';
    }
    return url.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
export const CANONICAL_SITE_URL = SITE_URL;

import { media } from '@/lib/media';

export const site = {
  name: 'Wandra Herencia Saludable',
  shortName: 'Wandra',
  description: 'Kombucha artesanal, ghee y alimentos vivos producidos en Quindío, Colombia. Cuidamos tu bienestar con fermentos naturales.',
  instagram: 'https://www.instagram.com/wandra_herencia_saludable/',
  facebook: process.env.NEXT_PUBLIC_WANDRA_FACEBOOK_URL || 'https://www.facebook.com/WandraHerenciaSaludable',
  tiktok: 'https://www.tiktok.com/@wandra_saludable',
  pinterest: 'https://co.pinterest.com/herenciawandrama/?actingBusinessId=1144899673929169193',
  whatsapp: process.env.NEXT_PUBLIC_WANDRA_WHATSAPP_URL || 'https://wa.me/573214320429',
  email: 'Herenciawandra.ma@gmail.com',
  location: 'Armenia, Quindío, Colombia',
  logo: media.logo,
};

export function whatsappUrl(message: string) {
  if (!site.whatsapp) return '/contacto';
  const url = new URL(site.whatsapp);
  url.searchParams.set('text', message);
  return url.toString();
}

export function whatsappProductUrl(productName: string, presentation?: string) {
  const product = presentation ? `${productName} (${presentation})` : productName;
  return whatsappUrl(`Hola, estoy interesado(a) en ${product}. ¿Me comparten disponibilidad y cómo puedo comprarlo?`);
}

export function whatsappWholesaleUrl() {
  return whatsappUrl('Hola, quiero solicitar el catálogo mayorista de kombucha Wandra. Mi negocio es: ___, estoy en: ___ y me interesan estas presentaciones: ___.');
}

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

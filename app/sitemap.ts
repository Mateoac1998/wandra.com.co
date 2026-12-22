import type { MetadataRoute } from 'next';
import { getPublishedArticles } from '@/lib/blog';
import { products } from '@/lib/catalog';
import { CANONICAL_SITE_URL } from '@/lib/site';

// Vuelve a evaluar las fechas de publicación cada hora (valor de PUBLISH_REVALIDATE_SECONDS en lib/blog).
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '/',
    '/productos',
    '/mayoristas',
    '/nosotros',
    '/contacto',
    '/preguntas-frecuentes',
    '/politicas',
    '/guias',
  ];

  return [
    ...pages.map((path) => ({ url: new URL(path, CANONICAL_SITE_URL).href })),
    ...products.map((product) => ({
      url: new URL(`/productos/${product.slug}`, CANONICAL_SITE_URL).href,
    })),
    ...getPublishedArticles().map((article) => ({
      url: new URL(`/guias/${article.slug}`, CANONICAL_SITE_URL).href,
      lastModified: article.updated ?? article.published,
    })),
  ];
}

import { articles } from '@/content/guias';
import { CANONICAL_SITE_URL } from '@/lib/site';

type ArticleParagraph = { heading: string; text: string };

export type Article = {
  slug: string;
  title: string;
  description: string;
  published: string;
  /** Fecha de la última revisión de fondo (AAAA-MM-DD). Solo alimenta `lastModified` del sitemap. */
  updated?: string;
  category: string;
  /** Grupo temático para el seguimiento SEO (kombucha o ghee). No se muestra al público. */
  cluster?: 'kombucha' | 'ghee';
  /** Palabra clave principal que la guía busca posicionar. No se muestra al público. */
  palabraClave?: string;
  /** Slugs de guías relacionadas: se muestran al final, solo si ya están publicadas. */
  related?: string[];
  image?: { src: string; alt: string };
  /** Foto que se ve al inicio de la guía. No altera Open Graph ni JSON-LD (esos usan `image`). */
  heroImage?: { src: string; alt: string };
  /** Entre 2 y 4 ideas breves que se muestran en un recuadro antes del texto. */
  keyPoints?: string[];
  /** Slug del producto del catálogo que se muestra como tarjeta al final. */
  productSlug?: string;
  body: (ArticleParagraph & { subsections?: ArticleParagraph[] })[];
  sources?: { title: string; url: string }[];
};

// Base de las guías para canonical, Open Graph y JSON-LD: mismo dominio canónico (sin www) que el resto del sitio.
export const guidesCanonicalUrl = `${CANONICAL_SITE_URL}/guias`;
export const guidesUrl = guidesCanonicalUrl;

// Las guías con fecha futura se preparan con anticipación y se publican solas.
// `published` es la fecha de salida (AAAA-MM-DD, hora de Colombia): desde ese día aparecen en el
// listado, en su URL y en el sitemap; antes de ese día no existen para nadie.
export const PUBLISH_TIME_ZONE = 'America/Bogota';
// Segundos que tarda el sitio en volver a evaluar las fechas. Cada página que depende de ellas
// declara su propio `export const revalidate` con este mismo valor (Next exige un literal).
export const PUBLISH_REVALIDATE_SECONDS = 3600;

export function todayInColombia(now: Date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: PUBLISH_TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

export function isPublished(article: Pick<Article, 'published'>, now: Date = new Date()) {
  return article.published <= todayInColombia(now);
}

export function formatArticleDate(date: string) {
  return new Intl.DateTimeFormat('es-CO', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
}


export { articles };

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

/** Guías ya publicadas, de la más reciente a la más antigua. */
export function getPublishedArticles(now: Date = new Date()) {
  return articles
    .filter((article) => isPublished(article, now))
    .sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : 0));
}

/** Una guía solo existe para el público desde su fecha de publicación. */
export function getPublishedArticle(slug: string, now: Date = new Date()) {
  const article = getArticle(slug);
  return article && isPublished(article, now) ? article : undefined;
}

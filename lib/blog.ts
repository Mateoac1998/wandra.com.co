import { media } from '@/lib/media';
import { CANONICAL_SITE_URL } from '@/lib/site';

type ArticleParagraph = { heading: string; text: string };

export type Article = {
  slug: string;
  title: string;
  description: string;
  published: string;
  category: string;
  image?: { src: string; alt: string };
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

export const articles: Article[] = [
  {
    slug: 'kombucha-artesanal-producto-vivo-conservacion',
    title: 'Kombucha Artesanal: ¿Por qué es un producto vivo y cómo debes conservarlo en casa?',
    description: 'Descubre qué hace viva a la kombucha artesanal de Wandra, elaborada en Armenia, Quindío, y cómo conservarla refrigerada entre 0 y 6 °C.',
    published: '2026-11-16',
    category: 'Kombucha',
    image: media.jamaicaGallery[0],
    body: [
      {
        heading: '¿Qué hace que la kombucha sea un producto vivo?',
        text: 'La kombucha es té fermentado por un cultivo de bacterias y levaduras conocido como SCOBY. En Wandra elaboramos nuestra kombucha artesanal en Armenia, Quindío, y la embotellamos sin pasteurizar. Por eso conserva microorganismos vivos que pueden seguir activos dentro de la botella.',
        subsections: [
          {
            heading: 'Qué aporta la fermentación viva',
            text: 'El cultivo transforma parte del azúcar del té en compuestos que le dan acidez y aroma. El gas producido durante la fermentación aporta burbujas. La acidez y la efervescencia son dos de las cualidades que distinguen a la kombucha de un té frío.',
          },
        ],
      },
      {
        heading: 'Cómo conservar la kombucha en casa',
        text: 'Guarda la kombucha Wandra en la nevera entre 0 y 6 °C, según la indicación de su etiqueta. En una bebida sin pasteurizar, el frío ralentiza la fermentación y ayuda a limitar los cambios de sabor y la acumulación de presión en la botella.',
        subsections: [
          {
            heading: 'Antes de abrirla',
            text: 'Al recibirla, guárdala en la nevera, en posición vertical y sin agitarla. Mantenla refrigerada hasta el momento de servir y revisa la fecha y las indicaciones de la etiqueta.',
          },
          {
            heading: 'Después de abrirla',
            text: 'Ábrela despacio mientras esté fría. Si queda kombucha, cierra bien la botella, devuélvela a la nevera y sigue el plazo de consumo indicado en el envase.',
          },
        ],
      },
    ],
    sources: [
      {
        title: 'BC Centre for Disease Control · Guía de conservación de kombucha y jun',
        url: 'https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.11%20Kombucha%20and%20Jun.pdf',
      },
    ],
  },
  {
    slug: 'guia-definitiva-kombucha',
    title: 'Kombucha: guía para conocerla y disfrutarla',
    description: 'Una introducción clara a la bebida fermentada, su proceso y formas de servirla.',
    published: '2025-02-12', category: 'Kombucha',
    body: [
      { heading: '¿Qué es la kombucha?', text: 'La kombucha es una bebida fermentada que parte de té endulzado y un cultivo vivo conocido como SCOBY. El resultado es una bebida de sabor ácido, ligeramente dulce y con burbujas naturales.' },
      { heading: '¿Cómo se elabora?', text: 'El té preparado se deja fermentar con el cultivo. Después, se puede combinar con ingredientes que aportan distintos perfiles de sabor. En Wandra el tiempo y la refrigeración forman parte del cuidado del producto.' },
      { heading: 'Cómo disfrutarla', text: 'Sírvela bien fría. Puedes tomarla sola, acompañar una comida o usarla como base de una bebida sin alcohol. Si es la primera vez que la pruebas, empieza con una porción pequeña y observa cómo te sienta.' },
      { heading: 'Conservación', text: 'Mantén la kombucha refrigerada y consulta la etiqueta de cada producto para conocer sus ingredientes, fecha y recomendaciones de consumo.' },
    ],
  },
  {
    slug: 'que-es-la-kombucha',
    title: '¿Qué es la kombucha?',
    description: 'De dónde viene, qué papel cumple el SCOBY y qué esperar de su sabor.',
    published: '2025-01-28', category: 'Kombucha',
    body: [
      { heading: 'Una bebida fermentada', text: 'La kombucha se prepara tradicionalmente con té, azúcar y un cultivo simbiótico de bacterias y levaduras. Durante el proceso, el cultivo transforma el perfil del té.' },
      { heading: 'El sabor', text: 'Cada receta puede ser distinta: más cítrica, floral, frutal o especiada. La acidez y la efervescencia son parte de su carácter.' },
      { heading: 'Información responsable', text: 'La kombucha es un alimento, no un medicamento. Si tienes una condición de salud, estás en embarazo o tienes dudas sobre su consumo, consulta a un profesional de la salud.' },
    ],
  },
  {
    slug: 'ghee-en-la-cocina',
    title: 'Ghee en la cocina: una guía práctica',
    description: 'Qué es el ghee y maneras sencillas de incorporarlo a tus preparaciones.',
    published: '2024-12-18', category: 'Ghee',
    body: [
      { heading: 'Qué es el ghee', text: 'El ghee es mantequilla clarificada. Se usa por su sabor y por la forma en que acompaña preparaciones dulces y saladas.' },
      { heading: 'Ideas para usarlo', text: 'Puedes usarlo en salteados, arroces, vegetales asados o sobre una tostada. La cantidad y la receta dependen del gusto de cada persona.' },
      { heading: 'Elige con información', text: 'Revisa siempre la etiqueta del producto para conocer ingredientes, alérgenos, porción sugerida y modo de conservación.' },
    ],
  },
];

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

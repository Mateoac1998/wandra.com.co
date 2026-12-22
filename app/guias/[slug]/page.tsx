import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { formatArticleDate, getPublishedArticle, getPublishedArticles, guidesCanonicalUrl, guidesUrl } from '@/lib/blog';
import { formatCOP, getProduct } from '@/lib/catalog';
import { media } from '@/lib/media';
import { site } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

/** Convierte `[texto](enlace)` en enlaces destacados; los externos se abren en otra pestaña y llevan ↗. */
function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\([^)\s]+\))/g).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (!match) return part;
    const [, label, href] = match;
    return <ExternalAwareLink key={index} href={href}>{label}</ExternalAwareLink>;
  });
}

function ExternalAwareLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = /^https?:\/\//.test(href);
  return (
    <a className="article-link" href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}{external && <span aria-hidden="true"> ↗</span>}
    </a>
  );
}

const defaultImage = { src: media.hero, alt: 'Botellas y caja de kombucha artesanal Wandra' };

// Vuelve a evaluar las fechas de publicación cada hora (valor de PUBLISH_REVALIDATE_SECONDS en lib/blog).
// Las guías con fecha futura no se generan en el build; la primera visita después de su fecha las crea.
export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return getPublishedArticles().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getPublishedArticle((await params).slug);
  if (!article) notFound();
  const url = `${guidesCanonicalUrl}/${article.slug}`;
  const image = article.image ?? defaultImage;
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.description,
      url,
      locale: 'es_CO',
      siteName: site.name,
      publishedTime: article.published,
      images: [{ url: image.src, alt: image.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: [{ url: image.src, alt: image.alt }],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = getPublishedArticle((await params).slug);
  if (!article) notFound();
  const url = `${guidesUrl}/${article.slug}`;
  const related = (article.related ?? [])
    .map((slug) => getPublishedArticle(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const product = article.productSlug ? getProduct(article.productSlug) : undefined;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    inLanguage: 'es-CO',
    image: [(article.image ?? defaultImage).src],
    datePublished: article.published,
    dateModified: article.updated ?? article.published,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: { '@type': 'Organization', name: site.name, url: new URL('/nosotros', url).href },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      logo: { '@type': 'ImageObject', url: new URL(site.logo, url).href },
    },
  };

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: new URL('/', url).href },
      { '@type': 'ListItem', position: 2, name: 'Guías', item: guidesUrl },
      { '@type': 'ListItem', position: 3, name: article.title, item: url },
    ],
  };

  return (
    <main className="content-page article-page">
      <article>
        <header className="article-header">
          <a className="mini-logo" href="/" aria-label="Volver al inicio">Wandra</a>
          <a className="back-link" href="/guias">← Todas las guías</a>
          <p className="eyebrow">{article.category}</p>
          <h1 className="text-[clamp(2.15rem,6vw,5.5rem)]! leading-[1.05]! [overflow-wrap:anywhere]">{article.title}</h1>
          <p>{article.description}</p>
          <p>{site.name} · <time dateTime={article.published}>{formatArticleDate(article.published)}</time></p>
        </header>
        {article.heroImage && (
          <figure className="article-hero">
            <img src={article.heroImage.src} alt={article.heroImage.alt} width={1600} height={900} />
          </figure>
        )}
        <div className="article-body">
          {article.keyPoints && article.keyPoints.length > 0 && (
            <aside className="article-keypoints" aria-label="En pocas palabras">
              <p className="keypoints-title">En pocas palabras</p>
              <ul>{article.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
            </aside>
          )}
          {article.body.map((section) => (
            <section className="article-section" key={section.heading}>
              <h2 className="[overflow-wrap:anywhere]">{section.heading}</h2>
              <p>{renderInline(section.text)}</p>
              {section.subsections?.map((subsection) => (
                <div className="article-subsection" key={subsection.heading}>
                  <h3 className="mb-2 text-xl">{subsection.heading}</h3>
                  <p>{renderInline(subsection.text)}</p>
                </div>
              ))}
            </section>
          ))}
          {related.length > 0 && (
            <section>
              <h2>Sigue leyendo</h2>
              <ul className="article-links">
                {related.map((item) => (
                  <li key={item.slug}><a className="article-link" href={`/guias/${item.slug}`}>{item.title} <span aria-hidden="true">→</span></a></li>
                ))}
              </ul>
            </section>
          )}
          {article.sources && (
            <section>
              <h2>Fuentes</h2>
              <ul className="article-links">
                {article.sources.map(({ title, url }) => (
                  <li key={url}><a className="article-link" href={url} target="_blank" rel="noopener noreferrer">{title} <span aria-hidden="true">↗</span></a></li>
                ))}
              </ul>
            </section>
          )}
          {product && (
            <aside className="article-product">
              <img src={product.image} alt={product.name} width={440} height={550} loading="lazy" />
              <div>
                <p className="eyebrow">Del catálogo</p>
                <h2>{product.name}</h2>
                <p>Desde {formatCOP(Math.min(...product.variants.map((variant) => variant.price)))}</p>
                <a className="button button-dark" href={`/productos/${product.slug}`}>Ver ficha <span aria-hidden="true">↗</span></a>
              </div>
            </aside>
          )}
          <a className="button button-dark" href="/productos">Ver el catálogo de Wandra <span aria-hidden="true">↗</span></a>
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }} />
    </main>
  );
}

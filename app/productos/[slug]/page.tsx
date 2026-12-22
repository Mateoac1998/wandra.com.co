import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DEFAULT_STORAGE, formatCOP, getProduct, products } from '@/lib/catalog';
import { absoluteUrl, CANONICAL_SITE_URL, site } from '@/lib/site';
import { ProductGallery } from '@/components/product-gallery';
import { NativeProductGallery } from '@/components/native-product-gallery';
import { AddToCart } from '@/components/add-to-cart';
import { CartButton } from '@/components/cart-button';
import { TrackViewItem } from '@/components/track-view-item';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  const url = new URL(`/productos/${product.slug}`, CANONICAL_SITE_URL).href;
  return {
    title: product.seoTitle ?? product.name,
    description: product.seoDescription ?? product.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'es_CO',
      siteName: site.name,
      title: product.seoTitle ?? product.name,
      description: product.seoDescription ?? product.description,
      url,
      images: [{ url: absoluteUrl(product.image), alt: product.gallery?.[0]?.alt ?? product.name }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const lowestPrice = Math.min(...product.variants.map((variant) => variant.price));
  const schema = {
    '@context': 'https://schema.org', '@type': 'Product', name: product.name, sku: product.sku,
    image: (product.gallery?.map(({ src }) => src) ?? product.images ?? [product.image]).map(absoluteUrl), description: product.description,
    brand: { '@type': 'Brand', name: site.shortName },
    additionalProperty: product.sanitaryRegistration ? [{ '@type': 'PropertyValue', name: 'Registro sanitario RSA INVIMA', value: product.sanitaryRegistration }] : undefined,
    offers: product.variants.map((variant) => ({ '@type': 'Offer', url: absoluteUrl(`/productos/${product.slug}`), priceCurrency: 'COP', price: variant.price, sku: variant.sku, name: `${product.name} · ${variant.label}`, availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition' })),
  };
  return <main className="content-page product-page"><TrackViewItem items={product.variants.map((variant) => ({ sku: variant.sku, name: product.name, category: product.category, price: variant.price, quantity: 1 }))} value={lowestPrice} /><header className="product-top"><a className="mini-logo" href="/" aria-label="Volver al inicio">Wandra</a><a className="back-link" href="/productos">← Todos los productos</a><CartButton /></header><article className="product-detail"><div className="product-media">{product.gallery ? <NativeProductGallery photos={product.gallery} label={`Galería de ${product.name}`} priority /> : <ProductGallery images={product.images || [product.image]} alt={product.name} />}</div><div className="product-copy"><p className="eyebrow">{product.category}</p><h1>{product.name}</h1><p className="product-description">{product.description}</p>{product.about?.map((text) => <p className="product-about" key={text}>{text}</p>)}<div className="variant-list" aria-label="Presentaciones y precios">{product.variants.map((variant) => <div key={variant.sku}><span>{variant.label}</span><strong>{formatCOP(variant.price)}</strong></div>)}</div>{product.sanitaryRegistration && <p className="product-registry">Registro sanitario INVIMA: {product.sanitaryRegistration}. {product.storage ?? DEFAULT_STORAGE}</p>}{product.notice && <p className="product-registry">{product.notice}</p>}<p className="product-note">Precio desde {formatCOP(lowestPrice)}. El envío se confirma antes del despacho; es gratis desde $250.000, sujeto a cobertura.</p><AddToCart product={product} /></div></article><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /></main>;
}

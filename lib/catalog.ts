export type { Logistics } from './shipping-logistics';
export type Variant = { label: string; price: number; sku: string };

import { media } from '@/lib/media';

export type Product = {
  slug: string;
  name: string;
  sku: string;
  category: string;
  description: string;
  image: string;
  images?: string[];
  gallery?: { src: string; alt: string }[];
  variants: Variant[];
  sanitaryRegistration?: string;
  /** Título y descripción solo para buscadores (metaetiquetas). Si faltan, se usan `name` y `description`. */
  seoTitle?: string;
  seoDescription?: string;
  /** Párrafos visibles bajo la descripción de la ficha. */
  about?: string[];
  /** Condiciones de conservación que acompañan al registro sanitario. Por defecto: kombucha refrigerada. */
  storage?: string;
  /** Aviso de consumo responsable visible en la ficha. */
  notice?: string;
};

export const DEFAULT_STORAGE = 'Mantener refrigerado entre 0 y 6 °C.';
const KOMBUCHA_NOTICE = 'Solo para mayores de edad. No recomendada para mujeres embarazadas, lactantes ni personas sensibles a la cafeína.';
const KOMBUCHA_BASE = 'Esta kombucha parte de té negro, azúcar de caña y agua tratada, fermentados entre 7 y 14 días con un cultivo vivo de bacterias y levaduras en nuestra planta de Armenia, Quindío.';
const KOMBUCHA_LIVE = 'Es un producto vivo y sin pasteurizar: se conserva refrigerada entre 0 y 6 °C, dura hasta 4 meses en frío y puede formar pequeñas hebras o sedimentos, normales en una bebida fermentada sin pasteurizar.';

// Precios y SKU importados del export de WooCommerce suministrado por Wandra.
export const products: Product[] = [
  { slug: 'aceite-de-ajonjoli', name: 'Aceite de Ajonjolí', sku: 'AA030-P1', category: 'Aceites naturales', description: 'Aceite de ajonjolí para acompañar preparaciones cotidianas.', image: media.sesameOil, variants: [{ label: '500 ml', price: 42000, sku: 'AA050-H' }, { label: '1000 ml', price: 80000, sku: 'AA010-H' }] },
  { slug: 'aceite-de-coco', name: 'Aceite de Coco', sku: 'AC', category: 'Aceites naturales', description: 'Aceite de coco en presentaciones para la cocina y el cuidado diario.', image: media.coconutOil, variants: [{ label: '250 ml', price: 30000, sku: 'AC025' }, { label: '500 ml', price: 50000, sku: 'AC050' }, { label: '1000 ml', price: 85000, sku: 'AC100' }] },
  { slug: 'ghee', name: 'Ghee', sku: 'GH', category: 'Ghee', description: 'Ghee, mantequilla clarificada de vaca, elaborado en Armenia, Quindío con mantequilla fresca de productores campesinos de la región. Un solo ingrediente para saltear, hornear o untar.', image: media.ghee, variants: [{ label: '250 ml', price: 21000, sku: 'GH025' }, { label: '500 ml', price: 40000, sku: 'GH050' }, { label: '1000 ml', price: 80000, sku: 'GH100' }], sanitaryRegistration: 'RSA-0033798-2024', storage: 'Conservar bien cerrado y protegido de la luz; no requiere nevera. Una vez abierto, consumir en el menor tiempo posible.', seoTitle: 'Ghee, mantequilla clarificada', seoDescription: 'Ghee artesanal de Armenia, Quindío: mantequilla clarificada de vaca, un solo ingrediente. Frascos de 250, 500 y 1000 ml. Registro INVIMA. Envíos nacionales.', about: ['Elaboramos el ghee calentando mantequilla fresca de vaca a fuego lento durante horas, hasta separar el agua y los sólidos de la leche. Queda solo la grasa, que se envasa en frascos de vidrio. Ingrediente: mantequilla de vaca.', 'Su grasa resiste bien el calor, así que sirve para saltear, hornear, preparar arroces y vegetales o untar sobre pan y arepa.', 'Mantén el frasco bien cerrado, lejos de la luz y del calor directo. No necesita nevera; una vez abierto, consúmelo en el menor tiempo posible. Vida útil: 12 meses.', 'Contiene leche. En la clarificación el calor retira la caseína y la lactosa, pero pueden quedar trazas; si tienes alergia a la proteína de la leche, consulta con tu médico antes de consumirlo.'], },
  { slug: 'kombucha-cafe', name: 'Kombucha Café', sku: 'KC', category: 'Kombucha', description: 'Kombucha artesanal de té negro con infusión de café especial de origen colombiano. Fermentada en Armenia, Quindío y sin pasteurizar, lista para servir bien fría.', image: media.coffeeServed, variants: [{ label: '280 ml', price: 8000, sku: 'KC028' }, { label: '500 ml', price: 12000, sku: 'KC050' }], sanitaryRegistration: 'RSA-1563-2025', seoTitle: 'Kombucha de café artesanal', seoDescription: 'Kombucha de café artesanal fermentada en Armenia, Quindío. Sin pasteurizar, en 280 ml o 500 ml. Registro INVIMA RSA-1563-2025. Envíos nacionales.', notice: KOMBUCHA_NOTICE, about: [`${KOMBUCHA_BASE} Al final se saboriza con una infusión de café especial de origen colombiano.`, 'Tiene la acidez y las burbujas propias de la fermentación, con el sabor del café. Contiene cafeína del té y del café.', KOMBUCHA_LIVE], },
  { slug: 'kombucha-jengibre', name: 'Kombucha de Jengibre', sku: 'KJ', category: 'Kombucha', description: 'Kombucha artesanal de té negro con extracto natural de raíz de jengibre fresco. Fermentada en Armenia, Quindío y sin pasteurizar: ácida, fresca y con un toque especiado.', image: media.ginger, images: [media.ginger, media.gingerAlternate], variants: [{ label: '280 ml', price: 8000, sku: 'KJ028' }, { label: '500 ml', price: 12000, sku: 'KJ050' }], sanitaryRegistration: 'RSA-1563-2025', seoTitle: 'Kombucha de jengibre artesanal', seoDescription: 'Kombucha de jengibre artesanal fermentada en Armenia, Quindío. Sin pasteurizar, en 280 ml o 500 ml. Registro INVIMA RSA-1563-2025. Envíos nacionales.', notice: KOMBUCHA_NOTICE, about: [`${KOMBUCHA_BASE} Al final se saboriza con extracto natural de raíz de jengibre fresco.`, 'Tiene la acidez y las burbujas propias de la fermentación, con un toque fresco y especiado de jengibre. Contiene cafeína del té.', KOMBUCHA_LIVE], },
  { slug: 'kombucha-flor-de-jamaica', name: 'Kombucha Flor de Jamaica', sku: 'KFJ', category: 'Kombucha', description: 'Kombucha artesanal de té negro con infusión de flor de jamaica (Hibiscus sabdariffa). Fermentada en Armenia, Quindío y sin pasteurizar, de sabor frutal y ácido.', image: media.jamaicaGallery[0].src, gallery: media.jamaicaGallery, variants: [{ label: '280 ml', price: 8000, sku: 'KFJ028' }, { label: '500 ml', price: 12000, sku: 'KFJ050' }], sanitaryRegistration: 'RSA-1563-2025', seoTitle: 'Kombucha de flor de jamaica', seoDescription: 'Kombucha de flor de jamaica artesanal fermentada en Armenia, Quindío. Sin pasteurizar, 280 ml o 500 ml. Registro INVIMA RSA-1563-2025.', notice: KOMBUCHA_NOTICE, about: [`${KOMBUCHA_BASE} Al final se saboriza con una infusión de flor de jamaica (Hibiscus sabdariffa).`, 'Tiene la acidez y las burbujas propias de la fermentación, con un sabor frutal y ácido. Contiene cafeína del té.', KOMBUCHA_LIVE], },
  { slug: 'leche-dorada', name: 'Leche Dorada', sku: 'LD', category: 'Bebidas funcionales', description: 'Mezcla de especias para preparar una bebida cálida y aromática.', image: media.goldenMilk, variants: [{ label: '100 ml', price: 12000, sku: 'LD010' }, { label: '250 ml', price: 24000, sku: 'LD025' }] },
  { slug: 'mantequilla-de-macadamia', name: 'Mantequilla de Macadamia', sku: 'MM', category: 'Mantequillas', description: 'Mantequilla de macadamia de textura cremosa.', image: media.macadamiaCream, variants: [{ label: '100 ml', price: 22000, sku: 'MM010' }, { label: '250 ml', price: 44000, sku: 'MM025' }, { label: '500 ml', price: 80000, sku: 'MM050' }] },
  { slug: 'mantequilla-de-mani', name: 'Mantequilla de Maní', sku: 'MMA', category: 'Mantequillas', description: 'Mantequilla de maní para desayunos, snacks y recetas.', image: 'https://wandra.com.co/wp-content/uploads/2023/10/mani.jpg', variants: [{ label: '100 ml', price: 8000, sku: 'MMA010' }, { label: '250 ml', price: 18000, sku: 'MMA025' }, { label: '500 ml', price: 30000, sku: 'MMA050' }, { label: '1000 ml', price: 50000, sku: 'MMA100' }] },
  { slug: 'tahini-mantequilla-de-ajonjoli', name: 'Tahini · mantequilla de ajonjolí', sku: 'TH', category: 'Mantequillas', description: 'Pasta de ajonjolí para recetas dulces y saladas.', image: media.tahini, variants: [{ label: '100 ml', price: 16000, sku: 'TH010' }, { label: '250 ml', price: 30000, sku: 'TH025' }, { label: '500 ml', price: 52000, sku: 'TH050' }], seoTitle: 'Tahini, mantequilla de ajonjolí', seoDescription: 'Tahini (mantequilla de ajonjolí) de Wandra en frascos de 100, 250 y 500 ml, para hummus, aderezos y repostería. Despachos nacionales desde Armenia, Quindío.', },
  { slug: 'six-pack-kombucha-280-ml', name: 'Six pack de Kombucha 280 ml', sku: 'KSX280', category: 'Kombucha', description: 'Seis kombuchas de 280 ml para armar tu ritual de sabores.', image: media.pack280, variants: [{ label: '6 botellas de 280 ml', price: 42000, sku: 'KSX280' }], seoTitle: 'Six pack de kombucha 280 ml', seoDescription: 'Seis kombuchas artesanales de 280 ml, fermentadas en Armenia, Quindío y sin pasteurizar. Arma tu caja de sabores. Despachos nacionales desde Armenia.', },
  { slug: 'six-pack-kombucha-500-ml', name: 'Six pack de Kombucha 500 ml', sku: 'KSX500', category: 'Kombucha', description: 'Seis kombuchas de 500 ml para compartir o mantener tu nevera lista.', image: media.pack500, variants: [{ label: '6 botellas de 500 ml', price: 62000, sku: 'KSX500' }], seoTitle: 'Six pack de kombucha 500 ml', seoDescription: 'Seis kombuchas artesanales de 500 ml, fermentadas en Armenia, Quindío y sin pasteurizar, para compartir. Despachos nacionales desde Armenia.', },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatCOP(value: number) {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);
}

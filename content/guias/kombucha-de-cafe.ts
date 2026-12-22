import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "kombucha-de-cafe",
  title: "Kombucha de café: qué es y cómo disfrutarla",
  description: "Una base de té negro fermentado con infusión de café especial colombiano. Cómo es, cómo servirla y qué considerar por su cafeína.",
  published: "2027-03-09",
  category: "Kombucha",
  cluster: 'kombucha',
  heroImage: { src: media.coffeeServed, alt: 'Kombucha de café de Wandra servida en copa' },
  productSlug: 'kombucha-cafe',
  keyPoints: ["Es té negro fermentado con una infusión de café especial de origen colombiano.", "Reúne la cafeína del té y la del café: tómala con ese criterio.", "Es un producto sin pasteurizar: va entre 0 y 6 °C y se sirve muy fría."],
  related: ["kombucha-y-cafeina", "kombucha-flor-de-jamaica", "kombucha-de-jengibre"],
  body: [
    { heading: "Qué es", text: "La kombucha de café de Wandra es una kombucha artesanal de té negro a la que se le añade una infusión de café especial de origen colombiano. Se fermenta en Armenia, Quindío, y se embotella sin pasteurizar. Puedes ver su ficha en [Kombucha Café](/productos/kombucha-cafe)." },
    { heading: "A qué sabe", text: "Combina la acidez fresca de la fermentación con las notas tostadas y ligeramente amargas del café. No sabe a un café con gas ni a un café frío: es una bebida distinta, más seca, con carácter y un final aromático." },
    { heading: "Cómo servirla", text: "Muy fría y en copa, para que se aprecie el aroma. Va bien como alternativa al café frío a media tarde, con postres de chocolate o con quesos suaves. Ábrela despacio, con la botella bien fría, porque la fermentación sigue activa." },
    { heading: "La cafeína", text: "Esta kombucha reúne dos fuentes de cafeína, el té y el café. No hemos medido la cantidad por botella, así que no damos una cifra; si eres sensible a la cafeína, tómala temprano y cuenta una porción dentro de tu consumo del día. Más detalles en [Kombucha y cafeína](/guias/kombucha-y-cafeina)." },
    { heading: "Conservación y precauciones", text: "Mantenla entre 0 y 6 °C desde que la recibes y consúmela dentro del plazo indicado en la etiqueta. Para entender qué es la bebida desde cero, lee [¿Qué es la kombucha?](/guias/que-es-la-kombucha)." },
    { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
  ],
  sources: [
    { title: "BC Centre for Disease Control · Guía de conservación de kombucha y jun", url: "https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.11%20Kombucha%20and%20Jun.pdf" },
    { title: "FDA · ¿Cuánta cafeína es demasiada?", url: "https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much" },
  ],
};

import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "a-que-sabe-la-kombucha",
  title: "¿A qué sabe la kombucha? Guía para tu primera botella",
  description: "Ácida, fresca y con gas. Cómo es el sabor de la kombucha, qué esperar de cada sabor de Wandra y cómo servirla para probarla por primera vez.",
  published: "2027-02-19",
  category: "Kombucha",
  cluster: 'kombucha',
  heroImage: { src: media.hero, alt: 'Botellas y caja de kombucha artesanal Wandra' },
  productSlug: 'kombucha-jengibre',
  keyPoints: ["Es ácida, fresca y con gas, con un fondo de té.", "La acidez recuerda a la de un vinagre suave, porque la fermentación produce ácidos.", "Para tu primera vez: muy fría, en un vaso pequeño y con comida."],
  related: ["que-es-la-kombucha", "como-servir-y-combinar-la-kombucha", "kombucha-de-cafe"],
  body: [
    { heading: "Respuesta corta", text: "La kombucha sabe a un té frío, ácido y con gas. No es dulce como una gaseosa ni plana como un té: tiene un punto agrio que recuerda a un vinagre suave, porque la fermentación produce ácidos. A muchas personas les gusta de inmediato; a otras, les toma un par de sorbos." },
    { heading: "De qué depende el sabor", text: "Del tipo de té, del tiempo de fermentación y de lo que se añade después. En general, cuanto más fermenta, más ácida y seca resulta; con menos tiempo, queda más suave. En Wandra fermentamos entre 7 y 14 días y luego saborizamos." },
    { heading: "Qué esperar de cada sabor de Wandra", text: "Cada sabor se aprecia de forma distinta.", subsections: [
      { heading: "Café", text: "Notas tostadas y ligeramente amargas sobre la acidez de la fermentación. Ficha: [Kombucha Café](/productos/kombucha-cafe)." },
      { heading: "Jengibre", text: "Un picor suave y especiado que se queda en la garganta. Ficha: [Kombucha de Jengibre](/productos/kombucha-jengibre). Más en [Kombucha de jengibre](/guias/kombucha-de-jengibre)." },
      { heading: "Flor de Jamaica", text: "Frutal, ácida y refrescante, de color rojo intenso. Ficha: [Kombucha Flor de Jamaica](/productos/kombucha-flor-de-jamaica). Más en [Kombucha de flor de Jamaica](/guias/kombucha-flor-de-jamaica)." },
    ] },
    { heading: "Para tu primera vez", text: "Sírvela muy fría, entre 0 y 6 °C, en un vaso pequeño, y pruébala con comida: la acidez se equilibra con platos salados o grasos. Si no te convence al primer sorbo, inténtalo con un sabor distinto. Más ideas en [Cómo servir y combinar la kombucha](/guias/como-servir-y-combinar-la-kombucha)." },
    { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
  ],
  sources: [
    { title: "Clínica Mayo · Kombucha: ¿tiene beneficios para la salud?", url: "https://www.mayoclinic.org/health/kombucha-tea/an01658" },
    { title: "BC Centre for Disease Control · Guía de conservación de kombucha y jun", url: "https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.11%20Kombucha%20and%20Jun.pdf" },
  ],
};

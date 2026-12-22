import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "como-servir-y-combinar-la-kombucha",
  title: "Cómo servir y combinar la kombucha",
  description: "Temperatura, vaso y platos que acompañan bien a cada sabor de kombucha de Wandra: café, jengibre y flor de Jamaica.",
  published: "2027-01-15",
  category: "Kombucha",
  cluster: 'kombucha',
  heroImage: { src: media.ritual, alt: 'Dos kombuchas Wandra listas para compartir' },
  productSlug: 'kombucha-flor-de-jamaica',
  keyPoints: ["Sírvela muy fría, entre 0 y 6 °C, y ábrela despacio.", "El vidrio y un vaso transparente dejan ver el color y el gas.", "Cada sabor se lleva mejor con ciertos platos: café con postres, jengibre con comidas grasas o picantes, flor de Jamaica con ensaladas."],
  related: ["kombucha-de-cafe", "kombucha-de-jengibre", "kombucha-flor-de-jamaica"],
  body: [
    { heading: "Respuesta corta", text: "La kombucha se disfruta mejor muy fría, en un vaso de vidrio y sin prisa. Como es ácida y tiene gas, funciona como acompañante de comidas con grasa, sal o picante, y también sola, como pausa de media tarde." },
    { heading: "Temperatura y vaso", text: "Guárdala entre 0 y 6 °C y sácala de la nevera justo antes de servir. Ábrela despacio, como contamos en [Kombucha con gas: por qué burbujea y cómo abrirla](/guias/kombucha-con-gas-como-abrirla). Sírvela en un vaso o una copa de vidrio: deja ver el color y conserva mejor el aroma. Si prefieres añadir hielo, hazlo en el vaso y no en la botella." },
    { heading: "Qué combina con cada sabor", text: "Estas son sugerencias de servicio, no reglas.", subsections: [
      { heading: "Kombucha de café", text: "Va bien con postres de chocolate, quesos suaves y panes dulces, donde su carácter tostado y su acidez equilibran lo dulce. Ficha: [Kombucha Café](/productos/kombucha-cafe)." },
      { heading: "Kombucha de jengibre", text: "Su picor suave acompaña platos con grasa o con algo de picante, como frituras, carnes asadas o comida asiática. Ficha: [Kombucha de Jengibre](/productos/kombucha-jengibre)." },
      { heading: "Kombucha de flor de Jamaica", text: "Su acidez frutal refresca ensaladas, platos salados y entradas ligeras. Ficha: [Kombucha Flor de Jamaica](/productos/kombucha-flor-de-jamaica)." },
    ] },
    { heading: "Para compartir", text: "Una botella de 500 ml da para varios vasos pequeños, así cada persona prueba una porción y nadie se queda con una botella abierta fuera de la nevera. Si sobra, guárdala de inmediato en frío. Si quieres entender mejor la bebida, lee [¿Qué es la kombucha?](/guias/que-es-la-kombucha)." },
    { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
  ],
  sources: [
    { title: "BC Centre for Disease Control · Guía de conservación de kombucha y jun", url: "https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.11%20Kombucha%20and%20Jun.pdf" },
  ],
};

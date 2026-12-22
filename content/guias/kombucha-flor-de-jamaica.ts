import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "kombucha-flor-de-jamaica",
  title: "Kombucha de flor de Jamaica: qué es y a qué sabe",
  description: "La flor de Jamaica es el cáliz rojo de la roselle. Qué aporta a la kombucha, cómo se hace la de Wandra y cómo servirla.",
  published: "2027-01-26",
  category: "Kombucha",
  cluster: 'kombucha',
  heroImage: { src: media.jamaicaGallery[0].src, alt: 'Kombucha de flor de Jamaica de Wandra servida en una copa' },
  productSlug: 'kombucha-flor-de-jamaica',
  keyPoints: ["Lo que se usa es el cáliz rojo de la roselle (Hibiscus sabdariffa), no la flor ornamental.", "Aporta color rubí y un sabor frutal y ácido.", "La base es té negro (cafeína) y fermenta (alcohol residual): para mayores de edad."],
  related: ["que-es-la-kombucha", "kombucha-de-jengibre", "kombucha-y-cafeina"],
  body: [
    { heading: "Qué es la flor de Jamaica", text: "Lo que llamamos flor de Jamaica no son los pétalos, sino los cálices rojos y carnosos de la roselle (Hibiscus sabdariffa), una planta de origen africano que hoy se cultiva en muchas regiones tropicales. No es la misma flor ornamental que se ve en los jardines. Se usa para preparar infusiones, jarabes, mermeladas y salsas, y en varios países de América se conoce como agua de Jamaica." },
    { heading: "A qué sabe", text: "La infusión tiene un sabor ácido, frutal y refrescante, y un color rojo intenso. Al combinarla con una kombucha, esa acidez se suma a la de la fermentación: el resultado es una bebida fresca, frutal y bastante seca." },
    { heading: "Cómo se hace la de Wandra", text: "Partimos de té negro, azúcar de caña, agua tratada y cultivo, y añadimos una infusión de flor de Jamaica. La fermentamos en Armenia, Quindío, y la embotellamos sin pasteurizar; por eso debe mantenerse refrigerada entre 0 y 6 °C. Puedes verla en la ficha de [Kombucha Flor de Jamaica](/productos/kombucha-flor-de-jamaica)." },
    { heading: "Cómo servirla", text: "Muy fría y despacio al abrirla. Va bien en copa con hielo y una rodaja de naranja o limón, y acompaña comidas saladas, ensaladas y platos con grasa, donde su acidez refresca el paladar. Si quieres entender mejor la base, lee [¿Qué es la kombucha?](/guias/que-es-la-kombucha)." },
    { heading: "A tener en cuenta", text: "Aunque la infusión de flor de Jamaica por sí sola no contiene cafeína, nuestra kombucha parte de té negro y sí la contiene. Si tomas medicamentos o tienes una condición de salud, consulta con tu médico antes de consumirla con regularidad." },
    { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
  ],
  sources: [
    { title: "Universidad de Florida (IFAS) · Roselle", url: "https://gardeningsolutions.ifas.ufl.edu/plants/edibles/vegetables/roselle.html" },
    { title: "WebMD · ¿Qué es el hibisco?", url: "https://www.webmd.com/diet/hibiscus-tea-is-it-good-for-you" },
    { title: "NC State Extension · Roselle (Hibiscus sabdariffa)", url: "https://plants.ces.ncsu.edu/plants/sabdariffa-gossypiifolia/common-name/roselle/" },
  ],
};

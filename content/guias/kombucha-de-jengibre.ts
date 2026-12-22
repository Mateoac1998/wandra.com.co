import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "kombucha-de-jengibre",
  title: "Kombucha de jengibre: sabor, elaboración y precauciones",
  description: "Qué le aporta el jengibre a la kombucha, cómo hacemos la de Wandra y qué decir —y qué no— sobre sus supuestas propiedades.",
  published: "2027-02-09",
  category: "Kombucha",
  cluster: 'kombucha',
  heroImage: { src: media.ginger, alt: 'Kombucha de jengibre de Wandra' },
  productSlug: 'kombucha-jengibre',
  keyPoints: ["El jengibre es el rizoma de Zingiber officinale: aporta un toque picante y especiado.", "La de Wandra lleva extracto natural de raíz de jengibre fresco sobre té negro fermentado.", "Esta kombucha no se recomienda en embarazo ni lactancia; con medicamentos, consulta a tu médico."],
  related: ["kombucha-flor-de-jamaica", "para-que-sirve-la-kombucha", "kombucha-y-cafeina"],
  body: [
    { heading: "Qué es el jengibre", text: "Es el rizoma de una planta (Zingiber officinale) que se usa desde hace siglos como especia y en la cocina de muchos países. Su sabor es picante, cítrico y ligeramente dulce, y es uno de los ingredientes que mejor se combinan con la acidez de la kombucha." },
    { heading: "A qué sabe la kombucha de jengibre", text: "Al sabor ácido y fresco de la fermentación se suma un picor suave que se queda en la garganta. Es una de las kombuchas más especiadas y también una de las que mejor se lleva con comidas con grasa o picante, porque limpia el paladar." },
    { heading: "Cómo se hace la de Wandra", text: "Usamos té negro, azúcar de caña, agua tratada y cultivo, y añadimos extracto natural de raíz de jengibre fresco. La fermentamos en Armenia, Quindío, y la embotellamos sin pasteurizar: por eso se conserva entre 0 y 6 °C y se sirve bien fría. Puedes ver la ficha de [Kombucha de Jengibre](/productos/kombucha-jengibre)." },
    { heading: "Qué dice la ciencia del jengibre", text: "El Centro Nacional de Salud Complementaria e Integrativa de Estados Unidos (NCCIH) señala que el jengibre se ha usado de forma segura en muchos estudios, aunque por vía oral puede causar molestias abdominales, acidez o diarrea. No atribuimos propiedades de salud a nuestra kombucha de jengibre: la tomamos como lo que es, una bebida de sabor." },
    { heading: "Precauciones", text: "Según el NCCIH, la evidencia sobre el jengibre durante el embarazo no es concluyente, y las autoridades del Reino Unido han revisado el tema para los suplementos. Por eso, además de la advertencia general de esta guía (esta kombucha no se recomienda en embarazo ni lactancia), si tomas medicamentos o tienes una condición de salud consulta con tu profesional de salud antes de consumir jengibre con frecuencia. Para entender mejor la base, lee [¿Qué es la kombucha?](/guias/que-es-la-kombucha)." },
    { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
  ],
  sources: [
    { title: "NCCIH (NIH) · Jengibre", url: "https://www.nccih.nih.gov/health/ginger" },
    { title: "Gobierno del Reino Unido · Seguridad de los suplementos de jengibre en el embarazo", url: "https://www.gov.uk/government/publications/ginger/statement-on-the-safety-of-ginger-supplement-use-in-pregnancy" },
    { title: "Clínica Mayo · Kombucha: ¿tiene beneficios para la salud?", url: "https://www.mayoclinic.org/health/kombucha-tea/an01658" },
  ],
};

import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "como-elegir-una-buena-kombucha-artesanal",
  title: "Cómo elegir una buena kombucha artesanal: qué mirar en la etiqueta",
  description: "Seis cosas que revisar antes de comprar kombucha: conservación, ingredientes, registro sanitario, tabla nutricional, advertencias y fecha.",
  published: "2027-02-26",
  category: "Kombucha",
  cluster: 'kombucha',
  heroImage: { src: media.pack500, alt: 'Botellas de kombucha artesanal de Wandra de 500 ml' },
  productSlug: 'six-pack-kombucha-500-ml',
  keyPoints: ["Una kombucha viva debe venderse refrigerada y decirlo en la etiqueta.", "Busca el registro sanitario INVIMA, la tabla nutricional y las advertencias.", "Desconfía de promesas de salud: una buena etiqueta describe, no promete."],
  related: ["que-es-la-kombucha", "azucar-en-la-kombucha", "kombucha-para-restaurantes-y-tiendas"],
  body: [
    { heading: "Respuesta corta", text: "Una buena kombucha artesanal es la que dice con claridad qué lleva, cómo se conserva y quién la elabora. Antes de comprar, revisa seis cosas en la etiqueta y en el punto de venta; ninguna requiere conocimientos técnicos." },
    { heading: "Seis cosas que mirar", text: "Una lista corta para tener a mano.", subsections: [
      { heading: "1. Cómo se conserva", text: "Si es un producto vivo y sin pasteurizar, debe estar refrigerado en el punto de venta y la etiqueta debe indicarlo. Si la ves a temperatura ambiente durante horas, es mejor no comprarla. Más en [Kombucha artesanal: producto vivo y cómo conservarla](/guias/kombucha-artesanal-producto-vivo-conservacion)." },
      { heading: "2. Los ingredientes", text: "Deben ser pocos y reconocibles: té, azúcar, agua, cultivo y, según el sabor, fruta, flor, raíz o café. Desconfía de listas largas que no entiendas." },
      { heading: "3. El registro sanitario", text: "Un alimento procesado en Colombia debe mostrar su registro sanitario del INVIMA. La línea de kombucha de Wandra tiene el RSA-1563-2025." },
      { heading: "4. La tabla nutricional", text: "Indica el tamaño de la porción y los azúcares. Compara siempre por porción, no por botella." },
      { heading: "5. Las advertencias", text: "Una etiqueta responsable avisa de que contiene alcohol residual y cafeína, y de que es para mayores de edad y no se recomienda en embarazo ni lactancia. Lee más en [¿La kombucha tiene alcohol?](/guias/la-kombucha-tiene-alcohol)." },
      { heading: "6. La fecha y el lote", text: "Revisa la fecha de vencimiento y el número de lote; te permiten reclamar si algo no está bien." },
    ] },
    { heading: "Una señal de alerta", text: "Si una etiqueta promete curar, tratar o prevenir enfermedades, no es una buena señal: la evidencia sobre los beneficios de la kombucha es limitada. Una buena etiqueta describe el producto; no hace promesas médicas. Para entender la bebida desde cero, lee [¿Qué es la kombucha?](/guias/que-es-la-kombucha)." },
    { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
  ],
  sources: [
    { title: "BC Centre for Disease Control · Guía de conservación de kombucha y jun", url: "https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.11%20Kombucha%20and%20Jun.pdf" },
    { title: "Clínica Mayo · Kombucha: ¿tiene beneficios para la salud?", url: "https://www.mayoclinic.org/health/kombucha-tea/an01658" },
    { title: "Kapp y Sumner (2019) · Kombucha: revisión sistemática de la evidencia empírica en salud humana", url: "https://pubmed.ncbi.nlm.nih.gov/30527803/" },
  ],
};

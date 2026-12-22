import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "la-kombucha-tiene-alcohol",
  title: "¿La kombucha tiene alcohol?",
  description: "Sí: la fermentación produce algo de alcohol. Cuánto depende de varios factores, y por qué la kombucha es una bebida para mayores de edad.",
  published: "2026-12-29",
  category: "Kombucha",
  cluster: 'kombucha',
  heroImage: { src: media.ginger, alt: 'Kombucha de jengibre de Wandra' },
  productSlug: 'kombucha-jengibre',
  keyPoints: ["Toda kombucha contiene algo de alcohol, porque nace de una fermentación.", "En una botella sin pasteurizar la fermentación sigue; el frío la frena.", "La de Wandra es solo para mayores de edad y no para embarazadas ni lactantes."],
  related: ["que-es-la-kombucha", "kombucha-artesanal-producto-vivo-conservacion"],
  body: [
    { heading: "Respuesta corta", text: "Sí. Toda kombucha contiene algo de alcohol porque nace de una fermentación: las levaduras del cultivo transforman parte del azúcar del té en etanol. Las bacterias acéticas convierten buena parte de ese alcohol en ácido acético, pero no todo, así que en la bebida final queda una cantidad pequeña." },
    { heading: "De qué depende cuánto alcohol tiene", text: "No hay una cifra única para todas las kombuchas. El contenido de alcohol depende del tiempo y la temperatura de fermentación, de la cantidad de azúcar, del cultivo y, sobre todo, de lo que ocurre después del embotellado.", subsections: [
        { heading: "La fermentación sigue en la botella", text: "Una kombucha sin pasteurizar sigue viva después de embotellada. Si se guarda a temperatura ambiente, la fermentación continúa y el alcohol puede aumentar con los días. Un estudio que desarrolló un método para medir etanol en kombucha advierte justamente de que un producto con menos de 0,5 % al producirse puede superar ese nivel cuando llega al consumidor." },
        { heading: "Casera frente a comercial", text: "La kombucha hecha en casa suele tener más alcohol y más variación entre lotes, porque no se controla de la misma forma. En un análisis de productos comprados en Nueva Gales del Sur (Australia), cerca de dos tercios de las kombuchas superaron el 0,5 % de alcohol y algunas superaron el 1,15 %, e incluso hubo casos con más alcohol del que indicaba la etiqueta." },
      ] },
    { heading: "¿Es una bebida sin alcohol?", text: "Depende de dónde se mire. En varios países se usa el 0,5 % en volumen como umbral: por debajo se habla de bebida sin alcohol y, por encima, se considera una bebida alcohólica sujeta a reglas propias. Por la naturaleza de su fermentación, y porque puede superar ese umbral, la kombucha artesanal sin pasteurizar se trata en esta guía como una bebida con alcohol residual." },
    { heading: "Cómo lo manejamos en Wandra", text: "La kombucha de Wandra es una bebida para mayores de edad. Su etiqueta incluye las advertencias para mujeres embarazadas, lactantes y menores de edad. La embotellamos sin pasteurizar y la mantenemos refrigerada entre 0 y 6 °C, porque el frío ralentiza la fermentación y, con ella, la producción de más alcohol. Nuestra receta está ajustada para que el contenido de alcohol sea de 1 % en volumen o menos, siempre con la botella refrigerada. Puedes ver [nuestras kombuchas](/productos) y sus etiquetas en el catálogo. Si necesitas saber algo específico sobre un lote, escríbenos." },
    { heading: "Quién debería evitarla", text: "Las mujeres embarazadas o en lactancia, los menores de edad y cualquier persona que deba evitar el alcohol, ya sea por una condición de salud, por medicamentos que interactúan con él o por decisión personal. Si tienes dudas, consulta con un profesional de la salud." },
    { heading: "Cómo conservarla para que no cambie", text: "Mantén la botella en la nevera desde que la recibes, no la dejes fuera durante horas y consúmela dentro del plazo indicado en la etiqueta. Ábrela despacio, con la botella fría, porque la fermentación genera presión." },
  ],
  sources: [
    { title: "TTB (EE. UU.) · Información general sobre la kombucha", url: "https://www.ttb.gov/regulated-commodities/beverage-alcohol/kombucha/kombucha-general" },
    { title: "PubMed Central · Medición de etanol en kombucha y fermentación posterior al embotellado", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8372146" },
    { title: "NSW Health · Bebidas fermentadas y alcohol", url: "https://www.health.nsw.gov.au/aod/resources/Pages/fermented-drinks-and-alcohol.aspx" },
    { title: "PubMed Central · Kombucha: fermentación, microbiología y metabolismo", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12071948/" },
  ],
};

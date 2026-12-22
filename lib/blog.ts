import { media } from '@/lib/media';
import { CANONICAL_SITE_URL } from '@/lib/site';

type ArticleParagraph = { heading: string; text: string };

export type Article = {
  slug: string;
  title: string;
  description: string;
  published: string;
  /** Fecha de la última revisión de fondo (AAAA-MM-DD). Solo alimenta `lastModified` del sitemap. */
  updated?: string;
  category: string;
  /** Slugs de guías relacionadas: se muestran al final, solo si ya están publicadas. */
  related?: string[];
  image?: { src: string; alt: string };
  /** Foto que se ve al inicio de la guía. No altera Open Graph ni JSON-LD (esos usan `image`). */
  heroImage?: { src: string; alt: string };
  /** Entre 2 y 4 ideas breves que se muestran en un recuadro antes del texto. */
  keyPoints?: string[];
  /** Slug del producto del catálogo que se muestra como tarjeta al final. */
  productSlug?: string;
  body: (ArticleParagraph & { subsections?: ArticleParagraph[] })[];
  sources?: { title: string; url: string }[];
};

// Base de las guías para canonical, Open Graph y JSON-LD: mismo dominio canónico (sin www) que el resto del sitio.
export const guidesCanonicalUrl = `${CANONICAL_SITE_URL}/guias`;
export const guidesUrl = guidesCanonicalUrl;

// Las guías con fecha futura se preparan con anticipación y se publican solas.
// `published` es la fecha de salida (AAAA-MM-DD, hora de Colombia): desde ese día aparecen en el
// listado, en su URL y en el sitemap; antes de ese día no existen para nadie.
export const PUBLISH_TIME_ZONE = 'America/Bogota';
// Segundos que tarda el sitio en volver a evaluar las fechas. Cada página que depende de ellas
// declara su propio `export const revalidate` con este mismo valor (Next exige un literal).
export const PUBLISH_REVALIDATE_SECONDS = 3600;

export function todayInColombia(now: Date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: PUBLISH_TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

export function isPublished(article: Pick<Article, 'published'>, now: Date = new Date()) {
  return article.published <= todayInColombia(now);
}

export function formatArticleDate(date: string) {
  return new Intl.DateTimeFormat('es-CO', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
}

export const articles: Article[] = [
  {
    slug: "ghee-mantequilla-o-margarina",
    title: "Ghee, mantequilla o margarina: ¿cuál elegir?",
    description: "Qué diferencia al ghee, la mantequilla y la margarina, cómo se comportan al cocinar y qué decir sobre salud. Una comparación honesta.",
    published: "2026-12-22",
    category: "Ghee",
    heroImage: { src: media.ghee, alt: 'Frasco de ghee de Wandra' },
    productSlug: 'ghee',
    keyPoints: ["Ghee y mantequilla son la misma grasa láctea; el ghee ya no tiene agua ni sólidos.", "El ghee resiste mejor las temperaturas altas al cocinar.", "En salud no hay un ganador claro: ambas son ricas en grasas saturadas."],
    related: ["que-es-el-ghee", "ghee-en-la-cocina"],
    body: [
      { heading: "Qué es cada una", text: "La mantequilla es la grasa de la leche con algo de agua y sólidos lácteos. El ghee es esa misma mantequilla sin agua ni sólidos, así que es casi grasa pura. La margarina, en cambio, se elabora a partir de aceites o grasas vegetales mezclados con agua y otros ingredientes; su fórmula cambia mucho entre marcas, por eso conviene leer la etiqueta." },
      { heading: "Cómo se comportan al cocinar", text: "El ghee resiste temperaturas altas (hasta unos 230 a 250 °C) sin quemarse, por lo que es la mejor opción de las tres para saltear y dorar. La mantequilla se quema antes porque sus sólidos lácteos se oscurecen hacia los 150 a 175 °C; es más adecuada para untar, hornear y cocinar a fuego medio. La margarina varía según su fórmula: unas sirven para hornear y otras no están pensadas para cocinar a fuego alto." },
      { heading: "Qué decir sobre la salud", text: "Aquí no hay un ganador claro. El ghee y la mantequilla son ricas en grasas saturadas, y la OMS recomienda que estas aporten menos del 10 % de la energía diaria. Hay evidencia de que reemplazar grasas saturadas por grasas poliinsaturadas reduce el riesgo cardiovascular, y muchas margarinas son más ricas en grasas insaturadas, pero también hay productos con grasas trans, que la OMS recomienda limitar a menos del 1 %. En la etiqueta de una margarina conviene fijarse en eso.", subsections: [
          { heading: "Lo que sí podemos afirmar", text: "El ghee casi no contiene lactosa ni agua, y no necesita nevera. No lo presentamos como alimento medicinal ni afirmamos que sea más saludable que otras grasas. Lo que importa es la cantidad total y el conjunto de lo que comes." },
        ] },
      { heading: "Cuándo elegir cada una", text: "Ghee: para saltear, dorar y cocinar a fuego alto, o si buscas un sabor tostado y una grasa que se conserva sin refrigeración. Mantequilla: para untar y para recetas de repostería que dependen de su agua y su sabor lácteo. Margarina: cuando una receta o una dieta pide una grasa vegetal; revisa siempre la lista de ingredientes y el contenido de grasas trans." },
      { heading: "Una regla sencilla", text: "Usa la grasa que mejor se ajuste a lo que vas a cocinar y a tu forma de comer, en cantidades moderadas. Si tienes colesterol alto, enfermedad cardiovascular o una dieta indicada por un profesional, pregúntale a quien te atiende qué grasas son adecuadas para ti." },
    ],
    sources: [
      { title: "OMS · Dieta sana", url: "https://www.who.int/es/news-room/fact-sheets/detail/healthy-diet" },
      { title: "Universidad McGill · Ghee y mantequilla clarificada", url: "https://www.mcgill.ca/oss/node/7348" },
      { title: "Cleveland Clinic · Ghee: lo que hay de cierto", url: "https://health.clevelandclinic.org/better-than-butter-separating-ghee-fact-from-fiction/" },
      { title: "MasterClass · Ghee frente a mantequilla clarificada", url: "https://www.masterclass.com/articles/ghee-vs-clarified-butter-similarities-and-differences-between-ghee-and-butter" },
    ],
  },
  {
    slug: "que-es-el-ghee",
    title: "¿Qué es el ghee o mantequilla clarificada?",
    description: "El ghee es mantequilla clarificada, sin agua ni sólidos de la leche. Cómo se hace, en qué se diferencia de la mantequilla, cómo usarlo y conservarlo.",
    published: "2026-12-22",
    category: "Ghee",
    heroImage: { src: media.ghee, alt: 'Frasco de ghee de Wandra' },
    productSlug: 'ghee',
    keyPoints: ["Es mantequilla a la que se le quitaron el agua y los sólidos de la leche.", "Tolera mucho mejor el calor que la mantequilla y, bien cerrado, no necesita nevera.", "Sigue siendo un producto lácteo y una grasa saturada: se usa con moderación."],
    related: ["ghee-mantequilla-o-margarina", "ghee-en-la-cocina"],
    body: [
      { heading: "Ghee: mantequilla clarificada", text: "El ghee es mantequilla a la que se le han quitado el agua y los sólidos de la leche (proteínas y azúcares), de modo que queda casi solo grasa. Se logra calentando la mantequilla despacio hasta que el agua se evapora y los sólidos se separan. La mantequilla común tiene alrededor de un 16 o 17 % de agua y un 1 o 2 % de sólidos lácteos; el ghee, entre 99 y 100 % de grasa.", subsections: [
          { heading: "Ghee y mantequilla clarificada", text: "En Colombia se usan como sinónimos y en la práctica lo son. En sentido estricto, el ghee se cocina un poco más: los sólidos se doran ligeramente antes de retirarlos y eso le da su aroma a nuez y su sabor más profundo, de origen en la cocina del sur de Asia." },
        ] },
      { heading: "Cómo hacemos el ghee en Wandra", text: "Partimos de mantequilla fresca de vaca de productores campesinos del Quindío. La calentamos a fuego lento durante horas en una marmita, hasta que el agua se evapora y los sólidos de la leche se separan. Lo que queda es grasa limpia, que envasamos en frascos de vidrio. El único ingrediente es mantequilla de vaca. Puedes ver el [ghee de Wandra](/productos/ghee) en el catálogo." },
      { heading: "En qué se diferencia de la mantequilla", text: "Tres diferencias prácticas. La primera es el punto de humo: la mantequilla empieza a humear hacia los 150 a 175 °C, mientras que el ghee tolera temperaturas mucho más altas, cercanas a los 230 a 250 °C, porque ya no tiene los sólidos que se queman. La segunda es la conservación: sin agua ni sólidos, un frasco de ghee sellado no necesita nevera. La tercera es el sabor: más intenso y tostado que el de la mantequilla." },
      { heading: "Cómo usarlo", text: "Sirve para saltear verduras, preparar arroces, dorar carnes y huevos, asar vegetales o untar sobre pan, arepa o tostadas. Como no se quema con facilidad, es útil en preparaciones a fuego alto. En repostería funciona bien donde se busque un sabor tostado, aunque no sustituye a la mantequilla en todas las recetas porque no aporta agua." },
      { heading: "Lactosa y caseína", text: "Al retirar los sólidos de la leche, el ghee contiene muy poca lactosa y caseína. En nuestro proceso, el calor las separa de la grasa; aun así, es un producto lácteo y pueden quedar trazas. La intolerancia a la lactosa y la alergia a la proteína de la leche son cosas distintas: si tienes alergia, consulta con tu médico antes de consumirlo." },
      { heading: "¿Es saludable?", text: "Es una grasa casi pura y, como la mantequilla, es rica en grasas saturadas. La Organización Mundial de la Salud recomienda que las grasas saturadas aporten menos del 10 % de la energía diaria. Úsalo en cantidades moderadas, dentro de una alimentación variada. No hay estudios sólidos que demuestren que el ghee sea más saludable que otras grasas; se elige por su sabor y por cómo se comporta al cocinar." },
      { heading: "Cómo conservarlo", text: "Mantén el frasco bien cerrado, lejos de la luz y del calor directo. Usa siempre una cuchara limpia y seca, porque el agua favorece el deterioro. Una vez abierto, consúmelo en el menor tiempo posible. El ghee de Wandra tiene una vida útil de 12 meses y no requiere refrigeración." },
    ],
    sources: [
      { title: "Universidad McGill · Ghee y mantequilla clarificada", url: "https://www.mcgill.ca/oss/node/7348" },
      { title: "MasterClass · Ghee frente a mantequilla clarificada", url: "https://www.masterclass.com/articles/ghee-vs-clarified-butter-similarities-and-differences-between-ghee-and-butter" },
      { title: "Cleveland Clinic · Ghee: lo que hay de cierto", url: "https://health.clevelandclinic.org/better-than-butter-separating-ghee-fact-from-fiction/" },
      { title: "OMS · Dieta sana", url: "https://www.who.int/es/news-room/fact-sheets/detail/healthy-diet" },
    ],
  },
  {
    slug: "la-kombucha-tiene-alcohol",
    title: "¿La kombucha tiene alcohol?",
    description: "Sí: la fermentación produce algo de alcohol. Cuánto depende de varios factores, y por qué la kombucha es una bebida para mayores de edad.",
    published: "2026-12-29",
    category: "Kombucha",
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
  },
  {
    slug: 'kombucha-artesanal-producto-vivo-conservacion',
    title: 'Kombucha Artesanal: ¿Por qué es un producto vivo y cómo debes conservarlo en casa?',
    description: 'Descubre qué hace viva a la kombucha artesanal de Wandra, elaborada en Armenia, Quindío, y cómo conservarla refrigerada entre 0 y 6 °C.',
    published: '2026-11-16',
    category: 'Kombucha',
    heroImage: { src: media.coffeeServed, alt: 'Kombucha de café de Wandra servida en copa' },
    productSlug: 'kombucha-cafe',
    keyPoints: ["Es un producto vivo: la fermentación continúa dentro de la botella.", "Se conserva refrigerada, antes y después de abrirla."],
    image: media.jamaicaGallery[0],
    body: [
      {
        heading: '¿Qué hace que la kombucha sea un producto vivo?',
        text: 'La kombucha es té fermentado por un cultivo de bacterias y levaduras conocido como SCOBY. En Wandra elaboramos nuestra kombucha artesanal en Armenia, Quindío, y la embotellamos sin pasteurizar. Por eso conserva microorganismos vivos que pueden seguir activos dentro de la botella.',
        subsections: [
          {
            heading: 'Qué aporta la fermentación viva',
            text: 'El cultivo transforma parte del azúcar del té en compuestos que le dan acidez y aroma. El gas producido durante la fermentación aporta burbujas. La acidez y la efervescencia son dos de las cualidades que distinguen a la kombucha de un té frío.',
          },
        ],
      },
      {
        heading: 'Cómo conservar la kombucha en casa',
        text: 'Guarda la kombucha Wandra en la nevera entre 0 y 6 °C, según la indicación de su etiqueta. En una bebida sin pasteurizar, el frío ralentiza la fermentación y ayuda a limitar los cambios de sabor y la acumulación de presión en la botella.',
        subsections: [
          {
            heading: 'Antes de abrirla',
            text: 'Al recibirla, guárdala en la nevera, en posición vertical y sin agitarla. Mantenla refrigerada hasta el momento de servir y revisa la fecha y las indicaciones de la etiqueta.',
          },
          {
            heading: 'Después de abrirla',
            text: 'Ábrela despacio mientras esté fría. Si queda kombucha, cierra bien la botella, devuélvela a la nevera y sigue el plazo de consumo indicado en el envase.',
          },
        ],
      },
    ],
    sources: [
      {
        title: 'BC Centre for Disease Control · Guía de conservación de kombucha y jun',
        url: 'https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.11%20Kombucha%20and%20Jun.pdf',
      },
    ],
  },
  {
    slug: 'guia-definitiva-kombucha',
    title: 'Kombucha: guía para conocerla y disfrutarla',
    description: 'Una introducción clara a la bebida fermentada, su proceso y formas de servirla.',
    published: '2025-02-12', category: 'Kombucha',
    heroImage: { src: media.pack500, alt: 'Caja de kombucha Wandra de 500 ml' },
    productSlug: 'six-pack-kombucha-500-ml',
    keyPoints: ["Se prepara con té endulzado y un cultivo vivo, y se deja fermentar.", "Se sirve bien fría, sola o acompañando una comida.", "Mantenla refrigerada y revisa la etiqueta de cada producto."],
    body: [
      { heading: '¿Qué es la kombucha?', text: 'La kombucha es una bebida fermentada que parte de té endulzado y un cultivo vivo conocido como SCOBY. El resultado es una bebida de sabor ácido, ligeramente dulce y con burbujas naturales.' },
      { heading: '¿Cómo se elabora?', text: 'El té preparado se deja fermentar con el cultivo. Después, se puede combinar con ingredientes que aportan distintos perfiles de sabor. En Wandra el tiempo y la refrigeración forman parte del cuidado del producto.' },
      { heading: 'Cómo disfrutarla', text: 'Sírvela bien fría. Puedes tomarla sola, acompañar una comida o usarla como base de una bebida sin alcohol. Si es la primera vez que la pruebas, empieza con una porción pequeña y observa cómo te sienta.' },
      { heading: 'Conservación', text: 'Mantén la kombucha refrigerada y consulta la etiqueta de cada producto para conocer sus ingredientes, fecha y recomendaciones de consumo.' },
    ],
  },
  {
    slug: "que-es-la-kombucha",
    title: "¿Qué es la kombucha?",
    description: "La kombucha es té endulzado fermentado con un cultivo de bacterias y levaduras (SCOBY). Qué lleva, cómo se hace, a qué sabe y cómo conservarla.",
    published: "2025-01-28",
    updated: "2026-12-21",
    category: "Kombucha",
    heroImage: { src: media.ritual, alt: 'Kombucha artesanal de Wandra servida' },
    productSlug: 'kombucha-cafe',
    keyPoints: ["Es una bebida fermentada de té endulzado y un cultivo vivo de bacterias y levaduras.", "Es ácida, fresca y efervescente; su sabor cambia con el tiempo de fermentación.", "La casera, la artesanal y la industrial no son lo mismo: cambia el control del proceso."],
    related: ["la-kombucha-tiene-alcohol", "kombucha-artesanal-producto-vivo-conservacion", "guia-definitiva-kombucha"],
    body: [
      { heading: "Kombucha: té fermentado", text: "La kombucha es una bebida que se prepara con té endulzado y un cultivo de bacterias y levaduras conocido como SCOBY, sigla en inglés de «cultivo simbiótico de bacterias y levaduras». Durante la fermentación, las levaduras transforman parte del azúcar en alcohol y otros compuestos, y las bacterias acéticas convierten buena parte de ese alcohol en ácido acético. Por eso la bebida resultante es ácida, tiene un punto avinagrado y burbujas naturales.", subsections: [
          { heading: "Qué es el SCOBY", text: "Es la película gelatinosa de celulosa que se forma en la superficie del té y que alberga a los microorganismos de la fermentación. A veces se le llama «hongo de té», aunque en realidad es una comunidad de bacterias y levaduras que trabajan juntas." },
        ] },
      { heading: "Qué lleva la kombucha", text: "La receta base es sencilla: agua, té (negro o verde), azúcar y el cultivo. El azúcar es el alimento de los microorganismos; una parte se consume durante la fermentación, así que la bebida final resulta menos dulce que el té endulzado del que parte, aunque conserva algo de azúcar. Después de fermentar, se puede saborizar con frutas, flores, especias o café.", subsections: [
          { heading: "Cómo la hacemos en Wandra", text: "Usamos té negro, azúcar de caña y agua tratada. Fermentamos entre 7 y 14 días en nuestra planta de Armenia, Quindío, y después la saborizamos con café especial de origen colombiano, raíz de jengibre fresco o flor de jamaica. La embotellamos sin pasteurizar y la mantenemos refrigerada. Conoce las [kombuchas de Wandra](/productos)." },
        ] },
      { heading: "A qué sabe la kombucha", text: "Es ácida, fresca y efervescente, con un fondo que recuerda al té. Su sabor cambia con el tiempo de fermentación, el tipo de té y los ingredientes que se le añaden: cuanto más fermenta, más ácida; cuanto más joven, más dulce. Es normal notar un punto avinagrado la primera vez, que proviene del ácido acético." },
      { heading: "De dónde viene", text: "Según la tradición, la kombucha nació en Asia oriental hace siglos y de allí se extendió a Rusia y a Europa. El origen exacto es difícil de documentar, y las historias populares sobre monjes y emperadores son más leyenda que registro histórico. Lo que sí es claro es que hoy se produce en todo el mundo, tanto en casa como de forma comercial." },
      { heading: "Kombucha casera, artesanal e industrial", text: "La kombucha casera depende del cuidado de quien la prepara: sin control de higiene, de acidez o de tiempos, el resultado puede variar mucho de un lote a otro. La artesanal se elabora en lotes pequeños con procesos controlados y, en el caso de Wandra, con registro sanitario del INVIMA. La industrial suele pasteurizarse para que dure más a temperatura ambiente, lo que le quita los microorganismos vivos." },
      { heading: "Cómo tomarla", text: "Sírvela bien fría, sola o acompañando una comida. Si es la primera vez que la pruebas, empieza con una porción pequeña y observa cómo te sienta. Ábrela despacio, porque la fermentación genera gas y presión dentro de la botella." },
      { heading: "Una bebida viva: por qué va en la nevera", text: "La kombucha artesanal sin pasteurizar conserva microorganismos vivos que siguen activos dentro de la botella. El frío entre 0 y 6 °C ralentiza la fermentación y ayuda a mantener su sabor. Pequeñas hebras o sedimentos en el fondo son normales en una bebida sin pasteurizar." },
      { heading: "Qué dice la ciencia sobre sus efectos en la salud", text: "Se le atribuyen muchos beneficios, pero los estudios en personas son todavía limitados y las autoridades europeas de seguridad alimentaria no reconocen ninguna declaración de salud para la kombucha. Por eso la presentamos como lo que es: una bebida fermentada para disfrutar por su sabor, no un medicamento ni un tratamiento." },
      { heading: "Quién debería consultar antes de tomarla", text: "Al ser un producto fermentado contiene una pequeña cantidad de alcohol, así que es una bebida para mayores de edad. No se recomienda a mujeres embarazadas ni en lactancia, ni a personas sensibles a la cafeína. Si tienes una condición de salud o tomas medicamentos, consulta a un profesional antes de incorporarla." },
    ],
    sources: [
      { title: "Universidad Complutense de Madrid · ¿Qué beneficios tiene la kombucha según la ciencia?", url: "https://www.ucm.es/udcvet/que-dice-la-ciencia-de-la-kombucha" },
      { title: "PubMed Central · Kombucha: fermentación, microbiología y metabolismo", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12071948/" },
      { title: "OCU · Kombucha: qué es, cómo se hace y cuál es la mejor", url: "https://www.ocu.org/alimentacion/bebidas/informe/kombuchas" },
      { title: "Consumer · Kombucha: bébela por su sabor, no por tu salud", url: "https://www.consumer.es/?p=430045" },
    ],
  },
  {
    slug: "ghee-en-la-cocina",
    title: "Ghee en la cocina: usos y recetas sencillas",
    description: "Cómo cocinar con ghee: para qué sirve, ideas para el día a día, recetas muy simples y cómo guardarlo.",
    published: "2024-12-18",
    updated: "2026-12-21",
    category: "Ghee",
    heroImage: { src: media.ghee, alt: 'Frasco de ghee de Wandra' },
    productSlug: 'ghee',
    keyPoints: ["Sirve para saltear, dorar, asar y untar.", "Aporta un sabor tostado, parecido al de la nuez.", "Se guarda bien cerrado, lejos de la luz y del calor."],
    related: ["que-es-el-ghee", "ghee-mantequilla-o-margarina"],
    body: [
      { heading: "Por qué se cocina con ghee", text: "El ghee es mantequilla clarificada: sin agua ni sólidos de la leche. Resiste el calor mucho mejor que la mantequilla, aporta un sabor tostado, parecido al de la nuez, y se conserva sin nevera. Si quieres saber cómo se hace y en qué se diferencia de la mantequilla, lo explicamos en nuestra guía [«¿Qué es el ghee?»](/guias/que-es-el-ghee)." },
      { heading: "Usos del día a día", text: "Para saltear cebolla, ajo y verduras como base de un sofrito. Para dorar carnes, pollo, pescado o huevos. Para asar vegetales en el horno. Para el arroz, que queda suelto y aromático. Para untar sobre arepa, pan o tostadas calientes, y para las palomitas de maíz. Empieza con poca cantidad: es grasa casi pura y rinde." },
      { heading: "Tres preparaciones muy simples", text: "Todas se hacen con ingredientes que probablemente ya tienes en casa.", subsections: [
          { heading: "Arroz con ghee y ajo", text: "Sofríe un diente de ajo picado en una cucharada de ghee, agrega el arroz y revuélvelo un par de minutos hasta que se cubra de grasa. Añade el agua caliente y cocina como de costumbre." },
          { heading: "Verduras asadas", text: "Corta las verduras en trozos parejos, mézclalas con ghee derretido y sal, y hornéalas hasta que se doren por los bordes. Funciona bien con zanahoria, papa, calabacín y cebolla." },
          { heading: "Huevos al ghee", text: "Calienta una cucharadita de ghee en una sartén a fuego medio, casca el huevo y cocínalo al gusto. El ghee evita que se pegue y le da un sabor más profundo." },
        ] },
      { heading: "Consejos para cocinar con ghee", text: "Calienta a fuego medio o alto sin miedo a que se queme rápido, pero no lo lleves a humo constante. Usa siempre una cuchara limpia y seca para sacarlo del frasco: el agua acorta su duración. Si una receta pide mantequilla, puedes sustituirla por una cantidad algo menor de ghee, que es más concentrado, aunque en repostería el resultado cambia porque no aporta agua." },
      { heading: "Cómo guardarlo", text: "Mantén el frasco bien cerrado, lejos de la luz y del calor directo. No necesita nevera. Una vez abierto, consúmelo en el menor tiempo posible. Revisa siempre la etiqueta para conocer ingredientes, alérgenos y porción sugerida: el ghee es un producto lácteo y puede contener trazas de proteína de la leche." },
    ],
    sources: [
      { title: "Universidad McGill · Ghee y mantequilla clarificada", url: "https://www.mcgill.ca/oss/node/7348" },
      { title: "Cleveland Clinic · Ghee: lo que hay de cierto", url: "https://health.clevelandclinic.org/better-than-butter-separating-ghee-fact-from-fiction/" },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

/** Guías ya publicadas, de la más reciente a la más antigua. */
export function getPublishedArticles(now: Date = new Date()) {
  return articles
    .filter((article) => isPublished(article, now))
    .sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : 0));
}

/** Una guía solo existe para el público desde su fecha de publicación. */
export function getPublishedArticle(slug: string, now: Date = new Date()) {
  const article = getArticle(slug);
  return article && isPublished(article, now) ? article : undefined;
}

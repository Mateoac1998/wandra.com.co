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
      { heading: "Qué es cada una", text: "La mantequilla es la grasa de la leche con algo de agua y sólidos lácteos. El ghee es esa misma mantequilla a la que se le evapora el agua y se le retira parte de los sólidos, así que es sobre todo grasa. La margarina, en cambio, se elabora a partir de aceites o grasas vegetales mezclados con agua y otros ingredientes; su fórmula cambia mucho entre marcas, por eso conviene leer la etiqueta." },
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
      { heading: "Ghee: mantequilla clarificada", text: "El ghee es mantequilla a la que se le han quitado el agua y parte de los sólidos de la leche (proteínas y azúcares), de modo que queda sobre todo grasa. Se logra calentando la mantequilla despacio hasta que el agua se evapora y los sólidos se separan. La mantequilla común tiene alrededor de un 16 o 17 % de agua y un 1 o 2 % de sólidos lácteos; el ghee, entre 99 y 100 % de grasa.", subsections: [
          { heading: "Ghee y mantequilla clarificada", text: "En Colombia se usan como sinónimos y en la práctica lo son. En sentido estricto, el ghee se cocina un poco más: los sólidos se doran ligeramente antes de retirarlos y eso le da su aroma a nuez y su sabor más profundo, de origen en la cocina del sur de Asia." },
        ] },
      { heading: "Cómo hacemos el ghee en Wandra", text: "Partimos de mantequilla fresca de vaca de productores campesinos del Quindío. La calentamos a fuego lento durante horas en una marmita, hasta que el agua se evapora y los sólidos de la leche se separan. Lo que queda es grasa limpia, que envasamos en frascos de vidrio. El único ingrediente es mantequilla de vaca. Puedes ver el [ghee de Wandra](/productos/ghee) en el catálogo." },
      { heading: "En qué se diferencia de la mantequilla", text: "Tres diferencias prácticas. La primera es el punto de humo: la mantequilla empieza a humear hacia los 150 a 175 °C, mientras que el ghee tolera temperaturas más altas, porque se le ha retirado el agua y parte de los sólidos que se queman. La segunda es la conservación: casi sin agua, un frasco de ghee sellado no necesita nevera. La tercera es el sabor: más intenso y tostado que el de la mantequilla." },
      { heading: "Cómo usarlo", text: "Sirve para saltear verduras, preparar arroces, dorar carnes y huevos, asar vegetales o untar sobre pan, arepa o tostadas. Como no se quema con facilidad, es útil en preparaciones a fuego alto. En repostería funciona bien donde se busque un sabor tostado, aunque no sustituye a la mantequilla en todas las recetas porque no aporta agua." },
      { heading: "Lactosa y caseína", text: "Al elaborarlo se evapora el agua y se retira parte de los sólidos de la leche, que es donde se concentran la lactosa y la caseína. No hemos medido cuánta queda en nuestro ghee, y sigue siendo un producto lácteo. La intolerancia a la lactosa y la alergia a la proteína de la leche son cosas distintas: si tienes alergia, consulta con tu médico antes de consumirlo." },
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
  {
    slug: "para-que-sirve-la-kombucha",
    title: "¿Para qué sirve la kombucha? Lo que dice la evidencia",
    description: "La kombucha se disfruta por su sabor y su tradición. Qué se sabe de sus supuestos beneficios, qué aún no está demostrado y cómo tomarla con criterio.",
    published: "2027-01-05",
    category: "Kombucha",
    heroImage: { src: media.pack500, alt: 'Botellas de kombucha artesanal de Wandra de 500 ml' },
    productSlug: 'six-pack-kombucha-500-ml',
    keyPoints: ["Hay pocos estudios en personas, y no bastan para prometer beneficios de salud.", "Es una bebida de té fermentada, con cafeína y alcohol residual, solo para mayores de edad.", "No reemplaza medicamentos ni una alimentación variada."],
    related: ["que-es-la-kombucha", "cuanta-kombucha-tomar-al-dia", "kombucha-y-cafeina"],
    body: [
      { heading: "Respuesta corta", text: "La kombucha sirve, ante todo, para disfrutarla: es una bebida fría de té negro fermentado, ligeramente ácida y con algo de gas, que se toma sola o acompañando una comida. Como toda kombucha, es una bebida fermentada sin pasteurizar: contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación, y es solo para mayores de edad. En cuanto a la salud, la evidencia disponible es limitada y no permite atribuirle efectos sobre ninguna enfermedad." },
      { heading: "Qué se dice de la kombucha", text: "Se le atribuyen mejoras de la digestión, de las defensas, de la energía e incluso efectos sobre la presión o el azúcar en sangre. Son afirmaciones muy repetidas en internet, pero casi todas se apoyan en la tradición, en estudios de laboratorio o en estudios con animales, y no en investigaciones sólidas con personas." },
      { heading: "Qué muestran los estudios con personas", text: "Una revisión sistemática de 2019, publicada en Annals of Epidemiology, buscó investigaciones sobre los beneficios de la kombucha en personas y encontró muy poca investigación empírica. La Clínica Mayo resume la situación en términos parecidos: hay pocos estudios médicos válidos sobre su papel en la salud humana. Desde entonces han aparecido nuevas revisiones de ensayos clínicos, como una de 2025, que buscan llenar ese vacío; mientras llegan estudios más grandes, lo prudente es leer con cautela cualquier promesa." },
      { heading: "Qué sí podemos decir", text: "Es una bebida elaborada con té, que contiene cafeína y los ácidos propios de la fermentación. También sabemos que, mal elaborada o mal conservada, puede tener riesgos: la Clínica Mayo ha documentado reportes de malestar estomacal, infecciones y reacciones alérgicas en algunas personas, sobre todo con productos caseros preparados sin la higiene necesaria. Por eso importa que provenga de una elaboración controlada y se conserve en frío." },
      { heading: "Cómo tomarla con criterio", text: "Si es la primera vez, empieza con una porción pequeña y bien fría. Tómala como parte de una alimentación variada, no como sustituto de ella. Ten presentes la cafeína y el alcohol residual de la fermentación: lo contamos en [¿La kombucha tiene alcohol?](/guias/la-kombucha-tiene-alcohol). Si tienes una condición de salud o tomas medicamentos, consulta antes con tu médico." },
      { heading: "Nuestra postura en Wandra", text: "No te prometemos beneficios que la ciencia todavía no respalda. Hacemos una [kombucha artesanal](/productos) con té negro, azúcar de caña, agua tratada y cultivo, la fermentamos en Armenia, Quindío, y la embotellamos sin pasteurizar. Te invitamos a juzgarla por su sabor y por cómo se elabora. Si quieres entender mejor la bebida, empieza por [¿Qué es la kombucha?](/guias/que-es-la-kombucha)." },
      { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
    ],
    sources: [
      { title: "Kapp y Sumner (2019) · Kombucha: revisión sistemática de la evidencia empírica en salud humana", url: "https://pubmed.ncbi.nlm.nih.gov/30527803/" },
      { title: "Clínica Mayo · Kombucha: ¿tiene beneficios para la salud?", url: "https://www.mayoclinic.org/health/kombucha-tea/an01658" },
      { title: "Cleveland Clinic · Beneficios de la kombucha y cuánto tomar", url: "https://health.clevelandclinic.org/what-are-kombuchas-health-benefits-and-how-much-can-you-safely-drink" },
      { title: "Revisión sistemática de ensayos clínicos con kombucha (2025)", url: "https://www.mdpi.com/2311-5637/11/6/353" },
    ],
  },
  {
    slug: "ghee-lactosa-y-caseina",
    title: "Ghee, lactosa y caseína: qué sabemos y qué no",
    description: "El ghee se elabora separando el agua y parte de los sólidos de la leche, pero sigue siendo un derivado lácteo. Qué significa si tienes intolerancia o alergia.",
    published: "2027-01-12",
    category: "Ghee",
    heroImage: { src: media.ghee, alt: 'Frasco de ghee de Wandra' },
    productSlug: 'ghee',
    keyPoints: ["En su elaboración se retiran el agua y parte de los sólidos lácteos, pero sigue siendo un derivado lácteo.", "Intolerancia a la lactosa y alergia a la proteína de la leche no son lo mismo.", "No es un sustituto libre de alérgenos: con alergia a la leche, consulta primero a tu médico."],
    related: ["que-es-el-ghee", "ghee-mantequilla-o-margarina", "mantequilla-clarificada-que-es"],
    body: [
      { heading: "Respuesta corta", text: "En la elaboración tradicional del ghee se evapora el agua y se retira parte de los sólidos lácteos, donde se concentran la lactosa y la caseína. No hemos medido cuánta queda en el nuestro y sigue siendo un derivado lácteo: no es un sustituto libre de alérgenos ni es apto para quien tiene alergia a la proteína de la leche." },
      { heading: "Qué son la lactosa y la caseína", text: "La lactosa es el azúcar de la leche; la caseína, una de sus proteínas. Ambas se concentran en la parte no grasa de la leche, es decir, en el agua y en los sólidos que la mantequilla conserva en pequeñas cantidades." },
      { heading: "Qué pasa en su elaboración", text: "El ghee se obtiene calentando mantequilla hasta que el agua se evapora y los sólidos lácteos se separan de la grasa; luego se retiran. Lo que queda es sobre todo grasa. Cuánta lactosa y caseína permanece depende de cómo se elabore y se filtre cada lote, y no la hemos medido en el nuestro." },
      { heading: "Intolerancia frente a alergia", text: "La intolerancia a la lactosa es una dificultad digestiva con ese azúcar, y algunas personas con ella toleran el ghee, porque las cantidades suelen ser bajas. La alergia a la proteína de la leche es una reacción del sistema inmune: la Asociación de Asma y Alergia de Estados Unidos recomienda a quienes tienen alergia a la caseína evitar tanto la mantequilla como el ghee. Si tu caso es el segundo, no lo pruebes sin hablar antes con tu médico." },
      { heading: "Qué decimos del ghee de Wandra", text: "Nuestro [ghee](/productos/ghee) se elabora en Armenia, Quindío, con mantequilla fresca de productores campesinos de la región, y tiene un solo ingrediente. No lo presentamos como «libre de lactosa» ni «libre de caseína»: no hemos medido esas sustancias en el laboratorio y preferimos no afirmar lo que no podemos demostrar. Es un derivado lácteo y no es apto como sustituto libre de alérgenos para quien tiene alergia a la proteína de la leche. Si necesitas evitarlas por completo, consulta antes con tu médico." },
      { heading: "Cómo probarlo", text: "Si tienes intolerancia a la lactosa y tu médico no lo desaconseja, empieza con una cucharadita y observa cómo te sienta. Para conocer el producto en más detalle, lee [¿Qué es el ghee?](/guias/que-es-el-ghee)." },
    ],
    sources: [
      { title: "Healthline · Ghee: qué es y cómo se compara con la mantequilla", url: "https://www.healthline.com/nutrition/ghee" },
      { title: "Medical News Today · Ghee frente a mantequilla", url: "https://www.medicalnewstoday.com/articles/321707.php" },
      { title: "Cleveland Clinic · Ghee: lo que hay de cierto", url: "https://health.clevelandclinic.org/better-than-butter-separating-ghee-fact-from-fiction/" },
    ],
  },
  {
    slug: "cuanta-kombucha-tomar-al-dia",
    title: "¿Cuánta kombucha se puede tomar al día?",
    description: "No existe una dosis oficial de kombucha. Qué referencias se citan, qué puede pasar si se exagera y cómo empezar con prudencia.",
    published: "2027-01-19",
    category: "Kombucha",
    heroImage: { src: media.pack280, alt: 'Six pack de kombucha de Wandra en botellas de 280 ml' },
    productSlug: 'six-pack-kombucha-280-ml',
    keyPoints: ["No hay una dosis oficial; la referencia más citada es de unos 120 ml al día.", "Una botella de 280 ml es más del doble de esa referencia: puede compartirse.", "Es para mayores de edad y no se recomienda en embarazo ni lactancia."],
    related: ["para-que-sirve-la-kombucha", "kombucha-y-cafeina", "azucar-en-la-kombucha"],
    body: [
      { heading: "Respuesta corta", text: "No existe una dosis oficial de kombucha. La referencia que más se cita viene de los Centros para el Control de Enfermedades de Estados Unidos (CDC): unas 4 onzas al día, alrededor de 120 ml, probablemente no causan efectos adversos en personas sanas. Es una observación de seguridad, no una recomendación de consumo." },
      { heading: "Por qué conviene ir despacio", text: "La kombucha es ácida, contiene cafeína, algo de azúcar y alcohol residual, y es un producto vivo. Según la Cleveland Clinic, tomar demasiada puede asociarse con dolor de cabeza, náuseas y molestias digestivas. La tolerancia varía mucho de una persona a otra, así que más que una cifra, importa cómo te sienta." },
      { heading: "Cómo empezar", text: "Si es la primera vez, sirve un vaso pequeño, bien frío, y observa cómo te cae. Una botella de 280 ml equivale a más del doble de la referencia de los CDC, así que puedes compartirla o tomarla en dos momentos manteniéndola en la nevera. No la dejes fuera durante horas: la fermentación continúa y el sabor cambia, como explicamos en [Kombucha artesanal: producto vivo y cómo conservarla](/guias/kombucha-artesanal-producto-vivo-conservacion)." },
      { heading: "Qué más tener en cuenta", text: "Cuenta la cafeína que consumes en el día, sobre todo si bebes café o té; y recuerda que la kombucha contiene alcohol por la fermentación, como detallamos en [¿La kombucha tiene alcohol?](/guias/la-kombucha-tiene-alcohol)." },
      { heading: "Cuándo consultar", text: "Si tienes una enfermedad crónica, un sistema inmune debilitado, necesitas controlar el azúcar o tomas medicamentos, consulta con tu médico antes de incluirla de forma regular. Y si después de tomarla sientes un malestar persistente, suspéndela y consulta." },
      { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
    ],
    sources: [
      { title: "Cleveland Clinic · Beneficios de la kombucha y cuánto tomar", url: "https://health.clevelandclinic.org/what-are-kombuchas-health-benefits-and-how-much-can-you-safely-drink" },
      { title: "Clínica Mayo · Kombucha: ¿tiene beneficios para la salud?", url: "https://www.mayoclinic.org/health/kombucha-tea/an01658" },
      { title: "BC Centre for Disease Control · Guía de conservación de kombucha y jun", url: "https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.11%20Kombucha%20and%20Jun.pdf" },
    ],
  },
  {
    slug: "kombucha-flor-de-jamaica",
    title: "Kombucha de flor de Jamaica: qué es y a qué sabe",
    description: "La flor de Jamaica es el cáliz rojo de la roselle. Qué aporta a la kombucha, cómo se hace la de Wandra y cómo servirla.",
    published: "2027-01-26",
    category: "Kombucha",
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
  },
  {
    slug: "ghee-vs-aceite-de-coco-y-de-oliva",
    title: "Ghee, aceite de coco o aceite de oliva: cuál usar para cocinar",
    description: "Cada grasa tiene su mejor uso. Cómo se comportan con el calor, qué sabor aportan y por qué el punto de humo no lo es todo.",
    published: "2027-02-02",
    category: "Ghee",
    heroImage: { src: media.ghee, alt: 'Frasco de ghee de Wandra para cocinar' },
    productSlug: 'ghee',
    keyPoints: ["El ghee aguanta más calor que la mantequilla; el aceite de oliva extra virgen luce más en crudo.", "El ghee y el aceite de coco son grasas saturadas; la del aceite de oliva es sobre todo monoinsaturada.", "Más que el punto de humo, importan el tipo de grasa y la cantidad que uses."],
    related: ["ghee-en-la-cocina", "ghee-mantequilla-o-margarina", "mantequilla-clarificada-que-es"],
    body: [
      { heading: "Respuesta corta", text: "No hay una grasa ganadora para todo. El ghee funciona bien para saltear y sellar a fuego medio-alto, el aceite de oliva extra virgen es mejor en crudo o a fuego medio, y el aceite de coco sirve cuando quieres su sabor o una grasa que se vuelve sólida. Elige según el método de cocción, el sabor que buscas y la cantidad que vas a usar." },
      { heading: "Qué es el punto de humo", text: "Es la temperatura a la que una grasa empieza a humear y a degradarse, y le da un sabor amargo al plato. La Fundación Británica del Corazón advierte que ese dato solo indica cuándo se ve el humo: para entonces, la grasa ya ha empezado a descomponerse. Por eso no conviene usarlo como único criterio." },
      { heading: "Cómo se comporta cada una", text: "Estas son las diferencias que más se notan en la cocina.", subsections: [
        { heading: "Ghee", text: "Al no tener los sólidos de la leche, soporta más calor que la mantequilla común, según la Cleveland Clinic, y algunas fuentes lo consideran más resistente que el aceite de oliva en cocciones intensas. Aporta un sabor mantecoso y ligeramente tostado. Lo explicamos con más detalle en [Ghee en la cocina](/guias/ghee-en-la-cocina)." },
        { heading: "Aceite de oliva", text: "El extra virgen tiene un punto de humo relativamente bajo, de unos 160 a 190 °C según distintas fuentes, por lo que se recomienda para aliños, para terminar platos y para cocciones suaves. Los aceites de oliva más refinados aguantan temperaturas más altas, pero pierden parte del sabor." },
        { heading: "Aceite de coco", text: "El virgen puede usarse hasta unos 175 °C y conserva el aroma a coco; el refinado resiste más calor y es más neutro. Es sólido a temperatura ambiente fresca y funciona bien en repostería." },
      ] },
      { heading: "El tipo de grasa también cuenta", text: "El ghee, la mantequilla y el aceite de coco son grasas saturadas; el aceite de oliva es sobre todo monoinsaturado. La Organización Mundial de la Salud recomienda que las grasas saturadas aporten menos del 10 % de la energía diaria. Eso no prohíbe el ghee ni el coco: significa usarlos en cantidades moderadas y variar las grasas de tu cocina." },
      { heading: "Cómo elegir", text: "Para saltear verduras o sellar carnes, el [ghee de Wandra](/productos/ghee) es una buena opción. Para ensaladas y para rociar al final, usa aceite de oliva extra virgen. Para postres, panes y recetas con sabor tropical, el aceite de coco. Si quieres comparar con otras grasas del día a día, lee [Ghee, mantequilla o margarina](/guias/ghee-mantequilla-o-margarina)." },
    ],
    sources: [
      { title: "Cleveland Clinic · Ghee: lo que hay de cierto", url: "https://health.clevelandclinic.org/better-than-butter-separating-ghee-fact-from-fiction/" },
      { title: "Fundación Británica del Corazón · Aceites para cocinar", url: "https://www.bhf.org.uk/informationsupport/heart-matters-magazine/nutrition/ask-the-expert/oils-in-cooking" },
      { title: "Harvard Health · Opciones de aceites de cocina saludables", url: "https://www.health.harvard.edu/heart-health/expand-your-healthy-cooking-oil-choices" },
      { title: "HealthPartners · Aceites de cocina y puntos de humo", url: "https://www.healthpartners.com/blog/healthy-cooking-oils/" },
      { title: "Healthline · Guía de aceites de cocina", url: "https://www.healthline.com/health/health-benefits-cooking-oil-guide" },
      { title: "OMS · Dieta sana", url: "https://www.who.int/es/news-room/fact-sheets/detail/healthy-diet" },
    ],
  },
  {
    slug: "kombucha-de-jengibre",
    title: "Kombucha de jengibre: sabor, elaboración y precauciones",
    description: "Qué le aporta el jengibre a la kombucha, cómo hacemos la de Wandra y qué decir —y qué no— sobre sus supuestas propiedades.",
    published: "2027-02-09",
    category: "Kombucha",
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
  },
  {
    slug: "mantequilla-clarificada-que-es",
    title: "Mantequilla clarificada: qué es, cómo se hace y en qué se diferencia del ghee",
    description: "La mantequilla clarificada es mantequilla sin agua ni sólidos lácteos. Cómo se prepara, para qué sirve y qué la separa del ghee.",
    published: "2027-02-16",
    category: "Ghee",
    heroImage: { src: media.ghee, alt: 'Ghee de Wandra, mantequilla clarificada de vaca' },
    productSlug: 'ghee',
    keyPoints: ["Es mantequilla a la que se le quitan el agua y los sólidos de la leche.", "El ghee es una variante que se cocina más tiempo y por eso es más tostada y aromática.", "Resiste más calor que la mantequilla y se conserva mejor."],
    related: ["que-es-el-ghee", "ghee-lactosa-y-caseina", "ghee-vs-aceite-de-coco-y-de-oliva"],
    body: [
      { heading: "Respuesta corta", text: "La mantequilla clarificada es mantequilla a la que se le han retirado el agua y los sólidos de la leche, de modo que queda una grasa limpia y dorada. El ghee es una versión de ella: se calienta más tiempo, y los sólidos se tuestan un poco antes de retirarse, lo que le da un sabor más intenso, tostado y avellanado." },
      { heading: "Cómo se hace", text: "Se derrite mantequilla a fuego bajo. Primero sube una espuma blanca (el agua que se evapora), después los sólidos se separan y se hunden, y la grasa queda transparente. Para la mantequilla clarificada se retiran la espuma y el fondo; para el ghee se sigue calentando hasta que los sólidos se doran, y luego se cuela. El tiempo y la temperatura cambian el sabor del resultado." },
      { heading: "Qué ventajas tiene", text: "Sin los sólidos de la leche, la mantequilla clarificada y el ghee aguantan más calor sin quemarse que la mantequilla común, y duran más tiempo porque se retira el agua. Por eso son útiles para saltear, sellar y freír con poco aceite. En su elaboración se retiran el agua y parte de los sólidos lácteos, pero siguen siendo derivados lácteos: no son un sustituto libre de alérgenos para quien tiene alergia a la proteína de la leche. Lo explicamos en [Ghee, lactosa y caseína](/guias/ghee-lactosa-y-caseina)." },
      { heading: "Mantequilla clarificada o ghee: cuál elegir", text: "Depende del sabor que busques.", subsections: [
        { heading: "Si buscas un sabor neutro", text: "La mantequilla clarificada simple aporta sabor a mantequilla sin notas tostadas; sirve para salsas delicadas y pescados." },
        { heading: "Si buscas más aroma", text: "El ghee tiene un perfil más tostado y se nota en arroces, legumbres, huevos y verduras salteadas." },
      ] },
      { heading: "El ghee de Wandra", text: "Nuestro [ghee](/productos/ghee) se elabora en Armenia, Quindío, con mantequilla fresca de productores campesinos de la región y un solo ingrediente. Para ideas de uso, lee [Ghee en la cocina](/guias/ghee-en-la-cocina); y para entender el producto desde cero, [¿Qué es el ghee?](/guias/que-es-el-ghee)." },
    ],
    sources: [
      { title: "Healthline · Ghee: qué es y cómo se compara con la mantequilla", url: "https://www.healthline.com/nutrition/ghee" },
      { title: "Medical News Today · Ghee frente a mantequilla", url: "https://www.medicalnewstoday.com/articles/321707.php" },
      { title: "Cleveland Clinic · Ghee: lo que hay de cierto", url: "https://health.clevelandclinic.org/better-than-butter-separating-ghee-fact-from-fiction/" },
      { title: "Universidad McGill · Ghee y mantequilla clarificada", url: "https://www.mcgill.ca/oss/node/7348" },
    ],
  },
  {
    slug: "kombucha-y-cafeina",
    title: "Kombucha y cafeína: qué debes saber",
    description: "La kombucha de té negro contiene cafeína. Por qué no hay una cifra única, cuánta es razonable para un adulto y quién debe cuidarla.",
    published: "2027-02-23",
    category: "Kombucha",
    heroImage: { src: media.coffee, alt: 'Kombucha Café de Wandra' },
    productSlug: 'kombucha-cafe',
    keyPoints: ["La kombucha de Wandra parte de té negro, que contiene cafeína.", "Para la mayoría de adultos, la FDA cita 400 mg al día como una cantidad sin efectos negativos habituales.", "No publicamos una cifra de cafeína por botella porque aún no la hemos medido."],
    related: ["cuanta-kombucha-tomar-al-dia", "kombucha-de-cafe", "para-que-sirve-la-kombucha"],
    body: [
      { heading: "Respuesta corta", text: "Sí: la kombucha hecha con té negro o verde contiene cafeína, porque la cafeína viene de la hoja de té. La cantidad depende de la receta, de cuánto té se usa y del tiempo de fermentación, así que no hay una cifra única válida para todas las marcas." },
      { heading: "Por qué no damos una cifra", text: "Cualquier número que publicáramos sería una estimación. No hemos medido la cafeína en nuestros lotes y preferimos decirlo antes que prometer un dato que no podemos respaldar. Si necesitas controlarla de forma estricta, trata la kombucha como una bebida con cafeína y cuenta una porción dentro de tu consumo diario." },
      { heading: "Cuánta cafeína es razonable", text: "La FDA señala que, para la mayoría de los adultos, unos 400 mg de cafeína al día —alrededor de dos o tres tazas de café de 12 onzas— es una cantidad que no suele asociarse con efectos negativos. Es una referencia general: el peso, los medicamentos, las condiciones de salud y la sensibilidad individual cambian mucho lo que cada persona tolera." },
      { heading: "Quién debe cuidarla", text: "En el embarazo y la lactancia, la Clínica Mayo recomienda hablar con el profesional de salud sobre cuánta cafeína tomar; nuestra kombucha no se recomienda en esas etapas. También conviene moderarla si te cuesta dormir, si sientes palpitaciones o nerviosismo, o si tomas medicamentos que interactúan con ella. Para niños y adolescentes la FDA advierte que el exceso de cafeína puede causar efectos como aumento del ritmo cardíaco o ansiedad; además, nuestra kombucha es solo para mayores de edad." },
      { heading: "Consejos prácticos", text: "Si eres sensible a la cafeína, tómala temprano y no cerca de la hora de dormir. Suma lo que ya consumes en café, té y gaseosas. Y si buscas una opción sin cafeína, la kombucha no lo es; lo contamos con más detalle en [¿Qué es la kombucha?](/guias/que-es-la-kombucha) y en [¿Cuánta kombucha se puede tomar al día?](/guias/cuanta-kombucha-tomar-al-dia)." },
      { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
    ],
    sources: [
      { title: "FDA · ¿Cuánta cafeína es demasiada?", url: "https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much" },
      { title: "Clínica Mayo · Cafeína: ¿cuánta es demasiada?", url: "https://www.mayoclinic.org/healthy-lifestyle/nutrition-and-healthy-eating/in-depth/caffeine/art-20045678" },
      { title: "Cleveland Clinic · Beneficios de la kombucha y cuánto tomar", url: "https://health.clevelandclinic.org/what-are-kombuchas-health-benefits-and-how-much-can-you-safely-drink" },
    ],
  },
  {
    slug: "azucar-en-la-kombucha",
    title: "Azúcar en la kombucha: por qué lleva y cómo leer la etiqueta",
    description: "La kombucha se elabora con azúcar, pero el cultivo consume buena parte. Por qué se añade, de qué depende lo que queda y cómo leer la tabla nutricional.",
    published: "2027-03-02",
    category: "Kombucha",
    heroImage: { src: media.ritual, alt: 'Dos kombuchas Wandra listas para compartir' },
    productSlug: 'kombucha-flor-de-jamaica',
    keyPoints: ["Se añade azúcar al té porque el cultivo la necesita para fermentar.", "Cuánta queda depende de la receta, del tiempo de fermentación y del sabor.", "La referencia es la tabla nutricional vigente de la etiqueta y su tamaño de porción."],
    related: ["cuanta-kombucha-tomar-al-dia", "que-es-la-kombucha", "kombucha-y-cafeina"],
    body: [
      { heading: "Respuesta corta", text: "Toda kombucha se elabora con azúcar: es el alimento del cultivo de levaduras y bacterias que la fermenta. Durante la fermentación el cultivo transforma una parte del azúcar en ácidos y en una pequeña cantidad de alcohol, y otra parte queda en la bebida. Cuánta queda depende del producto." },
      { heading: "Por qué lleva azúcar", text: "Sin azúcar, el cultivo no tiene de qué alimentarse y no hay fermentación. En Wandra usamos azúcar de caña, y la fermentación dura entre 7 y 14 días. En general, a mayor tiempo de fermentación, más azúcar se consume y más ácida y seca resulta la kombucha." },
      { heading: "De qué depende lo que queda", text: "Del tiempo y la temperatura de fermentación, de la cantidad de azúcar de partida, del cultivo y de los ingredientes que se añaden después. Por eso dos kombuchas no son comparables sin mirar su etiqueta, y por eso no damos una cifra estimada: cambia entre lotes y sabores. Para saber cuánta tiene tu botella, remítete siempre a la tabla nutricional vigente de su etiqueta y al tamaño de porción que declara." },
      { heading: "Cómo leer la etiqueta", text: "Tres cosas que conviene mirar en la tabla nutricional de cualquier kombucha.", subsections: [
        { heading: "Mira el tamaño de la porción", text: "Los azúcares de la tabla se refieren a una porción definida; una botella puede contener más de una." },
        { heading: "Mira los azúcares totales", text: "Es el dato que mejor sirve para comparar entre marcas y sabores." },
        { heading: "Revisa los ingredientes", text: "Busca si la bebida lleva azúcares, jarabes o jugos añadidos después de la fermentación." },
      ] },
      { heading: "Una referencia general", text: "La Organización Mundial de la Salud recomienda que los azúcares libres aporten menos del 10 % de la energía diaria, y señala que bajar de 5 %, unos 25 gramos al día, ofrece beneficios adicionales. Es una referencia para toda la dieta, no una regla específica para la kombucha." },
      { heading: "Quién debe consultar", text: "Si tienes diabetes o necesitas controlar el azúcar, habla con tu médico antes de incluirla de forma regular. Para saber más sobre la bebida, lee [¿Qué es la kombucha?](/guias/que-es-la-kombucha) y [¿Cuánta kombucha se puede tomar al día?](/guias/cuanta-kombucha-tomar-al-dia)." },
      { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
    ],
    sources: [
      { title: "OMS · Directriz sobre la ingesta de azúcares", url: "https://www.who.int/news/item/04-03-2015-who-calls-on-countries-to-reduce-sugars-intake-among-adults-and-children" },
      { title: "BC Centre for Disease Control · Guía de conservación de kombucha y jun", url: "https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.11%20Kombucha%20and%20Jun.pdf" },
      { title: "Clínica Mayo · Kombucha: ¿tiene beneficios para la salud?", url: "https://www.mayoclinic.org/health/kombucha-tea/an01658" },
    ],
  },
  {
    slug: "kombucha-de-cafe",
    title: "Kombucha de café: qué es y cómo disfrutarla",
    description: "Una base de té negro fermentado con infusión de café especial colombiano. Cómo es, cómo servirla y qué considerar por su cafeína.",
    published: "2027-03-09",
    category: "Kombucha",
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
  },
  {
    slug: "kombucha-para-restaurantes-y-tiendas",
    title: "Kombucha para restaurantes, cafés y tiendas: cómo ofrecerla bien",
    description: "Una kombucha viva exige cadena de frío y buena presentación. Guía práctica para cafés, restaurantes y tiendas que quieren venderla.",
    published: "2027-03-16",
    category: "Kombucha",
    heroImage: { src: media.delivery, alt: 'Caja de kombucha Wandra de 500 ml' },
    productSlug: 'six-pack-kombucha-500-ml',
    keyPoints: ["Es un producto vivo y sin pasteurizar: debe estar entre 0 y 6 °C desde que llega.", "Se ofrece en botellas de vidrio de 280 ml y 500 ml, y para negocios también de 1.000 ml.", "Wandra atiende a cafés, restaurantes y tiendas desde su página de mayoristas."],
    related: ["kombucha-artesanal-producto-vivo-conservacion", "que-es-la-kombucha", "la-kombucha-tiene-alcohol"],
    body: [
      { heading: "Por qué ofrecerla", text: "La kombucha es una bebida que muchos clientes ya conocen o quieren probar, y encaja bien en cartas de cafés, restaurantes de comida fresca, tiendas de productos locales y gimnasios. Una kombucha artesanal del Quindío, además, cuenta una historia local que se puede contar en la mesa." },
      { heading: "La cadena de frío es lo primero", text: "Nuestra kombucha no está pasteurizada, así que sigue viva. Debe permanecer entre 0 y 6 °C desde que llega a tu establecimiento: no la dejes durante horas a temperatura ambiente, porque la fermentación continúa y cambia el sabor y la presión de la botella. Dedica un espacio de la nevera a ella, rota las botellas por fecha de salida y respeta el plazo de la etiqueta. Más detalles en [Kombucha artesanal: producto vivo y cómo conservarla](/guias/kombucha-artesanal-producto-vivo-conservacion)." },
      { heading: "Cómo presentarla en la carta", text: "Describe solo el sabor y el proceso, sin promesas de salud: «kombucha artesanal de té negro, ácida y fresca». Indica los sabores disponibles y el tamaño de la botella. Informa al cliente, en la carta o al servirla, que es un producto vivo y sin pasteurizar que se conserva entre 0 y 6 °C; que contiene cafeína y alcohol residual de la fermentación; que es solo para mayores de edad y que no se recomienda en embarazo ni lactancia. Capacita a tu equipo para responder estas preguntas; puede apoyarse en [¿La kombucha tiene alcohol?](/guias/la-kombucha-tiene-alcohol)." },
      { heading: "Cómo servirla", text: "Muy fría y abierta con cuidado, porque tiene gas. Sírvela en copa o vaso de vidrio, con hielo si el cliente lo prefiere, y acompáñala con una rodaja de fruta o jengibre según el sabor. Si no se termina una botella, guárdala de inmediato en la nevera y consúmela pronto." },
      { heading: "Cómo pedirla", text: "Si tienes un café, restaurante, tienda o distribuidora, escríbenos desde la página de [mayoristas](/mayoristas): te contamos cómo hacer tu pedido. Para negocios manejamos botellas de 280 ml y 500 ml y también de 1.000 ml, un formato que se atiende solo por esta vía. Para conocer la bebida antes de ofrecerla, lee [¿Qué es la kombucha?](/guias/que-es-la-kombucha)." },
      { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
    ],
    sources: [
      { title: "BC Centre for Disease Control · Guía de conservación de kombucha y jun", url: "https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.11%20Kombucha%20and%20Jun.pdf" },
      { title: "Clínica Mayo · Kombucha: ¿tiene beneficios para la salud?", url: "https://www.mayoclinic.org/health/kombucha-tea/an01658" },
    ],
  },
  {
    slug: "kombucha-con-gas-como-abrirla",
    title: "Kombucha con gas: por qué burbujea y cómo abrirla sin sorpresas",
    description: "El gas de la kombucha viene de la fermentación. Por qué una botella viva burbujea más con el calor y cómo abrirla en frío, despacio y sin derramarla.",
    published: "2027-01-08",
    category: "Kombucha",
    heroImage: { src: media.pack280, alt: 'Seis botellas de kombucha Wandra de 280 ml' },
    productSlug: 'six-pack-kombucha-280-ml',
    keyPoints: ["El gas viene de la fermentación: una kombucha sin pasteurizar sigue viva en la botella.", "El frío frena la fermentación y el calor la acelera: guárdala siempre en la nevera.", "Ábrela fría, despacio y sin sacudirla, con un vaso a mano."],
    related: ["kombucha-artesanal-producto-vivo-conservacion", "que-es-la-kombucha", "kombucha-para-restaurantes-y-tiendas"],
    body: [
      { heading: "Respuesta corta", text: "Las burbujas de la kombucha son parte del proceso: durante la fermentación, las levaduras y las bacterias del cultivo producen dióxido de carbono, y en una botella cerrada ese gas queda disuelto en la bebida. Por eso, al destaparla, se oye el «pssst» y aparece espuma. Es normal, pero conviene abrirla con cuidado." },
      { heading: "Por qué a veces burbujea más", text: "Nuestra kombucha no se pasteuriza, así que el cultivo sigue activo después de embotellar. Mientras la botella permanece fría, entre 0 y 6 °C, la fermentación avanza muy despacio. Si se deja horas a temperatura ambiente, se acelera y se produce más gas, y por eso puede salir más espuma al abrirla. Lo explicamos con más detalle en [Kombucha artesanal: producto vivo y cómo conservarla](/guias/kombucha-artesanal-producto-vivo-conservacion)." },
      { heading: "Cómo abrirla sin derramarla", text: "Tres hábitos sencillos hacen la diferencia.", subsections: [
        { heading: "Ábrela fría", text: "Sácala de la nevera justo antes de servirla. Una botella fría tiene menos gas listo para escapar." },
        { heading: "Despacio y sin sacudirla", text: "Afloja la tapa poco a poco, dejando que el gas salga antes de abrirla del todo. Evita moverla o agitarla." },
        { heading: "Con un vaso cerca", text: "Mantén la botella inclinada hacia un vaso y alejada de tu cara. Si sube espuma, haz una pausa y sigue sirviendo cuando baje." },
      ] },
      { heading: "Si algo te parece raro", text: "Si una botella llega muy inflada, con la tapa abombada, o si el olor o el aspecto no te parecen normales, no la consumas y escríbenos con la foto y el lote. Es un producto vivo y preferimos que preguntes. Para entender qué es la bebida desde cero, lee [¿Qué es la kombucha?](/guias/que-es-la-kombucha)." },
      { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
    ],
    sources: [
      { title: "BC Centre for Disease Control · Guía de conservación de kombucha y jun", url: "https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.11%20Kombucha%20and%20Jun.pdf" },
      { title: "Universidad Estatal de Michigan · Aspectos de seguridad alimentaria de la kombucha", url: "https://www.canr.msu.edu/news/food-safety-aspects-of-kombucha" },
    ],
  },
  {
    slug: "como-servir-y-combinar-la-kombucha",
    title: "Cómo servir y combinar la kombucha",
    description: "Temperatura, vaso y platos que acompañan bien a cada sabor de kombucha de Wandra: café, jengibre y flor de Jamaica.",
    published: "2027-01-15",
    category: "Kombucha",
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
  },
  {
    slug: "cuanto-dura-el-ghee-y-como-guardarlo",
    title: "¿Cuánto dura el ghee y cómo guardarlo?",
    description: "El ghee dura más que la mantequilla porque no tiene agua ni sólidos lácteos. Cómo guardar el frasco, qué cambios son normales y cuándo desecharlo.",
    published: "2027-01-22",
    category: "Ghee",
    heroImage: { src: media.ghee, alt: 'Frasco de ghee de Wandra' },
    productSlug: 'ghee',
    keyPoints: ["El ghee de Wandra tiene una vida útil de 12 meses y no requiere refrigeración.", "Dura más que la mantequilla porque se le retiran el agua y los sólidos lácteos.", "Usa siempre una cuchara limpia y seca: el agua acorta su duración."],
    related: ["que-es-el-ghee", "ghee-en-la-cocina", "mantequilla-clarificada-que-es"],
    body: [
      { heading: "Respuesta corta", text: "El ghee de Wandra tiene una vida útil de 12 meses y no requiere refrigeración. Se conserva mejor que la mantequilla común porque, al elaborarlo, se evaporan el agua y se retiran los sólidos de la leche, que son las partes que se echan a perder primero." },
      { heading: "Cómo guardarlo", text: "Mantén el frasco bien cerrado, en un lugar fresco y lejos de la luz y del calor directo. Saca el ghee siempre con una cuchara limpia y seca: una gota de agua o restos de comida dentro del frasco acortan su duración. No hace falta refrigerarlo." },
      { heading: "Cambios normales", text: "El ghee es una grasa y cambia de textura con la temperatura: en un lugar fresco se vuelve más sólido y cremoso, y en uno cálido se ablanda o se derrite. Cleveland Clinic señala que puede separarse en el frasco y conviene mezclarlo antes de usarlo. Son cambios de textura, no de calidad." },
      { heading: "Cuándo no usarlo", text: "Si huele rancio, tiene un sabor agrio o desagradable, o aparecen moho o agua en el frasco, deséchalo. Una vez abierto, consúmelo en el menor tiempo posible y respeta la fecha de la etiqueta." },
      { heading: "Para saber más", text: "Si quieres entender el producto desde cero, lee [¿Qué es el ghee?](/guias/que-es-el-ghee). Para usarlo en la cocina, [Ghee en la cocina](/guias/ghee-en-la-cocina). Puedes ver el [ghee de Wandra](/productos/ghee) en el catálogo." },
    ],
    sources: [
      { title: "Cleveland Clinic · Ghee: lo que hay de cierto", url: "https://health.clevelandclinic.org/better-than-butter-separating-ghee-fact-from-fiction/" },
      { title: "Healthline · Ghee: qué es y cómo se compara con la mantequilla", url: "https://www.healthline.com/nutrition/ghee" },
      { title: "Medical News Today · Ghee frente a mantequilla", url: "https://www.medicalnewstoday.com/articles/321707.php" },
    ],
  },
  {
    slug: "que-es-el-scoby",
    title: "¿Qué es el SCOBY? El cultivo vivo de la kombucha",
    description: "SCOBY es la sigla en inglés de «cultivo simbiótico de bacterias y levaduras». Qué hace en la kombucha y por qué importa la higiene al elaborarla.",
    published: "2027-01-29",
    category: "Kombucha",
    heroImage: { src: media.ritualVideo, alt: 'Proceso de fermentación de Kombucha Wandra' },
    productSlug: 'kombucha-cafe',
    keyPoints: ["SCOBY significa «cultivo simbiótico de bacterias y levaduras».", "Es el que fermenta el té azucarado y lo convierte en kombucha.", "Preparar kombucha en casa exige higiene estricta; por eso importa quién la elabora."],
    related: ["que-es-la-kombucha", "la-kombucha-tiene-alcohol", "como-elegir-una-buena-kombucha-artesanal"],
    body: [
      { heading: "Respuesta corta", text: "SCOBY viene del inglés Symbiotic Culture Of Bacteria and Yeast: un cultivo simbiótico de bacterias y levaduras. Es el responsable de fermentar el té azucarado y convertirlo en kombucha. Se suele ver como un disco gelatinoso que flota en el recipiente, aunque lo que importa es la comunidad de microorganismos que trabaja junta." },
      { heading: "Qué hace en la fermentación", text: "Las levaduras transforman parte del azúcar en alcohol y en gas, y las bacterias acéticas convierten parte de ese alcohol en ácidos. Por eso la kombucha termina ácida, con gas y con un pequeño contenido de alcohol residual. Lo contamos con más detalle en [¿La kombucha tiene alcohol?](/guias/la-kombucha-tiene-alcohol)." },
      { heading: "El SCOBY y la kombucha de Wandra", text: "Nuestra kombucha parte de té negro, azúcar de caña, agua tratada y cultivo. Fermenta en Armenia, Quindío, entre 7 y 14 días, y la embotellamos sin pasteurizar: por eso el cultivo sigue vivo y la botella debe mantenerse entre 0 y 6 °C." },
      { heading: "Un aviso sobre prepararla en casa", text: "Mucha gente pregunta si se puede hacer kombucha en casa. La Clínica Mayo advierte que, cuando se elabora sin la higiene necesaria, pueden crecer bacterias indeseadas, y que se han reportado malestares estomacales, infecciones y reacciones alérgicas en algunas personas. Si decides prepararla, la higiene, el pH y la conservación son tan importantes como el cultivo. Para entender qué es la bebida, lee [¿Qué es la kombucha?](/guias/que-es-la-kombucha)." },
      { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
    ],
    sources: [
      { title: "Clínica Mayo · Kombucha: ¿tiene beneficios para la salud?", url: "https://www.mayoclinic.org/health/kombucha-tea/an01658" },
      { title: "Kombucha como bebida de efectos benéficos para la salud humana (Plant Foods Hum Nutr, 2024)", url: "https://pubmed.ncbi.nlm.nih.gov/38602651/" },
      { title: "BC Centre for Disease Control · Guía de conservación de kombucha y jun", url: "https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.11%20Kombucha%20and%20Jun.pdf" },
    ],
  },
  {
    slug: "cinco-ideas-con-ghee-para-la-semana",
    title: "Cinco ideas con ghee para la semana (más allá de los huevos)",
    description: "Arepas, palomitas, papas, frijoles y pasta: cinco usos sencillos del ghee en la cocina diaria, con cantidades y pasos simples.",
    published: "2027-02-05",
    category: "Ghee",
    heroImage: { src: media.ghee, alt: 'Frasco de ghee de Wandra para cocinar' },
    productSlug: 'ghee',
    keyPoints: ["Cinco usos cotidianos: arepa, palomitas, papas, frijoles y pasta.", "Una cucharadita o dos suele bastar: es una grasa muy concentrada.", "Para arroz, verduras y huevos, mira «Ghee en la cocina»."],
    related: ["ghee-en-la-cocina", "ghee-vs-aceite-de-coco-y-de-oliva", "cuanto-dura-el-ghee-y-como-guardarlo"],
    body: [
      { heading: "Antes de empezar", text: "El ghee es una grasa concentrada, así que rinde: con una cucharadita o dos se logra mucho sabor. Para arroz, verduras asadas y huevos ya tienes ideas en [Ghee en la cocina](/guias/ghee-en-la-cocina); aquí van otras cinco." },
      { heading: "Cinco ideas sencillas", text: "Todas se preparan en pocos minutos.", subsections: [
        { heading: "1. Arepa o pan tostado", text: "Unta una capa fina de ghee sobre la arepa recién salida o sobre pan tostado, con una pizca de sal. También sirve para dorar la arepa en la sartén en lugar de mantequilla." },
        { heading: "2. Palomitas de maíz", text: "Derrite una cucharadita de ghee y úsala para reventar el maíz en una olla tapada, o báñalas con él al final. Añade sal al gusto." },
        { heading: "3. Papas o yuca doradas", text: "Cuece las papas o la yuca, escúrrelas bien y dóralas en una sartén con una cucharada de ghee hasta que tomen color por los bordes." },
        { heading: "4. Sofrito para frijoles o lentejas", text: "Sofríe cebolla, ajo y tomate en ghee antes de añadirlos a la olla. Ese primer paso les da un sabor más redondo al plato." },
        { heading: "5. Pasta con ghee y ajo", text: "Dora un diente de ajo laminado en ghee a fuego medio, mézclalo con la pasta caliente y termina con pimienta y queso rallado." },
      ] },
      { heading: "Algunas precauciones", text: "Calienta a fuego medio y no lo lleves a humo constante. Usa siempre una cuchara limpia y seca para sacarlo del frasco y guárdalo bien cerrado, como explicamos en [¿Cuánto dura el ghee y cómo guardarlo?](/guias/cuanto-dura-el-ghee-y-como-guardarlo). Como toda grasa, úsalo con moderación. Conoce el [ghee de Wandra](/productos/ghee) en el catálogo." },
    ],
    sources: [
      { title: "Cleveland Clinic · Ghee: lo que hay de cierto", url: "https://health.clevelandclinic.org/better-than-butter-separating-ghee-fact-from-fiction/" },
      { title: "Medical News Today · Ghee frente a mantequilla", url: "https://www.medicalnewstoday.com/articles/321707.php" },
    ],
  },
  {
    slug: "ghee-en-reposteria-reemplazar-mantequilla",
    title: "Ghee en repostería: cómo reemplazar la mantequilla",
    description: "El ghee no tiene agua ni sólidos lácteos, y eso cambia la textura de masas y galletas. Cuándo conviene reemplazar la mantequilla y cuándo no.",
    published: "2027-02-12",
    category: "Ghee",
    heroImage: { src: media.ghee, alt: 'Ghee de Wandra para repostería' },
    productSlug: 'ghee',
    keyPoints: ["La mantequilla contiene agua y sólidos lácteos; el ghee no.", "Reemplázala primero en recetas con mantequilla derretida: brownies, galletas, panqués.", "En masas con mantequilla fría, como el hojaldre, el resultado cambia: haz una prueba pequeña."],
    related: ["mantequilla-clarificada-que-es", "ghee-vs-aceite-de-coco-y-de-oliva", "cinco-ideas-con-ghee-para-la-semana"],
    body: [
      { heading: "Respuesta corta", text: "En muchas recetas se puede usar ghee en lugar de mantequilla, pero no es un cambio idéntico: el ghee es grasa casi pura, mientras que la mantequilla contiene agua y sólidos lácteos que influyen en la textura y en el dorado. Empieza por recetas sencillas y haz una prueba pequeña." },
      { heading: "Qué cambia al hornear", text: "La mantequilla aporta agua, que genera vapor y ayuda a que las masas suban, y sólidos lácteos, que se doran y dan sabor. Al reemplazarla por ghee, el resultado suele ser más denso y más aromático, con un sabor tostado y avellanado. En masas muy delicadas esa diferencia se nota más." },
      { heading: "Dónde funciona mejor", text: "Es un buen punto de partida en recetas que ya piden mantequilla derretida, como brownies, galletas, panqués, muffins y tortas húmedas. También sirve para untar moldes y para dorar masas saladas. El ghee es sólido en lugares frescos: derrítelo y déjalo entibiar antes de mezclarlo con huevos." },
      { heading: "Dónde conviene probar primero", text: "En masas que dependen de mantequilla fría y en capas, como hojaldre, croissants o galletas de masa quebrada, la diferencia es mayor. Si quieres probar, reemplaza la mitad de la mantequilla y compara." },
      { heading: "Un consejo práctico", text: "No existe una regla universal de cantidades. Cleveland Clinic recomienda usarlo como se usaría la mantequilla; como punto de partida, usa una cantidad parecida, ajusta según el resultado y anota lo que funciona. Para entender qué es y cómo se hace, lee [¿Qué es el ghee?](/guias/que-es-el-ghee) y conoce el [ghee de Wandra](/productos/ghee)." },
    ],
    sources: [
      { title: "Cleveland Clinic · Ghee: lo que hay de cierto", url: "https://health.clevelandclinic.org/better-than-butter-separating-ghee-fact-from-fiction/" },
      { title: "Medical News Today · Ghee frente a mantequilla", url: "https://www.medicalnewstoday.com/articles/321707.php" },
      { title: "Healthline · Ghee: qué es y cómo se compara con la mantequilla", url: "https://www.healthline.com/nutrition/ghee" },
    ],
  },
  {
    slug: "a-que-sabe-la-kombucha",
    title: "¿A qué sabe la kombucha? Guía para tu primera botella",
    description: "Ácida, fresca y con gas. Cómo es el sabor de la kombucha, qué esperar de cada sabor de Wandra y cómo servirla para probarla por primera vez.",
    published: "2027-02-19",
    category: "Kombucha",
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
  },
  {
    slug: "como-elegir-una-buena-kombucha-artesanal",
    title: "Cómo elegir una buena kombucha artesanal: qué mirar en la etiqueta",
    description: "Seis cosas que revisar antes de comprar kombucha: conservación, ingredientes, registro sanitario, tabla nutricional, advertencias y fecha.",
    published: "2027-02-26",
    category: "Kombucha",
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

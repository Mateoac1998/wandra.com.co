import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "que-es-la-kombucha",
  title: "¿Qué es la kombucha?",
  description: "La kombucha es té endulzado fermentado con un cultivo de bacterias y levaduras (SCOBY). Qué lleva, cómo se hace, a qué sabe y cómo conservarla.",
  published: "2025-01-28",
  updated: "2026-12-21",
  category: "Kombucha",
  cluster: 'kombucha',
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
};

import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "que-es-el-scoby",
  title: "¿Qué es el SCOBY? El cultivo vivo de la kombucha",
  description: "SCOBY es la sigla en inglés de «cultivo simbiótico de bacterias y levaduras». Qué hace en la kombucha y por qué importa la higiene al elaborarla.",
  published: "2027-01-29",
  category: "Kombucha",
  cluster: 'kombucha',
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
};

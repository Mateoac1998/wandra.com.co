import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "para-que-sirve-la-kombucha",
  title: "¿Para qué sirve la kombucha? Lo que dice la evidencia",
  description: "La kombucha se disfruta por su sabor y su tradición. Qué se sabe de sus supuestos beneficios, qué aún no está demostrado y cómo tomarla con criterio.",
  published: "2027-01-05",
  category: "Kombucha",
  cluster: 'kombucha',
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
};

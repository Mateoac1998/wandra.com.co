import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "ghee-lactosa-y-caseina",
  title: "Ghee, lactosa y caseína: qué sabemos y qué no",
  description: "El ghee se elabora separando el agua y parte de los sólidos de la leche, pero sigue siendo un derivado lácteo. Qué significa si tienes intolerancia o alergia.",
  published: "2027-01-12",
  category: "Ghee",
  cluster: 'ghee',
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
};

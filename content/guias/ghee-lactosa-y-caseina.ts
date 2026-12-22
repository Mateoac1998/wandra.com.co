import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "ghee-lactosa-y-caseina",
  title: "Ghee, lactosa y caseína: qué sabemos y qué no",
  description: "El ghee se separa de los sólidos de la leche, así que contiene muy poca lactosa y caseína. Qué significa eso si tienes intolerancia o alergia.",
  published: "2027-01-12",
  category: "Ghee",
  cluster: 'ghee',
  heroImage: { src: media.ghee, alt: 'Frasco de ghee de Wandra' },
  productSlug: 'ghee',
  keyPoints: ["Al retirar los sólidos de la leche, el ghee contiene muy poca lactosa y caseína.", "Intolerancia a la lactosa y alergia a la proteína de la leche no son lo mismo.", "El ghee sigue siendo un lácteo: con alergia a la leche, consulta primero a tu médico."],
  related: ["que-es-el-ghee", "ghee-mantequilla-o-margarina", "mantequilla-clarificada-que-es"],
  body: [
    { heading: "Respuesta corta", text: "El ghee contiene mucho menos lactosa y caseína que la mantequilla, porque durante su elaboración se retiran los sólidos de la leche. Pero «muy poca» no significa «ninguna»: sigue siendo un producto lácteo, y para quien tiene alergia a la leche la respuesta cambia." },
    { heading: "Qué son la lactosa y la caseína", text: "La lactosa es el azúcar de la leche; la caseína, una de sus proteínas. Ambas se concentran en la parte no grasa de la leche, es decir, en el agua y en los sólidos que la mantequilla conserva en pequeñas cantidades." },
    { heading: "Por qué el ghee tiene tan poca", text: "El ghee se obtiene calentando mantequilla hasta que el agua se evapora y los sólidos lácteos se separan de la grasa; luego se retiran. Lo que queda es casi grasa pura. Por eso diversas fuentes coinciden en que contiene mucha menos lactosa que la mantequilla común, aunque la cantidad exacta depende de cómo se elabore y se filtre cada lote." },
    { heading: "Intolerancia frente a alergia", text: "La intolerancia a la lactosa es una dificultad digestiva con ese azúcar, y muchas personas con ella toleran bien el ghee por las cantidades tan bajas. La alergia a la proteína de la leche es una reacción del sistema inmune: la Asociación de Asma y Alergia de Estados Unidos recomienda a quienes tienen alergia a la caseína evitar tanto la mantequilla como el ghee. Si tu caso es el segundo, no lo pruebes sin hablar antes con tu médico." },
    { heading: "Qué decimos del ghee de Wandra", text: "Nuestro [ghee](/productos/ghee) se elabora en Armenia, Quindío, con mantequilla fresca de productores campesinos de la región, y tiene un solo ingrediente. Hablamos de «muy poca lactosa y caseína» y no de «libre de» porque no hemos medido esas sustancias en el laboratorio, y preferimos no afirmar lo que no podemos demostrar. Si necesitas evitarlas por completo, consulta antes con tu médico." },
    { heading: "Cómo probarlo", text: "Si tienes intolerancia a la lactosa y tu médico no lo desaconseja, empieza con una cucharadita y observa cómo te sienta. Para conocer el producto en más detalle, lee [¿Qué es el ghee?](/guias/que-es-el-ghee)." },
  ],
  sources: [
    { title: "Healthline · Ghee: qué es y cómo se compara con la mantequilla", url: "https://www.healthline.com/nutrition/ghee" },
    { title: "Medical News Today · Ghee frente a mantequilla", url: "https://www.medicalnewstoday.com/articles/321707.php" },
    { title: "Cleveland Clinic · Ghee: lo que hay de cierto", url: "https://health.clevelandclinic.org/better-than-butter-separating-ghee-fact-from-fiction/" },
  ],
};

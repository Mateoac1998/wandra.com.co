import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "mantequilla-clarificada-que-es",
  title: "Mantequilla clarificada: qué es, cómo se hace y en qué se diferencia del ghee",
  description: "La mantequilla clarificada es mantequilla a la que se le quita el agua y parte de los sólidos lácteos. Cómo se prepara, para qué sirve y qué la separa del ghee.",
  published: "2027-02-16",
  category: "Ghee",
  cluster: 'ghee',
  heroImage: { src: media.ghee, alt: 'Ghee de Wandra, mantequilla clarificada de vaca' },
  productSlug: 'ghee',
  keyPoints: ["Es mantequilla a la que se le quitan el agua y los sólidos de la leche.", "El ghee es una variante que se cocina más tiempo y por eso es más tostada y aromática.", "Resiste más calor que la mantequilla y se conserva mejor."],
  related: ["que-es-el-ghee", "ghee-lactosa-y-caseina", "ghee-vs-aceite-de-coco-y-de-oliva"],
  body: [
    { heading: "Respuesta corta", text: "La mantequilla clarificada es mantequilla a la que se le han retirado el agua y parte de los sólidos de la leche, de modo que queda una grasa limpia y dorada. El ghee es una versión de ella: se calienta más tiempo, y los sólidos se tuestan un poco antes de retirarse, lo que le da un sabor más intenso, tostado y avellanado." },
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
};

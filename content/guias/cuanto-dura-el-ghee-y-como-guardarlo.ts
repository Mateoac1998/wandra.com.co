import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "cuanto-dura-el-ghee-y-como-guardarlo",
  title: "¿Cuánto dura el ghee y cómo guardarlo?",
  description: "El ghee dura más que la mantequilla porque no tiene agua ni sólidos lácteos. Cómo guardar el frasco, qué cambios son normales y cuándo desecharlo.",
  published: "2027-01-22",
  category: "Ghee",
  cluster: 'ghee',
  heroImage: { src: media.ghee, alt: 'Frasco de ghee de Wandra' },
  productSlug: 'ghee',
  keyPoints: ["El ghee de Wandra tiene una vida útil de 12 meses y no requiere refrigeración.", "Dura más que la mantequilla porque se le evapora casi toda el agua.", "Usa siempre una cuchara limpia y seca: el agua acorta su duración."],
  related: ["que-es-el-ghee", "ghee-en-la-cocina", "mantequilla-clarificada-que-es"],
  body: [
    { heading: "Respuesta corta", text: "El ghee de Wandra tiene una vida útil de 12 meses y no requiere refrigeración. Se conserva mejor que la mantequilla común porque, al elaborarlo, se evapora casi toda el agua, y es la humedad la que más favorece que un alimento se eche a perder." },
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
};

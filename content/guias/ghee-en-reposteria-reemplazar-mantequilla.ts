import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "ghee-en-reposteria-reemplazar-mantequilla",
  title: "Ghee en repostería: cómo reemplazar la mantequilla",
  description: "El ghee casi no tiene agua, y eso cambia la textura de masas y galletas. Cuándo conviene reemplazar la mantequilla y cuándo no.",
  published: "2027-02-12",
  category: "Ghee",
  cluster: 'ghee',
  heroImage: { src: media.ghee, alt: 'Ghee de Wandra para repostería' },
  productSlug: 'ghee',
  keyPoints: ["La mantequilla contiene bastante agua; el ghee casi no tiene.", "Reemplázala primero en recetas con mantequilla derretida: brownies, galletas, panqués.", "En masas con mantequilla fría, como el hojaldre, el resultado cambia: haz una prueba pequeña."],
  related: ["mantequilla-clarificada-que-es", "ghee-vs-aceite-de-coco-y-de-oliva", "cinco-ideas-con-ghee-para-la-semana"],
  body: [
    { heading: "Respuesta corta", text: "En muchas recetas se puede usar ghee en lugar de mantequilla, pero no es un cambio idéntico: el ghee es sobre todo grasa y casi no tiene agua, mientras que la mantequilla contiene agua y sólidos lácteos que influyen en la textura y en el dorado. Empieza por recetas sencillas y haz una prueba pequeña." },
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
};

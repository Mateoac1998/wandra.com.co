import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "ghee-vs-aceite-de-coco-y-de-oliva",
  title: "Ghee, aceite de coco o aceite de oliva: cuál usar para cocinar",
  description: "Cada grasa tiene su mejor uso. Cómo se comportan con el calor, qué sabor aportan y por qué el punto de humo no lo es todo.",
  published: "2027-02-02",
  category: "Ghee",
  cluster: 'ghee',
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
};

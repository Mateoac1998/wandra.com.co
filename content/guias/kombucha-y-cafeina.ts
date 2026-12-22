import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "kombucha-y-cafeina",
  title: "Kombucha y cafeína: qué debes saber",
  description: "La kombucha de té negro contiene cafeína. Por qué no hay una cifra única, cuánta es razonable para un adulto y quién debe cuidarla.",
  published: "2027-02-23",
  category: "Kombucha",
  cluster: 'kombucha',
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
};

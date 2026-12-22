import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "azucar-en-la-kombucha",
  title: "Azúcar en la kombucha: por qué lleva y cómo leer la etiqueta",
  description: "La kombucha se elabora con azúcar, pero el cultivo consume buena parte. Por qué se añade, de qué depende lo que queda y cómo leer la tabla nutricional.",
  published: "2027-03-02",
  category: "Kombucha",
  cluster: 'kombucha',
  heroImage: { src: media.ritual, alt: 'Dos kombuchas Wandra listas para compartir' },
  productSlug: 'kombucha-flor-de-jamaica',
  keyPoints: ["Se añade azúcar al té porque el cultivo la necesita para fermentar.", "Cuánta queda depende de la receta, del tiempo de fermentación y del sabor.", "La referencia es la tabla nutricional vigente de la etiqueta y su tamaño de porción."],
  related: ["cuanta-kombucha-tomar-al-dia", "que-es-la-kombucha", "kombucha-y-cafeina"],
  body: [
    { heading: "Respuesta corta", text: "Toda kombucha se elabora con azúcar: es el alimento del cultivo de levaduras y bacterias que la fermenta. Durante la fermentación el cultivo transforma una parte del azúcar en ácidos y en una pequeña cantidad de alcohol, y otra parte queda en la bebida. Cuánta queda depende del producto." },
    { heading: "Por qué lleva azúcar", text: "Sin azúcar, el cultivo no tiene de qué alimentarse y no hay fermentación. En Wandra usamos azúcar de caña, y la fermentación dura entre 7 y 14 días. En general, a mayor tiempo de fermentación, más azúcar se consume y más ácida y seca resulta la kombucha." },
    { heading: "De qué depende lo que queda", text: "Del tiempo y la temperatura de fermentación, de la cantidad de azúcar de partida, del cultivo y de los ingredientes que se añaden después. Por eso dos kombuchas no son comparables sin mirar su etiqueta, y por eso no damos una cifra estimada: cambia entre lotes y sabores. Para saber cuánta tiene tu botella, remítete siempre a la tabla nutricional vigente de su etiqueta y al tamaño de porción que declara." },
    { heading: "Cómo leer la etiqueta", text: "Tres cosas que conviene mirar en la tabla nutricional de cualquier kombucha.", subsections: [
      { heading: "Mira el tamaño de la porción", text: "Los azúcares de la tabla se refieren a una porción definida; una botella puede contener más de una." },
      { heading: "Mira los azúcares totales", text: "Es el dato que mejor sirve para comparar entre marcas y sabores." },
      { heading: "Revisa los ingredientes", text: "Busca si la bebida lleva azúcares, jarabes o jugos añadidos después de la fermentación." },
    ] },
    { heading: "Una referencia general", text: "La Organización Mundial de la Salud recomienda que los azúcares libres aporten menos del 10 % de la energía diaria, y señala que bajar de 5 %, unos 25 gramos al día, ofrece beneficios adicionales. Es una referencia para toda la dieta, no una regla específica para la kombucha." },
    { heading: "Quién debe consultar", text: "Si tienes diabetes o necesitas controlar el azúcar, habla con tu médico antes de incluirla de forma regular. Para saber más sobre la bebida, lee [¿Qué es la kombucha?](/guias/que-es-la-kombucha) y [¿Cuánta kombucha se puede tomar al día?](/guias/cuanta-kombucha-tomar-al-dia)." },
    { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
  ],
  sources: [
    { title: "OMS · Directriz sobre la ingesta de azúcares", url: "https://www.who.int/news/item/04-03-2015-who-calls-on-countries-to-reduce-sugars-intake-among-adults-and-children" },
    { title: "BC Centre for Disease Control · Guía de conservación de kombucha y jun", url: "https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.11%20Kombucha%20and%20Jun.pdf" },
    { title: "Clínica Mayo · Kombucha: ¿tiene beneficios para la salud?", url: "https://www.mayoclinic.org/health/kombucha-tea/an01658" },
  ],
};

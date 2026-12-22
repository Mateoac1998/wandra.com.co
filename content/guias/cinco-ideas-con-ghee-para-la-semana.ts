import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "cinco-ideas-con-ghee-para-la-semana",
  title: "Cinco ideas con ghee para la semana (más allá de los huevos)",
  description: "Arepas, palomitas, papas, frijoles y pasta: cinco usos sencillos del ghee en la cocina diaria, con cantidades y pasos simples.",
  published: "2027-02-05",
  category: "Ghee",
  cluster: 'ghee',
  heroImage: { src: media.ghee, alt: 'Frasco de ghee de Wandra para cocinar' },
  productSlug: 'ghee',
  keyPoints: ["Cinco usos cotidianos: arepa, palomitas, papas, frijoles y pasta.", "Una cucharadita o dos suele bastar: es una grasa muy concentrada.", "Para arroz, verduras y huevos, mira «Ghee en la cocina»."],
  related: ["ghee-en-la-cocina", "ghee-vs-aceite-de-coco-y-de-oliva", "cuanto-dura-el-ghee-y-como-guardarlo"],
  body: [
    { heading: "Antes de empezar", text: "El ghee es una grasa concentrada, así que rinde: con una cucharadita o dos se logra mucho sabor. Para arroz, verduras asadas y huevos ya tienes ideas en [Ghee en la cocina](/guias/ghee-en-la-cocina); aquí van otras cinco." },
    { heading: "Cinco ideas sencillas", text: "Todas se preparan en pocos minutos.", subsections: [
      { heading: "1. Arepa o pan tostado", text: "Unta una capa fina de ghee sobre la arepa recién salida o sobre pan tostado, con una pizca de sal. También sirve para dorar la arepa en la sartén en lugar de mantequilla." },
      { heading: "2. Palomitas de maíz", text: "Derrite una cucharadita de ghee y úsala para reventar el maíz en una olla tapada, o báñalas con él al final. Añade sal al gusto." },
      { heading: "3. Papas o yuca doradas", text: "Cuece las papas o la yuca, escúrrelas bien y dóralas en una sartén con una cucharada de ghee hasta que tomen color por los bordes." },
      { heading: "4. Sofrito para frijoles o lentejas", text: "Sofríe cebolla, ajo y tomate en ghee antes de añadirlos a la olla. Ese primer paso les da un sabor más redondo al plato." },
      { heading: "5. Pasta con ghee y ajo", text: "Dora un diente de ajo laminado en ghee a fuego medio, mézclalo con la pasta caliente y termina con pimienta y queso rallado." },
    ] },
    { heading: "Algunas precauciones", text: "Calienta a fuego medio y no lo lleves a humo constante. Usa siempre una cuchara limpia y seca para sacarlo del frasco y guárdalo bien cerrado, como explicamos en [¿Cuánto dura el ghee y cómo guardarlo?](/guias/cuanto-dura-el-ghee-y-como-guardarlo). Como toda grasa, úsalo con moderación. Conoce el [ghee de Wandra](/productos/ghee) en el catálogo." },
  ],
  sources: [
    { title: "Cleveland Clinic · Ghee: lo que hay de cierto", url: "https://health.clevelandclinic.org/better-than-butter-separating-ghee-fact-from-fiction/" },
    { title: "Medical News Today · Ghee frente a mantequilla", url: "https://www.medicalnewstoday.com/articles/321707.php" },
  ],
};

import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "que-es-el-ghee",
  title: "¿Qué es el ghee o mantequilla clarificada?",
  description: "El ghee es mantequilla clarificada, sin agua ni sólidos de la leche. Cómo se hace, en qué se diferencia de la mantequilla, cómo usarlo y conservarlo.",
  published: "2026-12-22",
  category: "Ghee",
  cluster: 'ghee',
  heroImage: { src: media.ghee, alt: 'Frasco de ghee de Wandra' },
  productSlug: 'ghee',
  keyPoints: ["Es mantequilla a la que se le quitaron el agua y los sólidos de la leche.", "Tolera mucho mejor el calor que la mantequilla y, bien cerrado, no necesita nevera.", "Sigue siendo un producto lácteo y una grasa saturada: se usa con moderación."],
  related: ["ghee-mantequilla-o-margarina", "ghee-en-la-cocina"],
  body: [
    { heading: "Ghee: mantequilla clarificada", text: "El ghee es mantequilla a la que se le han quitado el agua y parte de los sólidos de la leche (proteínas y azúcares), de modo que queda sobre todo grasa. Se logra calentando la mantequilla despacio hasta que el agua se evapora y los sólidos se separan. La mantequilla común tiene alrededor de un 16 o 17 % de agua y un 1 o 2 % de sólidos lácteos; el ghee, entre 99 y 100 % de grasa.", subsections: [
        { heading: "Ghee y mantequilla clarificada", text: "En Colombia se usan como sinónimos y en la práctica lo son. En sentido estricto, el ghee se cocina un poco más: los sólidos se doran ligeramente antes de retirarlos y eso le da su aroma a nuez y su sabor más profundo, de origen en la cocina del sur de Asia." },
      ] },
    { heading: "Cómo hacemos el ghee en Wandra", text: "Partimos de mantequilla fresca de vaca de productores campesinos del Quindío. La calentamos a fuego lento durante horas en una marmita, hasta que el agua se evapora y los sólidos de la leche se separan. Lo que queda es grasa limpia, que envasamos en frascos de vidrio. El único ingrediente es mantequilla de vaca. Puedes ver el [ghee de Wandra](/productos/ghee) en el catálogo." },
    { heading: "En qué se diferencia de la mantequilla", text: "Tres diferencias prácticas. La primera es el punto de humo: la mantequilla empieza a humear hacia los 150 a 175 °C, mientras que el ghee tolera temperaturas más altas, porque se le ha retirado el agua y parte de los sólidos que se queman. La segunda es la conservación: casi sin agua, un frasco de ghee sellado no necesita nevera. La tercera es el sabor: más intenso y tostado que el de la mantequilla." },
    { heading: "Cómo usarlo", text: "Sirve para saltear verduras, preparar arroces, dorar carnes y huevos, asar vegetales o untar sobre pan, arepa o tostadas. Como no se quema con facilidad, es útil en preparaciones a fuego alto. En repostería funciona bien donde se busque un sabor tostado, aunque no sustituye a la mantequilla en todas las recetas porque no aporta agua." },
    { heading: "Lactosa y caseína", text: "Al elaborarlo se evapora el agua y se retira parte de los sólidos de la leche, que es donde se concentran la lactosa y la caseína. No hemos medido cuánta queda en nuestro ghee, y sigue siendo un producto lácteo. La intolerancia a la lactosa y la alergia a la proteína de la leche son cosas distintas: si tienes alergia, consulta con tu médico antes de consumirlo." },
    { heading: "¿Es saludable?", text: "Es una grasa casi pura y, como la mantequilla, es rica en grasas saturadas. La Organización Mundial de la Salud recomienda que las grasas saturadas aporten menos del 10 % de la energía diaria. Úsalo en cantidades moderadas, dentro de una alimentación variada. No hay estudios sólidos que demuestren que el ghee sea más saludable que otras grasas; se elige por su sabor y por cómo se comporta al cocinar." },
    { heading: "Cómo conservarlo", text: "Mantén el frasco bien cerrado, lejos de la luz y del calor directo. Usa siempre una cuchara limpia y seca, porque el agua favorece el deterioro. Una vez abierto, consúmelo en el menor tiempo posible. El ghee de Wandra tiene una vida útil de 12 meses y no requiere refrigeración." },
  ],
  sources: [
    { title: "Universidad McGill · Ghee y mantequilla clarificada", url: "https://www.mcgill.ca/oss/node/7348" },
    { title: "MasterClass · Ghee frente a mantequilla clarificada", url: "https://www.masterclass.com/articles/ghee-vs-clarified-butter-similarities-and-differences-between-ghee-and-butter" },
    { title: "Cleveland Clinic · Ghee: lo que hay de cierto", url: "https://health.clevelandclinic.org/better-than-butter-separating-ghee-fact-from-fiction/" },
    { title: "OMS · Dieta sana", url: "https://www.who.int/es/news-room/fact-sheets/detail/healthy-diet" },
  ],
};

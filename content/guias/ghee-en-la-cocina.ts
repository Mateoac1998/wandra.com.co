import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "ghee-en-la-cocina",
  title: "Ghee en la cocina: usos y recetas sencillas",
  description: "Cómo cocinar con ghee: para qué sirve, ideas para el día a día, recetas muy simples y cómo guardarlo.",
  published: "2024-12-18",
  updated: "2026-12-21",
  category: "Ghee",
  cluster: 'ghee',
  heroImage: { src: media.ghee, alt: 'Frasco de ghee de Wandra' },
  productSlug: 'ghee',
  keyPoints: ["Sirve para saltear, dorar, asar y untar.", "Aporta un sabor tostado, parecido al de la nuez.", "Se guarda bien cerrado, lejos de la luz y del calor."],
  related: ["que-es-el-ghee", "ghee-mantequilla-o-margarina"],
  body: [
    { heading: "Por qué se cocina con ghee", text: "El ghee es mantequilla clarificada: casi sin agua y con parte de los sólidos de la leche retirados. Resiste el calor mucho mejor que la mantequilla, aporta un sabor tostado, parecido al de la nuez, y se conserva sin nevera. Si quieres saber cómo se hace y en qué se diferencia de la mantequilla, lo explicamos en nuestra guía [«¿Qué es el ghee?»](/guias/que-es-el-ghee)." },
    { heading: "Usos del día a día", text: "Para saltear cebolla, ajo y verduras como base de un sofrito. Para dorar carnes, pollo, pescado o huevos. Para asar vegetales en el horno. Para el arroz, que queda suelto y aromático. Para untar sobre arepa, pan o tostadas calientes, y para las palomitas de maíz. Empieza con poca cantidad: es grasa casi pura y rinde." },
    { heading: "Tres preparaciones muy simples", text: "Todas se hacen con ingredientes que probablemente ya tienes en casa.", subsections: [
        { heading: "Arroz con ghee y ajo", text: "Sofríe un diente de ajo picado en una cucharada de ghee, agrega el arroz y revuélvelo un par de minutos hasta que se cubra de grasa. Añade el agua caliente y cocina como de costumbre." },
        { heading: "Verduras asadas", text: "Corta las verduras en trozos parejos, mézclalas con ghee derretido y sal, y hornéalas hasta que se doren por los bordes. Funciona bien con zanahoria, papa, calabacín y cebolla." },
        { heading: "Huevos al ghee", text: "Calienta una cucharadita de ghee en una sartén a fuego medio, casca el huevo y cocínalo al gusto. El ghee evita que se pegue y le da un sabor más profundo." },
      ] },
    { heading: "Consejos para cocinar con ghee", text: "Calienta a fuego medio o alto sin miedo a que se queme rápido, pero no lo lleves a humo constante. Usa siempre una cuchara limpia y seca para sacarlo del frasco: el agua acorta su duración. Si una receta pide mantequilla, puedes sustituirla por una cantidad algo menor de ghee, que es más concentrado, aunque en repostería el resultado cambia porque no aporta agua." },
    { heading: "Cómo guardarlo", text: "Mantén el frasco bien cerrado, lejos de la luz y del calor directo. No necesita nevera. Una vez abierto, consúmelo en el menor tiempo posible. Revisa siempre la etiqueta para conocer ingredientes, alérgenos y porción sugerida: el ghee es un producto lácteo y puede contener trazas de proteína de la leche." },
  ],
  sources: [
    { title: "Universidad McGill · Ghee y mantequilla clarificada", url: "https://www.mcgill.ca/oss/node/7348" },
    { title: "Cleveland Clinic · Ghee: lo que hay de cierto", url: "https://health.clevelandclinic.org/better-than-butter-separating-ghee-fact-from-fiction/" },
  ],
};

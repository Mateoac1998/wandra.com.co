import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "ghee-mantequilla-o-margarina",
  title: "Ghee, mantequilla o margarina: ¿cuál elegir?",
  description: "Qué diferencia al ghee, la mantequilla y la margarina, cómo se comportan al cocinar y qué decir sobre salud. Una comparación honesta.",
  published: "2026-12-22",
  category: "Ghee",
  cluster: 'ghee',
  heroImage: { src: media.ghee, alt: 'Frasco de ghee de Wandra' },
  productSlug: 'ghee',
  keyPoints: ["Ghee y mantequilla son la misma grasa láctea; al ghee se le evapora casi toda el agua.", "El ghee resiste mejor las temperaturas altas al cocinar.", "En salud no hay un ganador claro: ambas son ricas en grasas saturadas."],
  related: ["que-es-el-ghee", "ghee-en-la-cocina"],
  body: [
    { heading: "Qué es cada una", text: "La mantequilla es la grasa de la leche con algo de agua y sólidos lácteos. El ghee es esa misma mantequilla a la que se le evapora el agua y se le retira parte de los sólidos, así que es sobre todo grasa. La margarina, en cambio, se elabora a partir de aceites o grasas vegetales mezclados con agua y otros ingredientes; su fórmula cambia mucho entre marcas, por eso conviene leer la etiqueta." },
    { heading: "Cómo se comportan al cocinar", text: "El ghee resiste temperaturas altas (hasta unos 230 a 250 °C) sin quemarse, por lo que es la mejor opción de las tres para saltear y dorar. La mantequilla se quema antes porque sus sólidos lácteos se oscurecen hacia los 150 a 175 °C; es más adecuada para untar, hornear y cocinar a fuego medio. La margarina varía según su fórmula: unas sirven para hornear y otras no están pensadas para cocinar a fuego alto." },
    { heading: "Qué decir sobre la salud", text: "Aquí no hay un ganador claro. El ghee y la mantequilla son ricas en grasas saturadas, y la OMS recomienda que estas aporten menos del 10 % de la energía diaria. Hay evidencia de que reemplazar grasas saturadas por grasas poliinsaturadas reduce el riesgo cardiovascular, y muchas margarinas son más ricas en grasas insaturadas, pero también hay productos con grasas trans, que la OMS recomienda limitar a menos del 1 %. En la etiqueta de una margarina conviene fijarse en eso.", subsections: [
        { heading: "Lo que sí podemos afirmar", text: "El ghee casi no contiene lactosa ni agua, y no necesita nevera. No lo presentamos como alimento medicinal ni afirmamos que sea más saludable que otras grasas. Lo que importa es la cantidad total y el conjunto de lo que comes." },
      ] },
    { heading: "Cuándo elegir cada una", text: "Ghee: para saltear, dorar y cocinar a fuego alto, o si buscas un sabor tostado y una grasa que se conserva sin refrigeración. Mantequilla: para untar y para recetas de repostería que dependen de su agua y su sabor lácteo. Margarina: cuando una receta o una dieta pide una grasa vegetal; revisa siempre la lista de ingredientes y el contenido de grasas trans." },
    { heading: "Una regla sencilla", text: "Usa la grasa que mejor se ajuste a lo que vas a cocinar y a tu forma de comer, en cantidades moderadas. Si tienes colesterol alto, enfermedad cardiovascular o una dieta indicada por un profesional, pregúntale a quien te atiende qué grasas son adecuadas para ti." },
  ],
  sources: [
    { title: "OMS · Dieta sana", url: "https://www.who.int/es/news-room/fact-sheets/detail/healthy-diet" },
    { title: "Universidad McGill · Ghee y mantequilla clarificada", url: "https://www.mcgill.ca/oss/node/7348" },
    { title: "Cleveland Clinic · Ghee: lo que hay de cierto", url: "https://health.clevelandclinic.org/better-than-butter-separating-ghee-fact-from-fiction/" },
    { title: "MasterClass · Ghee frente a mantequilla clarificada", url: "https://www.masterclass.com/articles/ghee-vs-clarified-butter-similarities-and-differences-between-ghee-and-butter" },
  ],
};

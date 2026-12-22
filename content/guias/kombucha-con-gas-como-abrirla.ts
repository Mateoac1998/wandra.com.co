import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "kombucha-con-gas-como-abrirla",
  title: "Kombucha con gas: por qué burbujea y cómo abrirla sin sorpresas",
  description: "El gas de la kombucha viene de la fermentación. Por qué una botella viva burbujea más con el calor y cómo abrirla en frío, despacio y sin derramarla.",
  published: "2027-01-08",
  category: "Kombucha",
  cluster: 'kombucha',
  heroImage: { src: media.pack280, alt: 'Seis botellas de kombucha Wandra de 280 ml' },
  productSlug: 'six-pack-kombucha-280-ml',
  keyPoints: ["El gas viene de la fermentación: una kombucha sin pasteurizar sigue viva en la botella.", "El frío frena la fermentación y el calor la acelera: guárdala siempre en la nevera.", "Ábrela fría, despacio y sin sacudirla, con un vaso a mano."],
  related: ["kombucha-artesanal-producto-vivo-conservacion", "que-es-la-kombucha", "kombucha-para-restaurantes-y-tiendas"],
  body: [
    { heading: "Respuesta corta", text: "Las burbujas de la kombucha son parte del proceso: durante la fermentación, las levaduras y las bacterias del cultivo producen dióxido de carbono, y en una botella cerrada ese gas queda disuelto en la bebida. Por eso, al destaparla, se oye el «pssst» y aparece espuma. Es normal, pero conviene abrirla con cuidado." },
    { heading: "Por qué a veces burbujea más", text: "Nuestra kombucha no se pasteuriza, así que el cultivo sigue activo después de embotellar. Mientras la botella permanece fría, entre 0 y 6 °C, la fermentación avanza muy despacio. Si se deja horas a temperatura ambiente, se acelera y se produce más gas, y por eso puede salir más espuma al abrirla. Lo explicamos con más detalle en [Kombucha artesanal: producto vivo y cómo conservarla](/guias/kombucha-artesanal-producto-vivo-conservacion)." },
    { heading: "Cómo abrirla sin derramarla", text: "Tres hábitos sencillos hacen la diferencia.", subsections: [
      { heading: "Ábrela fría", text: "Sácala de la nevera justo antes de servirla. Una botella fría tiene menos gas listo para escapar." },
      { heading: "Despacio y sin sacudirla", text: "Afloja la tapa poco a poco, dejando que el gas salga antes de abrirla del todo. Evita moverla o agitarla." },
      { heading: "Con un vaso cerca", text: "Mantén la botella inclinada hacia un vaso y alejada de tu cara. Si sube espuma, haz una pausa y sigue sirviendo cuando baje." },
    ] },
    { heading: "Si algo te parece raro", text: "Si una botella llega muy inflada, con la tapa abombada, o si el olor o el aspecto no te parecen normales, no la consumas y escríbenos con la foto y el lote. Es un producto vivo y preferimos que preguntes. Para entender qué es la bebida desde cero, lee [¿Qué es la kombucha?](/guias/que-es-la-kombucha)." },
    { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
  ],
  sources: [
    { title: "BC Centre for Disease Control · Guía de conservación de kombucha y jun", url: "https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.11%20Kombucha%20and%20Jun.pdf" },
    { title: "Universidad Estatal de Michigan · Aspectos de seguridad alimentaria de la kombucha", url: "https://www.canr.msu.edu/news/food-safety-aspects-of-kombucha" },
  ],
};

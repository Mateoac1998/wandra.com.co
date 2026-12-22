import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "kombucha-para-restaurantes-y-tiendas",
  title: "Kombucha para restaurantes, cafés y tiendas: cómo ofrecerla bien",
  description: "Una kombucha viva exige cadena de frío y buena presentación. Guía práctica para cafés, restaurantes y tiendas que quieren venderla.",
  published: "2027-03-16",
  category: "Kombucha",
  cluster: 'kombucha',
  heroImage: { src: media.delivery, alt: 'Caja de kombucha Wandra de 500 ml' },
  productSlug: 'six-pack-kombucha-500-ml',
  keyPoints: ["Es un producto vivo y sin pasteurizar: debe estar entre 0 y 6 °C desde que llega.", "Se ofrece en botellas de vidrio de 280 ml y 500 ml, y para negocios también de 1.000 ml.", "Wandra atiende a cafés, restaurantes y tiendas desde su página de mayoristas."],
  related: ["kombucha-artesanal-producto-vivo-conservacion", "que-es-la-kombucha", "la-kombucha-tiene-alcohol"],
  body: [
    { heading: "Por qué ofrecerla", text: "La kombucha es una bebida que muchos clientes ya conocen o quieren probar, y encaja bien en cartas de cafés, restaurantes de comida fresca, tiendas de productos locales y gimnasios. Una kombucha artesanal del Quindío, además, cuenta una historia local que se puede contar en la mesa." },
    { heading: "La cadena de frío es lo primero", text: "Nuestra kombucha no está pasteurizada, así que sigue viva. Debe permanecer entre 0 y 6 °C desde que llega a tu establecimiento: no la dejes durante horas a temperatura ambiente, porque la fermentación continúa y cambia el sabor y la presión de la botella. Dedica un espacio de la nevera a ella, rota las botellas por fecha de salida y respeta el plazo de la etiqueta. Más detalles en [Kombucha artesanal: producto vivo y cómo conservarla](/guias/kombucha-artesanal-producto-vivo-conservacion)." },
    { heading: "Cómo presentarla en la carta", text: "Describe solo el sabor y el proceso, sin promesas de salud: «kombucha artesanal de té negro, ácida y fresca». Indica los sabores disponibles y el tamaño de la botella. Informa al cliente, en la carta o al servirla, que es un producto vivo y sin pasteurizar que se conserva entre 0 y 6 °C; que contiene cafeína y alcohol residual de la fermentación; que es solo para mayores de edad y que no se recomienda en embarazo ni lactancia. Capacita a tu equipo para responder estas preguntas; puede apoyarse en [¿La kombucha tiene alcohol?](/guias/la-kombucha-tiene-alcohol)." },
    { heading: "Cómo servirla", text: "Muy fría y abierta con cuidado, porque tiene gas. Sírvela en copa o vaso de vidrio, con hielo si el cliente lo prefiere, y acompáñala con una rodaja de fruta o jengibre según el sabor. Si no se termina una botella, guárdala de inmediato en la nevera y consúmela pronto." },
    { heading: "Cómo pedirla", text: "Si tienes un café, restaurante, tienda o distribuidora, escríbenos desde la página de [mayoristas](/mayoristas): te contamos cómo hacer tu pedido. Para negocios manejamos botellas de 280 ml y 500 ml y también de 1.000 ml, un formato que se atiende solo por esta vía. Para conocer la bebida antes de ofrecerla, lee [¿Qué es la kombucha?](/guias/que-es-la-kombucha)." },
    { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
  ],
  sources: [
    { title: "BC Centre for Disease Control · Guía de conservación de kombucha y jun", url: "https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.11%20Kombucha%20and%20Jun.pdf" },
    { title: "Clínica Mayo · Kombucha: ¿tiene beneficios para la salud?", url: "https://www.mayoclinic.org/health/kombucha-tea/an01658" },
  ],
};

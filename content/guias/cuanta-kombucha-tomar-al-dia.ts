import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: "cuanta-kombucha-tomar-al-dia",
  title: "¿Cuánta kombucha se puede tomar al día?",
  description: "No existe una dosis oficial de kombucha. Qué referencias se citan, qué puede pasar si se exagera y cómo empezar con prudencia.",
  published: "2027-01-19",
  category: "Kombucha",
  cluster: 'kombucha',
  heroImage: { src: media.pack280, alt: 'Six pack de kombucha de Wandra en botellas de 280 ml' },
  productSlug: 'six-pack-kombucha-280-ml',
  keyPoints: ["No hay una dosis oficial; la referencia más citada es de unos 120 ml al día.", "Una botella de 280 ml es más del doble de esa referencia: puede compartirse.", "Es para mayores de edad y no se recomienda en embarazo ni lactancia."],
  related: ["para-que-sirve-la-kombucha", "kombucha-y-cafeina", "azucar-en-la-kombucha"],
  body: [
    { heading: "Respuesta corta", text: "No existe una dosis oficial de kombucha. La referencia que más se cita viene de los Centros para el Control de Enfermedades de Estados Unidos (CDC): unas 4 onzas al día, alrededor de 120 ml, probablemente no causan efectos adversos en personas sanas. Es una observación de seguridad, no una recomendación de consumo." },
    { heading: "Por qué conviene ir despacio", text: "La kombucha es ácida, contiene cafeína, algo de azúcar y alcohol residual, y es un producto vivo. Según la Cleveland Clinic, tomar demasiada puede asociarse con dolor de cabeza, náuseas y molestias digestivas. La tolerancia varía mucho de una persona a otra, así que más que una cifra, importa cómo te sienta." },
    { heading: "Cómo empezar", text: "Si es la primera vez, sirve un vaso pequeño, bien frío, y observa cómo te cae. Una botella de 280 ml equivale a más del doble de la referencia de los CDC, así que puedes compartirla o tomarla en dos momentos manteniéndola en la nevera. No la dejes fuera durante horas: la fermentación continúa y el sabor cambia, como explicamos en [Kombucha artesanal: producto vivo y cómo conservarla](/guias/kombucha-artesanal-producto-vivo-conservacion)." },
    { heading: "Qué más tener en cuenta", text: "Cuenta la cafeína que consumes en el día, sobre todo si bebes café o té; y recuerda que la kombucha contiene alcohol por la fermentación, como detallamos en [¿La kombucha tiene alcohol?](/guias/la-kombucha-tiene-alcohol)." },
    { heading: "Cuándo consultar", text: "Si tienes una enfermedad crónica, un sistema inmune debilitado, necesitas controlar el azúcar o tomas medicamentos, consulta con tu médico antes de incluirla de forma regular. Y si después de tomarla sientes un malestar persistente, suspéndela y consulta." },
    { heading: "Advertencias", text: "Es una bebida fermentada sin pasteurizar: debe conservarse entre 0 y 6 °C desde que la recibes. Contiene cafeína, por su base de té negro, y alcohol residual propio de la fermentación. Es solo para mayores de edad. No se recomienda su consumo durante el embarazo ni la lactancia." },
  ],
  sources: [
    { title: "Cleveland Clinic · Beneficios de la kombucha y cuánto tomar", url: "https://health.clevelandclinic.org/what-are-kombuchas-health-benefits-and-how-much-can-you-safely-drink" },
    { title: "Clínica Mayo · Kombucha: ¿tiene beneficios para la salud?", url: "https://www.mayoclinic.org/health/kombucha-tea/an01658" },
    { title: "BC Centre for Disease Control · Guía de conservación de kombucha y jun", url: "https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.11%20Kombucha%20and%20Jun.pdf" },
  ],
};

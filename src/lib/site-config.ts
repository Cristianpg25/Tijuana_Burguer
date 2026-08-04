// Contenido editable del sitio.
// Ciudad y dirección exacta: inferidas de las fotos del local (terraza con
// vistas al mar, palmeras) y de la cuenta de Instagram "tijuanaburgerterreros"
// -> parece ser San Juan de los Terreros. PENDIENTE de que confirmes la
// dirección exacta y el horario completo (solo tenemos confirmado "martes
// cerrado").

export const siteConfig = {
  name: "Tijuana Burger",
  shortName: "TIJUANA",
  tagline: "Hamburguesas con actitud fronteriza",
  description:
    "Cocina callejera con alma mexicana frente al mar. Un único local, sabor 100% casero.",
  phoneDelivery: "621 28 72 66",
  phoneDeliveryHref: "tel:+34621287266",
  phoneReservas: "621 28 72 66",
  phoneReservasHref: "tel:+34621287266",
  address: {
    line1: "", // PENDIENTE — dirección exacta
    city: "San Juan de los Terreros", // inferido, a confirmar
  },
  mapsUrl: "https://maps.app.goo.gl/XaLaY95qhue4CJDWA",
  closedDay: "Martes",
  hours: [
    { day: "Lunes", time: "Consultar horario" },
    { day: "Martes", time: "Cerrado" },
    { day: "Miércoles – Domingo", time: "Consultar horario" },
  ],
  social: {
    instagram: "https://www.instagram.com/tijuanaburgerterreros/",
    facebook:
      "https://www.facebook.com/profile.php?id=61559349645168",
  },
  nav: [
    { label: "Inicio", href: "#inicio" },
    { label: "Carta", href: "#carta" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Nuestro Local", href: "#local" },
    { label: "Contacto", href: "#contacto" },
  ],
} as const;

export const stats = [
  { value: "100%", label: "Carne de vaca de pasto nacional" },
  { value: "+30", label: "Platos hechos al momento" },
  { value: "1", label: "Local, mismo nivel siempre" },
];

export const testimonials = [
  {
    name: "Marta G.",
    rating: 5,
    text: "La Tijuana Burger es un vicio: la cochinita pibil le da un puntazo que no había probado en ninguna otra hamburguesa.",
  },
  {
    name: "Carlos R.",
    rating: 5,
    text: "Los nachos Tijuana para compartir y luego un dogger... no se puede pedir mejor plan frente al mar.",
  },
  {
    name: "Ainhoa L.",
    rating: 4,
    text: "Local pequeño pero con muchísimo carácter. Repetiré seguro por la Diabla Smash.",
  },
];

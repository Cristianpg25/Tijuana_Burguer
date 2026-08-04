// Contenido editable del sitio. Todo lo marcado como PLACEHOLDER debe
// sustituirse por el dato real (no se pudo leer la ficha de Google Maps
// ni streetfoodburger.com de forma automática: ambos bloquean bots).

export const siteConfig = {
  name: "Tijuana Burger",
  shortName: "TIJUANA",
  tagline: "Hamburguesas con actitud fronteriza",
  description:
    "Smash burgers artesanales con alma mexicana. Un único local, sabor 100% callejero.",
  phone: "+34 600 000 000", // PLACEHOLDER
  phoneDisplay: "600 000 000", // PLACEHOLDER
  whatsapp: "https://wa.me/34600000000", // PLACEHOLDER
  email: "hola@tijuanaburger.com", // PLACEHOLDER
  address: {
    line1: "Calle Principal, 24", // PLACEHOLDER
    line2: "Centro", // PLACEHOLDER
    city: "Tu Ciudad", // PLACEHOLDER
  },
  mapsUrl: "https://maps.app.goo.gl/XaLaY95qhue4CJDWA",
  hours: [
    { day: "Lunes – Jueves", time: "13:00–16:00 · 20:00–23:30" },
    { day: "Viernes – Sábado", time: "13:00–16:30 · 20:00–00:30" },
    { day: "Domingo", time: "13:00–16:30" },
  ],
  social: {
    instagram: "https://instagram.com/tijuanaburger", // PLACEHOLDER
    tiktok: "https://tiktok.com/@tijuanaburger", // PLACEHOLDER
  },
  delivery: [
    { name: "Uber Eats", url: "#" },
    { name: "Glovo", url: "#" },
    { name: "Just Eat", url: "#" },
  ],
  nav: [
    { label: "Inicio", href: "#inicio" },
    { label: "Carta", href: "#carta" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Nuestro Local", href: "#local" },
    { label: "Contacto", href: "#contacto" },
  ],
} as const;

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  tag?: string;
  spicy?: boolean;
};

export type MenuCategory = {
  id: string;
  title: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "smash",
    title: "Smash Burgers",
    items: [
      {
        id: "fronteriza",
        name: "La Fronteriza",
        description:
          "Doble smash, cheddar fundido, chile toreado, cebolla encurtida y salsa chipotle.",
        price: "9,90 €",
        tag: "Más pedida",
        spicy: true,
      },
      {
        id: "callejera",
        name: "La Callejera",
        description:
          "Smash simple, queso americano, pico de gallo, guacamole y jalapeños.",
        price: "8,50 €",
      },
      {
        id: "clasica-tj",
        name: "La Clásica TJ",
        description:
          "Smash, queso americano, salsa especial de la casa y pepinillos.",
        price: "8,90 €",
      },
      {
        id: "verde",
        name: "La Verde",
        description:
          "Portobello a la parrilla, guacamole, pico de gallo y queso. Opción vegetariana.",
        price: "9,50 €",
      },
    ],
  },
  {
    id: "picantes",
    title: "Especiales Picantes",
    items: [
      {
        id: "picante",
        name: "La Picante",
        description:
          "Doble smash, pepper jack, bacon crujiente, salsa habanero y cebolla frita.",
        price: "10,90 €",
        tag: "Nivel alto",
        spicy: true,
      },
      {
        id: "diabla",
        name: "La Diabla",
        description:
          "Triple smash, queso oaxaca, chiles serranos y salsa macha casera.",
        price: "12,50 €",
        spicy: true,
      },
    ],
  },
  {
    id: "acompanamientos",
    title: "Acompañamientos",
    items: [
      {
        id: "papas-mexicana",
        name: "Papas a la Mexicana",
        description: "Con salsa de queso, chile y cilantro.",
        price: "4,50 €",
      },
      {
        id: "aros",
        name: "Aros de Cebolla",
        description: "Rebozados, con alioli de chipotle.",
        price: "4,90 €",
      },
      {
        id: "elote",
        name: "Elote Callejero",
        description: "Mayonesa, queso cotija, chile piquín y lima.",
        price: "4,20 €",
      },
    ],
  },
  {
    id: "dulce",
    title: "Bebidas & Postres",
    items: [
      {
        id: "horchata",
        name: "Horchata Casera",
        description: "Receta tradicional, servida bien fría.",
        price: "3,20 €",
      },
      {
        id: "jamaica",
        name: "Agua de Jamaica",
        description: "Refrescante infusión de flor de jamaica.",
        price: "3,00 €",
      },
      {
        id: "churros",
        name: "Churros con Chocolate",
        description: "Crujientes por fuera, con chocolate caliente para mojar.",
        price: "5,50 €",
      },
    ],
  },
];

export const testimonials = [
  {
    name: "Marta G.",
    rating: 5,
    text: "La mejor smash burger que he probado por aquí. El punto picante de La Fronteriza es una pasada.",
  },
  {
    name: "Carlos R.",
    rating: 5,
    text: "Se nota que el pan y las salsas son caseras. El elote callejero, brutal.",
  },
  {
    name: "Ainhoa L.",
    rating: 4,
    text: "Local pequeño pero con muchísimo carácter. Repetiré seguro por La Diabla.",
  },
];

export const stats = [
  { value: "100%", label: "Carne fresca, nunca congelada" },
  { value: "+15", label: "Salsas caseras en carta" },
  { value: "1", label: "Local, mismo nivel siempre" },
];

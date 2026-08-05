export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  unit?: string;
  price?: string;
  priceHalf?: string;
  priceFull?: string;
  group?: string;
  featured?: boolean;
  tag?: string;
  sticker?: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  note?: string;
  sticker?: string;
  items: MenuItem[];
};

export const stickers = {
  onionRing: "/brand/sticker-1.png",
  loaded: "/brand/sticker-2.png",
  fries: "/brand/sticker-3.png",
  diabla: "/brand/sticker-4.png",
  weeklyBurger: "/brand/sticker-5.png",
  baconCheeseburger: "/brand/sticker-6.png",
  eggsBurger: "/brand/sticker-7.png",
  nachos: "/brand/sticker-8.png",
  burrito: "/brand/sticker-9.png",
};

export const menu: MenuCategory[] = [
  {
    id: "ensaladas",
    title: "Ensaladas",
    items: [
      {
        id: "tijuana-bowl",
        name: "Tijuana Bowl",
        description:
          "Arroz, maíz, frijoles negros, tomate cherry, cebolla morada encurtida, pollo pibil, queso y aguacate.",
        price: "14,00 €",
      },
      {
        id: "ensalada-cesar",
        name: "Ensalada César",
        description:
          "Mézclum, pollo crujiente, parmesano, nueces, tomate cherry, picatostes y salsa césar.",
        price: "14,00 €",
      },
      {
        id: "ensalada-feta",
        name: "Ensalada Feta",
        description:
          "Mézclum, queso feta, tomate cherry, aguacate, mango, frutos secos y salsa de miel y mostaza.",
        price: "13,00 €",
      },
    ],
  },
  {
    id: "entrantes",
    title: "Entrantes",
    items: [
      {
        id: "finger-queso",
        name: "Finger de Queso con Salsa BBQ",
        unit: "6 Ud.",
        price: "7,00 €",
      },
      {
        id: "alitas-sweet-chili",
        name: "Alitas Sweet-Chili",
        unit: "8 Ud.",
        price: "9,00 €",
      },
      {
        id: "guacamole",
        name: "Guacamole Fresco",
        description: "Acompañado de totopos de maíz.",
        price: "8,00 €",
      },
      {
        id: "finger-pollo",
        name: "Finger de Pollo con Salsas Miel-Mostaza y BBQ",
        unit: "8 Ud.",
        price: "9,00 €",
      },
      {
        id: "aros-cebolla",
        name: "Aros de Cebolla con Mayo Cilantro y Salsa BBQ",
        unit: "10 Ud.",
        price: "7,00 €",
      },
      {
        id: "tequenos",
        name: "Tequeños de Queso con Salsa Cheddar",
        unit: "6 Ud.",
        price: "8,00 €",
      },
      {
        id: "jalapenos-rellenos",
        name: "Jalapeños Rellenos de Queso Cheddar",
        unit: "6 Ud.",
        price: "7,00 €",
      },
      {
        id: "combo-entrantes",
        name: "Combo",
        description:
          "4 Ud. alitas de pollo, 6 Ud. aros de cebolla, 4 Ud. finger de queso, 4 Ud. finger de pollo, 4 Ud. jalapeños, acompañados de salsa BBQ, salsa Tijuana y mayo cilantro.",
        price: "18,00 €",
        tag: "Para compartir",
      },
      {
        id: "bombas-tijuana",
        name: "Bombas Tijuana",
        description:
          "Croquetas de cerdo deshilachado en salsa BBQ con guacamole, mayo-chipotle y cebolla morada encurtida.",
        price: "13,00 €",
      },
    ],
  },
  {
    id: "quesadillas",
    title: "Quesadillas",
    items: [
      { id: "quesadilla-cochinita", name: "Cochinita Pibil", price: "10,00 €" },
      { id: "quesadilla-pollo", name: "Pollo Pibil", price: "10,00 €" },
      { id: "quesadilla-birria", name: "Birria", price: "10,00 €" },
      { id: "quesadilla-pulled-pork", name: "Pulled Pork", price: "10,00 €" },
      { id: "quesadilla-verduras", name: "Verduras", price: "10,00 €" },
    ],
  },
  {
    id: "nachos",
    title: "Nachos",
    note: "Precio 1/2 ración / ración",
    items: [
      {
        id: "nachos-clasicos",
        name: "Nachos Clásicos",
        description:
          "Guacamole, crema agria, salsa cheddar, pico de gallo y queso fundido.",
        priceHalf: "5,50 €",
        priceFull: "10,50 €",
      },
      {
        id: "nachos-pulled-pork",
        name: "Nachos Pulled Pork",
        description:
          "Guacamole, crema agria, salsa cheddar, pulled pork y queso fundido.",
        priceHalf: "6,50 €",
        priceFull: "12,50 €",
      },
      {
        id: "nachos-tijuana",
        name: "Nachos Tijuana",
        description:
          "Guacamole, crema agria, salsa cheddar, pico de gallo, frijoles negros, bacon, maíz, jalapeños, pollo desmechado y queso fundido.",
        priceHalf: "7,50 €",
        priceFull: "14,50 €",
        tag: "Para compartir",
      },
    ],
  },
  {
    id: "tacos",
    title: "Tacos",
    note: "Tortitas de maíz, con nuestras salsas mexicanas caseras.",
    items: [
      {
        id: "taco-cochinita",
        name: "Cochinita",
        unit: "2 Ud.",
        description:
          "Carne de cerdo adobada con achiote, servido con cebolla morada encurtida y cilantro.",
        price: "8,00 €",
        group: "Clásicos",
      },
      {
        id: "taco-al-pastor",
        name: "Al Pastor",
        unit: "2 Ud.",
        description:
          "Carne de cerdo adobado con piña, cebolla morada encurtida, piña asada y cilantro.",
        price: "8,00 €",
        group: "Clásicos",
      },
      {
        id: "taco-birria",
        name: "Birria",
        unit: "2 Ud.",
        description:
          "Carne desmechada de ternera, mozzarella, cebolla morada encurtida y cilantro.",
        price: "8,00 €",
        group: "Clásicos",
      },
      {
        id: "taco-pollo-pibil",
        name: "Pollo Pibil",
        unit: "2 Ud.",
        description: "Pollo marinado con salsa pibil, mango asado y salsa mayo-chipotle.",
        price: "8,50 €",
        group: "Especiales",
      },
      {
        id: "taco-pulled-pork",
        name: "Pulled Pork",
        unit: "2 Ud.",
        description: "Pulled pork, pico de gallo, queso fundido y salsa mayo-chipotle.",
        price: "8,50 €",
        group: "Especiales",
      },
      {
        id: "taco-verduras",
        name: "Verduras",
        unit: "2 Ud.",
        description: "Verduras salteadas acompañadas de cilantro y cebolla encurtida.",
        price: "8,00 €",
        group: "Especiales",
      },
      {
        id: "combo-tacos",
        name: "Combo de Tacos",
        description: "Surtido de tacos, 6 unidades.",
        price: "21,00 €",
        tag: "Para compartir",
      },
    ],
  },
  {
    id: "dogger",
    title: "Dogger",
    note: "Salchicha bockwurst de 22 cm y pan potato roll.",
    items: [
      {
        id: "dogger-clasico",
        name: "Clásico",
        description: "Kétchup, mostaza, mayonesa y cebolla crujiente.",
        price: "8,50 €",
      },
      {
        id: "dogger-pulled-pork",
        name: "Pulled Pork",
        description: "Pulled pork, salsa BBQ, salsa cheddar y cebolla crujiente.",
        price: "9,50 €",
      },
      {
        id: "dogger-tijuana",
        name: "Tijuana",
        description: "Mozzarella, guacamole, pico de gallo y salsa Tijuana.",
        price: "9,50 €",
      },
    ],
  },
  {
    id: "burritos",
    title: "Burritos",
    note: "Tortitas de trigo de 30 cm, con nuestras salsas mexicanas caseras.",
    items: [
      {
        id: "burrito-cochinita",
        name: "Cochinita Pibil",
        description:
          "Con cochinita pibil, arroz, frijoles negros, queso fundido, pico de gallo y crema agria.",
        price: "11,50 €",
      },
      {
        id: "burrito-pollo",
        name: "Pollo Pibil",
        description:
          "Pollo y salteado de verduras, maíz, salsa de queso cheddar, pico de gallo y queso fundido.",
        price: "11,50 €",
      },
      {
        id: "burrito-pulled-pork",
        name: "Pulled Pork",
        description:
          "Pulled pork, arroz, frijoles negros, cebolla crujiente, salsa cheddar, pico de gallo y queso fundido.",
        price: "12,50 €",
      },
      {
        id: "burrito-birria",
        name: "Birria",
        description: "Carne birria, arroz, frijoles negros, queso fundido y pico de gallo.",
        price: "12,50 €",
      },
      {
        id: "burrito-verduras",
        name: "Verduras",
        description:
          "Verduras salteadas, arroz, frijoles negros, queso fundido y pico de gallo.",
        price: "12,50 €",
      },
    ],
  },
  {
    id: "papas",
    title: "Papas",
    items: [
      { id: "patatas-fritas", name: "Patatas Fritas", price: "4,50 €" },
      {
        id: "boniato-frito",
        name: "Boniato Frito",
        description: "Con salsa Tijuana.",
        price: "6,00 €",
      },
      {
        id: "papas-bacon-cheese",
        name: "Papas Bacon & Cheese",
        description: "Con bacon y bañadas con salsa Cheddar.",
        price: "7,00 €",
      },
      {
        id: "papas-pulled-pork",
        name: "Papas Pulled Pork",
        description:
          "Con pulled pork, con bacon, cebolla crujiente, salsa BBQ y bañadas con salsa cheddar.",
        price: "8,50 €",
      },
      {
        id: "papas-tijuana",
        name: "Papas Tijuana",
        description: "Con queso cheddar, carne de birria casera y salsa Tijuana.",
        price: "6,50 €",
      },
    ],
  },
  {
    id: "infantil",
    title: "Menú Infantil",
    note: "Todos incluyen patatas, bebida y helado infantil.",
    items: [
      { id: "infantil-cerdo", name: "Hamburguesa de Cerdo con Queso", price: "13,00 €" },
      { id: "infantil-pollo", name: "Hamburguesa de Pollo con Queso", price: "13,00 €" },
      { id: "infantil-finger", name: "Finger de Pollo", unit: "6 Ud.", price: "13,00 €" },
      { id: "infantil-perrito", name: "Perrito Caliente", price: "13,00 €" },
    ],
  },
  {
    id: "burger",
    title: "Burger",
    note: "Todas nuestras hamburguesas van cocinadas al punto — dinos si la prefieres bien hecha, te recomendamos la smash.",
    sticker: stickers.loaded,
    items: [
      {
        id: "tijuana-burger",
        name: "Tijuana Burger",
        description:
          "Pan potato roll, 200 gr. carne de vaca de pasto nacional, doble queso Cheddar, jalapeños, pico de gallo, cochinita pibil, guacamole y salsa Tijuana.",
        price: "15,50 €",
        featured: true,
        tag: "La firma de la casa",
        sticker: stickers.loaded,
      },
      {
        id: "la-clasica",
        name: "La Clásica",
        description:
          "Pan potato roll, 200 gr. carne de vaca de pasto nacional, mézclum de lechugas, doble queso Edam, cebolla confitada, bacon y huevo a la plancha.",
        price: "13,00 €",
        featured: true,
      },
      {
        id: "pulled-pork-burger",
        name: "Pulled Pork",
        description:
          "Pan potato roll, 200 gr. carne de vaca de pasto nacional, mézclum, doble queso Cheddar, pulled pork, cebolla confitada, doble bacon, salsa Cheddar y salsa BBQ.",
        price: "15,50 €",
      },
      {
        id: "trufada",
        name: "Trufada",
        description:
          "Pan potato roll, 200 gr. carne de entrecot de ternera, doble queso Gouda, queso Parmesano, cebolla confitada, huevo a la plancha y mayo trufada.",
        price: "16,00 €",
      },
      {
        id: "iberica",
        name: "Ibérica",
        description:
          "Pan potato black, hamburguesa de entrecot de ternera 200 gr., doble queso gouda, crema de queso azul, pimientos fritos, cebolla, jamón serrano crujiente y huevo a la plancha.",
        price: "16,00 €",
      },
      {
        id: "la-pollona",
        name: "La Pollona",
        description:
          "Pan potato roll, hamburguesa de pollo casera, mayo bacon, mézclum de lechuga, queso cheddar, pepinillos y huevo a la plancha.",
        price: "14,00 €",
      },
      {
        id: "pollo-crispy",
        name: "Pollo Crispy",
        description:
          "Pan potato roll, burger de pollo crispy, salsa burger, queso Cheddar, huevo a la plancha, bacon y aros de cebolla.",
        price: "13,50 €",
      },
      {
        id: "emmy",
        name: "Emmy",
        description:
          "Pan potato roll, 200 gr. de vaca de pasto nacional, queso Cheddar, cebolla caramelizada, bacon, pepinillos encurtidos y salsa Emmy.",
        price: "13,50 €",
      },
      {
        id: "rulo",
        name: "Rulo",
        description:
          "Pan potato roll, 200 gr. de vaca de pasto nacional, rulo de cabra, mermelada de tomate, cebolla confitada y mézclum de lechugas.",
        price: "14,50 €",
      },
      {
        id: "supercheddar",
        name: "Supercheddar",
        description:
          "Pan potato roll, 200 gr. de carne de vaca de pasto nacional, queso Manchego, baño de salsa Cheddar, bacon y cebolla crujiente.",
        price: "16,00 €",
      },
      {
        id: "vegetal",
        name: "Vegetal",
        description:
          "Pan potato roll, hamburguesa 100% vegetal, rúcula, cebolla confitada y mayonesa.",
        price: "12,00 €",
        tag: "Vegetal",
      },
      {
        id: "smash-burger",
        name: "Smash Burger",
        description:
          "Pan potato roll, doble smash de 90 gr. cada una, doble queso Cheddar, cebolla confitada, doble bacon crujiente y mayo bacon.",
        price: "14,00 €",
        featured: true,
      },
      {
        id: "smash-triple-queso",
        name: "Smash Triple Queso",
        description:
          "Pan potato roll, triple smash, queso Edam, queso Cheddar, rulo de cabra, salsa Burger, pepinillo encurtido y bacon.",
        price: "15,50 €",
      },
      {
        id: "smash-pistacho",
        name: "Smash Pistacho",
        description:
          "Doble carne de Smash de 90 gr., pan potato roll, doble queso gouda, mayo trufada de pistacho, bacon, crema de pistacho y pistacho crujiente.",
        price: "15,50 €",
      },
      {
        id: "diabla-smash",
        name: "Diabla Smash",
        description:
          "Pan potato red, doble carne de Smash de 90 gr., doble queso cheddar, mayo chipotle, mermelada de bacon casera, patatas paja y mayo de jalapeños asados.",
        price: "15,50 €",
        featured: true,
        tag: "Picante",
        sticker: stickers.diabla,
      },
    ],
  },
];

export const extras = [{ id: "boniato-extra", name: "Boniato Extra", price: "1,00 €" }];

export const featuredItems = menu
  .flatMap((category) => category.items.map((item) => ({ ...item, categoryId: category.id })))
  .filter((item) => item.featured);

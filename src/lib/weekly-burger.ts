// Burger de la semana — esta sección se actualiza a menudo.
// Cambia estos datos (y el sticker) cada vez que rotéis la promoción.
import { stickers } from "@/lib/menu";

export const weeklyBurger = {
  name: "La Crujiente",
  price: "14,50 €",
  image: stickers.weeklyBurger,
  description:
    "Doble smash, queso fundido, salsa BBQ ahumada y un crumble crujiente de especias. Se sirve con su cesta de patatas.",
  tags: [
    { label: "Doble Smash", icon: "layers" },
    { label: "BBQ Ahumada", icon: "flame" },
    { label: "Crumble Crujiente", icon: "sparkles" },
    { label: "Con Patatas", icon: "utensils" },
  ],
} as const;

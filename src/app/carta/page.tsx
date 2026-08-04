import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { MenuHighlights } from "@/components/MenuHighlights";
import { OrderBand } from "@/components/OrderBand";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Carta — Tijuana Burger",
  description:
    "Toda la carta de Tijuana Burger: burgers, tacos, quesadillas, burritos, nachos y mucho más.",
};

export default function CartaPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-(--color-teal) pb-16 pt-28 text-(--color-cream-soft) sm:pt-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-(--color-mustard)">
              Tijuana Burger
            </span>
            <h1 className="font-display mt-3 text-4xl font-black uppercase tracking-tight sm:text-5xl">
              Nuestra Carta
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-(--color-cream-soft)/75 sm:text-lg">
              Todo hecho al momento, cada día. Consulta con el equipo por
              alérgenos o cambios en algún plato.
            </p>
          </div>
        </section>
        <MenuHighlights />
        <OrderBand />
      </main>
      <Footer />
    </>
  );
}

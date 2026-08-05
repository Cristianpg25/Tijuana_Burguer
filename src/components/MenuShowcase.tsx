import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame, Leaf } from "lucide-react";
import { BurgerStack } from "@/components/BurgerStack";
import { menu, stickers } from "@/lib/menu";

export function MenuShowcase() {
  return (
    <section
      id="carta"
      className="relative overflow-hidden bg-(--color-cream-soft) py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-(--color-terracotta)/10 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-8 top-8 z-10 hidden w-48 animate-float-slow sm:block lg:w-64"
        style={{ "--float-rot": "9deg", animationDuration: "7s" } as React.CSSProperties}
      >
        <Image
          src={stickers.fries}
          alt=""
          width={520}
          height={347}
          className="w-full object-contain drop-shadow-[0_24px_32px_rgba(22,20,15,0.3)]"
        />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10">
        <div className="relative order-2 lg:order-1">
          <div
            className="absolute left-4 top-2 z-20 hidden animate-float-slow items-center gap-1.5 rounded-full bg-(--color-teal) px-3.5 py-1.5 text-xs font-bold text-(--color-cream-soft) shadow-lg sm:flex"
            style={{ animationDuration: "5.5s" }}
          >
            <Flame size={13} className="text-(--color-mustard)" /> Picante
            real
          </div>
          <div
            className="absolute right-0 bottom-12 z-20 hidden animate-float-slower items-center gap-1.5 rounded-full bg-(--color-terracotta) px-3.5 py-1.5 text-xs font-bold text-(--color-cream-soft) shadow-lg sm:flex"
            style={{ animationDuration: "7s" }}
          >
            <Leaf size={13} /> Opción vegetal
          </div>
          <BurgerStack className="w-72 sm:w-80 md:w-[400px]" />
        </div>

        <div className="order-1 max-w-xl lg:order-2">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-(--color-terracotta)">
            La carta
          </span>
          <h2 className="font-display mt-3 text-4xl font-black uppercase leading-[0.95] tracking-tight text-(--color-ink) sm:text-5xl">
            Descubre nuestra carta
          </h2>
          <p className="mt-5 text-base leading-relaxed text-(--color-ink)/70 sm:text-lg">
            Capa a capa, cada burger se monta a mano con ingredientes
            frescos y salsas caseras. Y más allá de la burger: tacos,
            quesadillas, burritos y nachos con el mismo nivel de siempre.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {menu.map((category) => (
              <Link
                key={category.id}
                href={`/carta#${category.id}`}
                className="rounded-full border border-(--color-ink)/15 bg-white px-4 py-2 text-sm font-semibold text-(--color-ink)/80 transition-colors hover:border-(--color-mustard) hover:text-(--color-ink)"
              >
                {category.title}
              </Link>
            ))}
          </div>

          <Link
            href="/carta"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-(--color-ink) px-7 py-3.5 text-sm font-bold text-(--color-cream-soft) transition-transform hover:scale-[1.03] hover:bg-(--color-ink-soft)"
          >
            Ver Carta Completa
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

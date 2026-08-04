import { ChevronDown, MapPin } from "lucide-react";
import { BrandSeal } from "@/components/BrandSeal";
import { Sticker } from "@/components/Sticker";
import { siteConfig } from "@/lib/site-config";
import { stickers } from "@/lib/menu";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-(--color-teal) text-(--color-cream-soft)"
    >
      <div
        className="absolute inset-0 bg-noise opacity-[0.06]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-(--color-mustard)/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-(--color-terracotta)/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 pt-40 sm:px-8 sm:pt-48 lg:grid-cols-2 lg:gap-8 lg:pb-28 lg:pt-52">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-(--color-mustard)/40 bg-(--color-mustard)/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-(--color-mustard)">
            <MapPin size={14} /> Local único · {siteConfig.address.city}
          </span>

          <h1 className="font-display mt-6 text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-[4.2rem]">
            Sabor callejero,
            <br />
            <span className="text-(--color-mustard)">actitud</span> fronteriza
          </h1>

          <p className="mt-6 text-base leading-relaxed text-(--color-cream-soft)/80 sm:text-lg">
            {siteConfig.description} Burgers, tacos, quesadillas y burritos
            con las salsas mexicanas de la casa, hechos al momento.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#carta"
              className="inline-flex items-center justify-center rounded-full bg-(--color-mustard) px-7 py-3.5 text-sm font-bold text-(--color-ink) transition-transform hover:scale-[1.03] hover:bg-(--color-mustard-light)"
            >
              Ver la Carta
            </a>
            <a
              href="#local"
              className="inline-flex items-center justify-center rounded-full border border-(--color-cream-soft)/30 px-7 py-3.5 text-sm font-bold text-(--color-cream-soft) transition-colors hover:border-(--color-cream-soft) hover:bg-white/5"
            >
              Cómo Llegar
            </a>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div
            className="absolute inset-0 -z-10 mx-auto h-64 w-64 rounded-full bg-(--color-mustard)/15 blur-2xl sm:h-80 sm:w-80"
            aria-hidden="true"
          />
          <BrandSeal className="w-56 sm:w-72 md:w-80" />
        </div>
      </div>

      <Sticker
        src={stickers.loaded}
        alt="Hamburguesa Tijuana Burger cargada de ingredientes"
        size={170}
        rotate={-10}
        duration={7}
        className="absolute -bottom-6 -left-8 hidden sm:block"
      />

      <a
        href="#carta"
        aria-label="Ir a la carta"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-(--color-cream-soft)/60 sm:block"
      >
        <ChevronDown size={26} />
      </a>
    </section>
  );
}

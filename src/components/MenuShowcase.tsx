import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Flame,
  Layers,
  Sparkles,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { weeklyBurger } from "@/lib/weekly-burger";

const icons: Record<string, LucideIcon> = {
  layers: Layers,
  flame: Flame,
  sparkles: Sparkles,
  utensils: Utensils,
};

const tagPositions = [
  { className: "left-2 top-4 sm:-left-4 sm:top-8", bg: "bg-(--color-teal)", rotate: -8, duration: 6 },
  { className: "right-2 top-0 sm:-right-6 sm:top-4", bg: "bg-(--color-terracotta)", rotate: 7, duration: 6.8 },
  { className: "left-0 bottom-16 sm:-left-8 sm:bottom-20", bg: "bg-(--color-mustard-dark)", rotate: 9, duration: 7.2 },
  { className: "right-0 bottom-4 sm:-right-4 sm:bottom-8", bg: "bg-(--color-ink)", rotate: -6, duration: 6.4 },
];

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

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10">
        <div className="relative order-2 mx-auto w-full max-w-xl lg:order-1">
          {weeklyBurger.tags.map((tag, i) => {
            const Icon = icons[tag.icon];
            const pos = tagPositions[i % tagPositions.length];
            return (
              <div
                key={tag.label}
                className={`absolute z-20 hidden animate-float-slow items-center gap-1.5 rounded-full ${pos.bg} px-3.5 py-1.5 text-xs font-bold text-(--color-cream-soft) shadow-lg sm:flex ${pos.className}`}
                style={
                  {
                    animationDuration: `${pos.duration}s`,
                    "--float-rot": `${pos.rotate}deg`,
                  } as React.CSSProperties
                }
              >
                {Icon && <Icon size={13} className="text-(--color-mustard)" />}
                {tag.label}
              </div>
            );
          })}

          <div className="relative">
            <div
              className="pointer-events-none absolute inset-0 mx-auto h-72 w-72 rounded-full bg-(--color-mustard)/15 blur-2xl sm:h-80 sm:w-80"
              aria-hidden="true"
            />
            <Image
              src={weeklyBurger.image}
              alt={weeklyBurger.name}
              width={640}
              height={630}
              className="relative w-full object-contain drop-shadow-[0_30px_36px_rgba(22,20,15,0.35)]"
              priority
            />
          </div>
        </div>

        <div className="order-1 max-w-xl lg:order-2">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-(--color-terracotta)">
            Burger de la semana
          </span>
          <h2 className="font-display mt-3 text-4xl font-black uppercase leading-[0.95] tracking-tight text-(--color-ink) sm:text-5xl">
            {weeklyBurger.name}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-(--color-ink)/70 sm:text-lg">
            {weeklyBurger.description}
          </p>
          <p className="font-display mt-4 text-2xl font-bold text-(--color-terracotta)">
            {weeklyBurger.price}
          </p>

          <p className="mt-6 text-sm text-(--color-ink)/50">
            Cambiamos la burger de la semana a menudo — vuelve por aquí para ver la próxima.
          </p>

          <Link
            href="/carta"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-(--color-ink) px-7 py-3.5 text-sm font-bold text-(--color-cream-soft) transition-transform hover:scale-[1.03] hover:bg-(--color-ink-soft)"
          >
            Ver Carta Completa
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

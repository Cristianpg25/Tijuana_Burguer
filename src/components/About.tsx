import Image from "next/image";
import { stats } from "@/lib/site-config";
import { stickers } from "@/lib/menu";

export function About() {
  return (
    <section id="nosotros" className="relative overflow-hidden bg-(--color-ink) py-24 text-(--color-cream-soft) sm:py-28">
      <div
        className="pointer-events-none absolute right-4 top-4 z-10 hidden w-52 animate-float-slow lg:block xl:w-64"
        style={{ animationDuration: "7s", "--float-rot": "8deg" } as React.CSSProperties}
      >
        <Image
          src={stickers.baconCheeseburger}
          alt=""
          width={480}
          height={480}
          className="w-full object-contain drop-shadow-[0_24px_28px_rgba(0,0,0,0.4)]"
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-(--color-mustard)">
            Nuestra historia
          </span>
          <h2 className="font-display mt-3 text-3xl font-black uppercase leading-tight tracking-tight sm:text-4xl">
            Un solo local, sin atajos
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-(--color-cream-soft)/75 sm:text-lg">
            <p>
              Tijuana Burger nació de una idea simple: traer el sabor
              callejero de la frontera mexicana a la parrilla, sin franquicias
              ni recetas de fábrica. Cada hamburguesa se hace a mano, con
              carne fresca prensada al momento y salsas que preparamos
              nosotros mismos cada día.
            </p>
            <p>
              Al ser un único local, cuidamos cada detalle: desde el pan hasta
              el punto de picante. Eso significa que cada Tijuana Burger que
              sale de nuestra cocina tiene el mismo nivel, siempre.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 sm:gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center sm:p-7"
            >
              <div className="font-display text-3xl font-black text-(--color-mustard) sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-2 text-xs leading-snug text-(--color-cream-soft)/70 sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

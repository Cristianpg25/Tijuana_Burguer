import Image from "next/image";
import { Bike, CalendarX, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { stickers } from "@/lib/menu";

export function OrderBand() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-(--color-mustard) py-16 text-(--color-ink) sm:py-20"
    >
      <div
        className="pointer-events-none absolute left-2 bottom-0 z-10 hidden w-44 animate-float-slower lg:block xl:w-56"
        style={{ animationDuration: "7.5s", "--float-rot": "-7deg" } as React.CSSProperties}
      >
        <Image
          src={stickers.nachos}
          alt=""
          width={420}
          height={420}
          className="w-full object-contain drop-shadow-[0_20px_24px_rgba(22,20,15,0.3)]"
        />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 text-center sm:px-8">
        <h2 className="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
          Pide donde quieras
        </h2>
        <p className="max-w-lg text-sm leading-relaxed text-(--color-ink)/75 sm:text-base">
          En el local, para llevar o a domicilio: llámanos y te lo
          preparamos al momento.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={siteConfig.phoneDeliveryHref}
            className="inline-flex items-center gap-2 rounded-full bg-(--color-ink) px-6 py-3 text-sm font-bold text-(--color-cream-soft) transition-transform hover:scale-[1.03]"
          >
            <Bike size={16} /> Delivery · {siteConfig.phoneDelivery}
          </a>
          <a
            href={siteConfig.phoneReservasHref}
            className="inline-flex items-center gap-2 rounded-full border-2 border-(--color-ink) px-6 py-3 text-sm font-bold text-(--color-ink) transition-colors hover:bg-(--color-ink) hover:text-(--color-cream-soft)"
          >
            <Phone size={16} /> Reservas &amp; Takeaway
          </a>
        </div>

        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-(--color-ink)/60">
          <CalendarX size={14} /> Cerramos los {siteConfig.closedDay.toLowerCase()}
        </p>
      </div>
    </section>
  );
}

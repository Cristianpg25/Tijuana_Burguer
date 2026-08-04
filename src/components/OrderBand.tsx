import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function OrderBand() {
  return (
    <section
      id="contacto"
      className="bg-(--color-mustard) py-16 text-(--color-ink) sm:py-20"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 text-center sm:px-8">
        <h2 className="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
          Pide donde quieras
        </h2>
        <p className="max-w-lg text-sm leading-relaxed text-(--color-ink)/75 sm:text-base">
          Disfruta de Tijuana Burger en el local, para llevar o a domicilio a
          través de tu plataforma favorita.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {siteConfig.delivery.map((d) => (
            <a
              key={d.name}
              href={d.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-(--color-ink) px-6 py-3 text-sm font-bold text-(--color-cream-soft) transition-transform hover:scale-[1.03]"
            >
              {d.name}
            </a>
          ))}
          <a
            href={`tel:${siteConfig.phone}`}
            className="inline-flex items-center gap-2 rounded-full border-2 border-(--color-ink) px-6 py-3 text-sm font-bold text-(--color-ink) transition-colors hover:bg-(--color-ink) hover:text-(--color-cream-soft)"
          >
            <Phone size={16} /> {siteConfig.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

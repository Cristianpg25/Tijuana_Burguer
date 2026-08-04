import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { siteConfig } from "@/lib/site-config";

export function Location() {
  return (
    <section id="local" className="bg-(--color-cream-soft) py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-(--color-terracotta)">
            Visítanos
          </span>
          <h2 className="font-display mt-3 text-3xl font-black uppercase tracking-tight text-(--color-ink) sm:text-4xl">
            Nuestro Local
          </h2>
          <p className="mt-4 text-base leading-relaxed text-(--color-ink)/65 sm:text-lg">
            No somos una cadena: un único local donde controlamos cada
            detalle de tu hamburguesa. Aquí nos encontrarás.
          </p>
        </div>

        <div className="mt-14 grid overflow-hidden rounded-3xl shadow-[0_10px_40px_rgba(22,20,15,0.1)] lg:grid-cols-2">
          {/* Panel gráfico de marca, inspirado en la estética real del local */}
          <div className="relative flex min-h-[320px] flex-col justify-between bg-(--color-teal) p-8 sm:min-h-[420px] sm:p-10">
            <div
              className="absolute inset-0 bg-noise opacity-[0.08]"
              aria-hidden="true"
            />
            <div className="relative flex items-center justify-between">
              <Logo className="text-(--color-cream-soft)" />
              <span className="rounded-full border border-(--color-mustard)/40 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-(--color-mustard)">
                Local único
              </span>
            </div>

            <div className="relative mt-10 flex items-end gap-3">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-16 w-9 rounded-t-full bg-(--color-mustard) sm:h-20 sm:w-11"
                  style={{ opacity: 0.55 + i * 0.09 }}
                />
              ))}
            </div>
            <div className="relative -mx-8 -mb-8 mt-6 h-10 bg-(--color-terracotta) sm:-mx-10 sm:-mb-10 sm:h-12" />
          </div>

          {/* Datos del local */}
          <div className="bg-white p-8 sm:p-10">
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="mt-0.5 shrink-0 text-(--color-terracotta)" size={22} />
                <div>
                  <div className="font-display font-bold text-(--color-ink)">
                    Dirección
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-(--color-ink)/65">
                    {siteConfig.address.line1}, {siteConfig.address.line2}
                    <br />
                    {siteConfig.address.city}
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <Clock className="mt-0.5 shrink-0 text-(--color-terracotta)" size={22} />
                <div>
                  <div className="font-display font-bold text-(--color-ink)">
                    Horario
                  </div>
                  <dl className="mt-1 space-y-1 text-sm text-(--color-ink)/65">
                    {siteConfig.hours.map((h) => (
                      <div key={h.day} className="flex justify-between gap-4">
                        <dt>{h.day}</dt>
                        <dd className="text-right">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>

              <li className="flex gap-4">
                <Phone className="mt-0.5 shrink-0 text-(--color-terracotta)" size={22} />
                <div>
                  <div className="font-display font-bold text-(--color-ink)">
                    Teléfono
                  </div>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="mt-1 block text-sm text-(--color-ink)/65 hover:text-(--color-ink)"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-(--color-ink) px-6 py-3 text-sm font-bold text-(--color-cream-soft) transition-transform hover:scale-[1.03]"
              >
                <Navigation size={16} /> Cómo Llegar
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center gap-2 rounded-full border border-(--color-ink)/15 px-6 py-3 text-sm font-bold text-(--color-ink) transition-colors hover:border-(--color-ink)"
              >
                <Phone size={16} /> Llamar
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Logo } from "@/components/Logo";
import { InstagramIcon } from "@/components/icons/SocialIcons";
import { siteConfig } from "@/lib/site-config";

const tiles = [
  "from-(--color-mustard) to-(--color-terracotta)",
  "from-(--color-teal) to-(--color-teal-dark)",
  "from-(--color-terracotta) to-(--color-ink)",
  "from-(--color-mustard-light) to-(--color-mustard-dark)",
  "from-(--color-ink-soft) to-(--color-teal)",
  "from-(--color-terracotta-dark) to-(--color-mustard-dark)",
];

export function Gallery() {
  return (
    <section className="bg-(--color-cream) py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-(--color-terracotta)">
              Síguenos
            </span>
            <h2 className="font-display mt-3 text-3xl font-black uppercase tracking-tight text-(--color-ink) sm:text-4xl">
              Desde nuestra cocina
            </h2>
          </div>
          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-(--color-ink)/15 bg-white px-5 py-2.5 text-sm font-bold text-(--color-ink) transition-colors hover:border-(--color-ink)"
          >
            <InstagramIcon size={16} /> @tijuanaburger
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {tiles.map((gradient, i) => (
            <div
              key={i}
              className={`group relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br ${gradient}`}
            >
              <div className="absolute inset-0 grid place-items-center opacity-40 transition-opacity group-hover:opacity-70">
                <Logo variant="mark" markClassName="h-8 w-11 text-(--color-cream-soft)" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { InstagramIcon } from "@/components/icons/SocialIcons";
import { siteConfig } from "@/lib/site-config";
import { stickers } from "@/lib/menu";

const tiles = [
  { type: "photo" as const, src: "/brand/local-2.jpg", alt: "Fachada de Tijuana Burger" },
  { type: "sticker" as const, src: stickers.onionRing, gradient: "from-(--color-mustard) to-(--color-terracotta)" },
  { type: "sticker" as const, src: stickers.loaded, gradient: "from-(--color-teal) to-(--color-teal-dark)" },
  { type: "photo" as const, src: "/brand/local-1.jpg", alt: "Terraza de Tijuana Burger con vistas al mar" },
  { type: "sticker" as const, src: stickers.diabla, gradient: "from-(--color-terracotta-dark) to-(--color-mustard-dark)" },
  { type: "sticker" as const, src: stickers.fries, gradient: "from-(--color-mustard-light) to-(--color-mustard-dark)" },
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
            <InstagramIcon size={16} /> @tijuanaburgerterreros
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {tiles.map((tile, i) =>
            tile.type === "photo" ? (
              <div
                key={i}
                className="group relative aspect-square overflow-hidden rounded-2xl"
              >
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="(min-width: 1024px) 16vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            ) : (
              <div
                key={i}
                className={`group relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br ${tile.gradient}`}
              >
                <div className="absolute inset-0 grid place-items-center p-3">
                  <Image
                    src={tile.src}
                    alt=""
                    width={200}
                    height={200}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

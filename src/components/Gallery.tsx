import Image from "next/image";
import { InstagramIcon } from "@/components/icons/SocialIcons";
import { siteConfig } from "@/lib/site-config";

const photos = [
  { src: "/brand/local-4.jpg", alt: "Rótulo de Tijuana Burger al atardecer" },
  { src: "/brand/local-3.jpg", alt: "Terraza de Tijuana Burger" },
  { src: "/brand/local-5.jpg", alt: "Comedor interior de Tijuana Burger" },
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

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { MapPin } from "lucide-react";
import { Logo } from "@/components/Logo";
import { InstagramIcon, TikTokIcon } from "@/components/icons/SocialIcons";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="bg-(--color-ink) pb-8 pt-16 text-(--color-cream-soft)">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-(--color-cream-soft)/60">
              {siteConfig.tagline}. Un único local, sin franquicias, con el
              mismo nivel siempre.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 transition-colors hover:border-(--color-mustard) hover:text-(--color-mustard)"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={siteConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 transition-colors hover:border-(--color-mustard) hover:text-(--color-mustard)"
              >
                <TikTokIcon size={16} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-(--color-cream-soft)/50">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-(--color-cream-soft)/75 transition-colors hover:text-(--color-mustard)"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-(--color-cream-soft)/50">
              Nuestro local
            </h3>
            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-start gap-2 text-sm text-(--color-cream-soft)/75 transition-colors hover:text-(--color-mustard)"
            >
              <MapPin size={16} className="mt-0.5 shrink-0" />
              {siteConfig.address.line1}, {siteConfig.address.line2}
              <br />
              {siteConfig.address.city}
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="mt-2 block text-sm text-(--color-cream-soft)/75 transition-colors hover:text-(--color-mustard)"
            >
              {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-(--color-cream-soft)/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Todos los
            derechos reservados.
          </p>
          <p>Hecho con orgullo fronterizo.</p>
        </div>
      </div>
    </footer>
  );
}

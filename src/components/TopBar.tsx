import { Bike, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function TopBar() {
  return (
    <div className="bg-(--color-ink-soft) text-(--color-cream-soft)">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 overflow-x-auto px-5 py-1 text-[0.7rem] font-semibold whitespace-nowrap sm:px-8">
        <div className="flex items-center gap-3.5">
          <a
            href={siteConfig.phoneDeliveryHref}
            className="flex items-center gap-1.5 transition-colors hover:text-(--color-mustard)"
          >
            <Bike size={12} className="text-(--color-mustard)" />
            Delivery {siteConfig.phoneDelivery}
          </a>
          <a
            href={siteConfig.phoneReservasHref}
            className="hidden items-center gap-1.5 transition-colors hover:text-(--color-mustard) sm:flex"
          >
            <Phone size={12} className="text-(--color-mustard)" />
            Reservas &amp; Takeaway
          </a>
        </div>
        <span className="text-(--color-cream-soft)/70">
          Cerramos los {siteConfig.closedDay.toLowerCase()}
        </span>
      </div>
    </div>
  );
}

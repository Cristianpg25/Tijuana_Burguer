import Image from "next/image";
import { Flame } from "lucide-react";
import { Logo } from "@/components/Logo";
import { menu, extras, featuredItems, stickers, type MenuItem } from "@/lib/menu";

function ItemRow({ item }: { item: MenuItem }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-(--color-ink)/8 py-4 last:border-0">
      <div className="flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <h4 className="font-display font-bold text-(--color-ink)">
            {item.name}
          </h4>
          {item.unit && (
            <span className="text-xs text-(--color-ink)/45">{item.unit}</span>
          )}
        </div>
        {item.description && (
          <p className="mt-1 max-w-lg text-sm leading-relaxed text-(--color-ink)/60">
            {item.description}
          </p>
        )}
        {item.tag && (
          <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-(--color-terracotta)/10 px-2.5 py-0.5 text-[0.68rem] font-bold uppercase tracking-wide text-(--color-terracotta)">
            {item.tag === "Picante" && <Flame size={10} />}
            {item.tag}
          </span>
        )}
      </div>
      <div className="shrink-0 whitespace-nowrap pt-0.5 text-right font-display font-bold text-(--color-terracotta)">
        {item.price ? (
          item.price
        ) : (
          <span className="flex flex-col items-end text-sm leading-tight">
            <span>{item.priceHalf}</span>
            <span className="text-(--color-ink)/35">{item.priceFull}</span>
          </span>
        )}
      </div>
    </div>
  );
}

function CategorySection({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="scroll-mt-28">
      <h3 className="font-display text-2xl font-black uppercase tracking-tight text-(--color-teal) sm:text-3xl">
        {title}
      </h3>
      {note && <p className="mt-1 text-sm text-(--color-ink)/50">{note}</p>}

      <div className="mt-4 rounded-2xl bg-white px-5 shadow-[0_2px_16px_rgba(22,20,15,0.05)] sm:px-7">
        {children}
      </div>
    </div>
  );
}

// Pegatinas flotantes puramente decorativas, repartidas por los márgenes
// de la carta (no van pegadas a ninguna categoría en concreto).
const marginStickers = [
  { src: stickers.onionRing, side: "left", top: "6%", size: "w-28", rotate: -10, duration: 6.5 },
  { src: stickers.nachos, side: "right", top: "16%", size: "w-32", rotate: 8, duration: 7.5 },
  { src: stickers.baconCheeseburger, side: "left", top: "34%", size: "w-28", rotate: 7, duration: 6 },
  { src: stickers.burrito, side: "right", top: "48%", size: "w-32", rotate: -8, duration: 7 },
  { src: stickers.fries, side: "left", top: "63%", size: "w-24", rotate: 10, duration: 6.8 },
  { src: stickers.eggsBurger, side: "right", top: "76%", size: "w-32", rotate: -6, duration: 6.2 },
  { src: stickers.diabla, side: "left", top: "90%", size: "w-28", rotate: 9, duration: 7.2 },
] as const;

export function MenuHighlights({
  variant = "full",
}: {
  variant?: "full" | "featured";
}) {
  if (variant === "featured") {
    return (
      <section className="bg-(--color-cream) py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-(--color-terracotta)">
              Lo más pedido
            </span>
            <h2 className="font-display mt-3 text-3xl font-black uppercase tracking-tight text-(--color-ink) sm:text-4xl">
              Directo de la plancha
            </h2>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2">
            {featuredItems.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-2xl bg-white shadow-[0_2px_16px_rgba(22,20,15,0.06)] transition-shadow hover:shadow-[0_10px_32px_rgba(22,20,15,0.14)]"
              >
                <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-(--color-mustard) to-(--color-terracotta) sm:h-56">
                  <Logo
                    variant="mark"
                    markClassName="h-16 w-20 text-(--color-cream-soft) opacity-90 sm:h-20 sm:w-24"
                  />
                </div>
                <div className="flex flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-(--color-ink) sm:text-xl">
                      {item.name}
                    </h4>
                    <span className="whitespace-nowrap font-display text-lg font-bold text-(--color-terracotta)">
                      {item.price}
                    </span>
                  </div>
                  {item.description && (
                    <p className="mt-1.5 text-sm leading-relaxed text-(--color-ink)/65">
                      {item.description}
                    </p>
                  )}
                  {item.tag && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-full bg-(--color-teal)/10 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-(--color-teal)">
                        {item.tag}
                      </span>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-(--color-cream) py-24 sm:py-28">
      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        {marginStickers.map((s, i) => (
          <div
            key={i}
            className={`pointer-events-none absolute z-0 hidden animate-float-slow xl:block ${s.size} ${
              s.side === "left" ? "xl:-left-16 2xl:-left-32" : "xl:-right-16 2xl:-right-32"
            }`}
            style={
              {
                top: s.top,
                animationDuration: `${s.duration}s`,
                "--float-rot": `${s.rotate}deg`,
              } as React.CSSProperties
            }
          >
            <Image
              src={s.src}
              alt=""
              width={260}
              height={200}
              className="w-full object-contain drop-shadow-[0_16px_20px_rgba(22,20,15,0.25)]"
            />
          </div>
        ))}

        <div className="relative space-y-14">
          {menu.map((category) => {
            const groups = Array.from(
              new Set(category.items.map((i) => i.group).filter(Boolean))
            ) as string[];
            const ungrouped = category.items.filter((i) => !i.group);

            return (
              <CategorySection
                key={category.id}
                id={category.id}
                title={category.title}
                note={category.note}
              >
                {groups.length > 0 ? (
                  <>
                    {groups.map((group) => (
                      <div key={group}>
                        <p className="pt-4 text-xs font-bold uppercase tracking-[0.2em] text-(--color-ink)/40">
                          {group}
                        </p>
                        {category.items
                          .filter((i) => i.group === group)
                          .map((item) => (
                            <ItemRow key={item.id} item={item} />
                          ))}
                      </div>
                    ))}
                    {ungrouped.map((item) => (
                      <ItemRow key={item.id} item={item} />
                    ))}
                  </>
                ) : (
                  category.items.map((item) => <ItemRow key={item.id} item={item} />)
                )}
              </CategorySection>
            );
          })}
        </div>

        {extras.length > 0 && (
          <p className="relative mt-10 text-center text-sm text-(--color-ink)/50">
            {extras.map((e) => `${e.name} +${e.price}`).join(" · ")}
          </p>
        )}
      </div>
    </section>
  );
}

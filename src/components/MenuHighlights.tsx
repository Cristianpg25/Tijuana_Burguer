import { Flame } from "lucide-react";
import { Logo } from "@/components/Logo";
import { menu } from "@/lib/site-config";

export function MenuHighlights() {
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

        <div className="mt-16 space-y-16">
          {menu.map((category) => (
            <div key={category.id} id={category.id} className="scroll-mt-24">
              <h3 className="font-display text-xl font-bold uppercase tracking-wide text-(--color-teal)">
                {category.title}
              </h3>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {category.items.map((item) => (
                  <article
                    key={item.id}
                    className="group flex gap-4 rounded-2xl bg-white p-4 shadow-[0_2px_16px_rgba(22,20,15,0.06)] transition-shadow hover:shadow-[0_8px_28px_rgba(22,20,15,0.12)] sm:p-5"
                  >
                    <div className="relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-(--color-mustard) to-(--color-terracotta) text-(--color-cream-soft) sm:h-24 sm:w-24">
                      <Logo variant="mark" markClassName="h-9 w-12 opacity-90" />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-(--color-ink) sm:text-lg">
                          {item.name}
                        </h4>
                        <span className="whitespace-nowrap font-display text-base font-bold text-(--color-terracotta)">
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-(--color-ink)/65">
                        {item.description}
                      </p>
                      {(item.tag || item.spicy) && (
                        <div className="mt-auto flex flex-wrap gap-2 pt-3">
                          {item.tag && (
                            <span className="rounded-full bg-(--color-teal)/10 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-(--color-teal)">
                              {item.tag}
                            </span>
                          )}
                          {item.spicy && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-(--color-terracotta)/10 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-(--color-terracotta)">
                              <Flame size={11} /> Picante
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

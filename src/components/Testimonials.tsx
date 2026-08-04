import { Star } from "lucide-react";
import { testimonials } from "@/lib/site-config";

export function Testimonials() {
  return (
    <section className="bg-(--color-teal) py-24 text-(--color-cream-soft) sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-(--color-mustard)">
            Opiniones
          </span>
          <h2 className="font-display mt-3 text-3xl font-black uppercase tracking-tight sm:text-4xl">
            Lo que dice la gente
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex gap-0.5 text-(--color-mustard)">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < t.rating ? "currentColor" : "none"}
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-(--color-cream-soft)/85">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-5 text-sm font-bold text-(--color-cream-soft)">
                {t.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

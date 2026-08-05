"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { TopBar } from "@/components/TopBar";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/cn";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <TopBar />
      <header
        className={cn(
          "transition-colors duration-300",
          scrolled || open
            ? "bg-(--color-ink)/95 backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.15)]"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 sm:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 transition-opacity hover:opacity-85"
            onClick={() => setOpen(false)}
          >
            <BrandMark variant="icon" priority className="h-8 w-auto sm:h-9" />
            <span className="flex flex-col leading-none text-(--color-cream-soft)">
              <span className="font-display text-sm font-black tracking-tight sm:text-base">
                TIJUANA
              </span>
              <span className="font-display text-[0.5rem] font-medium tracking-[0.3em] text-(--color-mustard)">
                BURGER
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-semibold tracking-wide text-(--color-cream-soft)/85 transition-colors hover:text-(--color-mustard)"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href={siteConfig.phoneDeliveryHref}
              className="inline-flex items-center gap-2 rounded-full bg-(--color-mustard) px-4 py-2 text-sm font-bold text-(--color-ink) transition-colors hover:bg-(--color-mustard-light)"
            >
              <Phone size={14} /> Pedir Ahora
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-full text-(--color-cream-soft) md:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="border-t border-(--color-cream-soft)/10 bg-(--color-ink) px-5 pb-8 pt-4 md:hidden">
            <nav className="flex flex-col gap-1">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-semibold text-(--color-cream-soft) hover:bg-white/5"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={siteConfig.phoneDeliveryHref}
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-(--color-mustard) px-5 py-3 text-sm font-bold text-(--color-ink)"
              >
                <Phone size={15} /> Pedir Ahora
              </a>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { BrandMark } from "@/components/BrandMark";
import { cn } from "@/lib/cn";

const MIN_VISIBLE_MS = 1900;
const FADE_MS = 550;
const FALLBACK_MS = 4000;

export function Preloader() {
  const [hiding, setHiding] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const finish = () => {
      if (!cancelled) setHiding(true);
    };

    const minDelay = new Promise<void>((resolve) => {
      setTimeout(resolve, MIN_VISIBLE_MS);
    });
    const pageLoaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") {
        resolve();
      } else {
        window.addEventListener("load", () => resolve(), { once: true });
      }
    });

    Promise.all([minDelay, pageLoaded]).then(finish);
    const fallback = setTimeout(finish, FALLBACK_MS);

    return () => {
      cancelled = true;
      clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    if (!hiding) return;
    const t = setTimeout(() => setMounted(false), FADE_MS);
    return () => clearTimeout(t);
  }, [hiding]);

  useEffect(() => {
    document.body.style.overflow = mounted ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] grid place-items-center bg-(--color-ink) transition-opacity ease-out",
        hiding ? "pointer-events-none opacity-0" : "opacity-100"
      )}
      style={{ transitionDuration: `${FADE_MS}ms` }}
      aria-hidden={hiding}
    >
      <div className="w-36 animate-breathe sm:w-44">
        <BrandMark variant="full" priority className="h-auto w-full" />
      </div>
      <span className="sr-only">Cargando Tijuana Burger…</span>
    </div>
  );
}

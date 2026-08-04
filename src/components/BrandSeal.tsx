import { Logo } from "@/components/Logo";
import { cn } from "@/lib/cn";

export function BrandSeal({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-square", className)}>
      <svg viewBox="0 0 200 200" className="h-full w-full animate-spin-slow">
        <defs>
          <path
            id="seal-circle"
            d="M 100, 100 m -78, 0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
          />
        </defs>
        <circle
          cx="100"
          cy="100"
          r="96"
          fill="none"
          stroke="var(--color-mustard)"
          strokeWidth="1.5"
          strokeDasharray="2 6"
        />
        <text
          fill="var(--color-cream-soft)"
          fontSize="12.5"
          letterSpacing="4"
          className="font-display font-semibold uppercase"
        >
          <textPath href="#seal-circle" startOffset="0%">
            Tijuana Burger · Local Único · Sabor Callejero ·
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="grid h-28 w-28 place-items-center rounded-full bg-(--color-mustard) text-(--color-ink) shadow-[0_10px_30px_rgba(0,0,0,0.35)] sm:h-32 sm:w-32">
          <Logo variant="mark" markClassName="h-12 w-16" />
        </div>
      </div>
    </div>
  );
}

import { cn } from "@/lib/cn";

function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 14c0-4.5 8-7 12-7s12 2.5 12 7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <line
        x1="4"
        y1="17.5"
        x2="44"
        y2="17.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <line
        x1="5.5"
        y1="23"
        x2="42.5"
        y2="23"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M5 28.5h38"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M8 28.5c0 4 6.5 6.5 16 6.5s16-2.5 16-6.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({
  className,
  markClassName,
  variant = "full",
}: {
  className?: string;
  markClassName?: string;
  variant?: "full" | "mark";
}) {
  if (variant === "mark") {
    return <LogoMark className={cn("h-8 w-10", markClassName)} />;
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={cn("h-8 w-10 shrink-0", markClassName)} />
      <span className="flex flex-col leading-none">
        <span className="font-display font-black tracking-tight text-[1.35rem] leading-[0.85]">
          TIJUANA
        </span>
        <span className="font-display font-medium text-[0.6rem] tracking-[0.45em] pl-px">
          BURGER
        </span>
      </span>
    </span>
  );
}

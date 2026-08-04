import Image from "next/image";
import { cn } from "@/lib/cn";

export function BrandMark({
  variant = "full",
  className,
  priority,
}: {
  variant?: "full" | "icon";
  className?: string;
  priority?: boolean;
}) {
  if (variant === "icon") {
    return (
      <Image
        src="/brand/logo-icon.png"
        alt="Tijuana Burger"
        width={464}
        height={475}
        priority={priority}
        className={cn("h-auto w-full object-contain", className)}
      />
    );
  }

  return (
    <Image
      src="/brand/logo-full.png"
      alt="Tijuana Burger"
      width={1012}
      height={774}
      priority={priority}
      className={cn("h-auto w-full object-contain", className)}
    />
  );
}

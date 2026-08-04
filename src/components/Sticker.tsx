import Image from "next/image";
import { cn } from "@/lib/cn";

export function Sticker({
  src,
  alt,
  size = 180,
  className,
  rotate = -8,
  duration = 6,
  delay = 0,
}: {
  src: string;
  alt: string;
  size?: number;
  className?: string;
  rotate?: number;
  duration?: number;
  delay?: number;
}) {
  return (
    <div
      className={cn("animate-float-slow drop-shadow-[0_16px_24px_rgba(22,20,15,0.28)]", className)}
      style={
        {
          width: size,
          height: size,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
          "--float-rot": `${rotate}deg`,
        } as React.CSSProperties
      }
    >
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        className="h-full w-full object-contain"
      />
    </div>
  );
}

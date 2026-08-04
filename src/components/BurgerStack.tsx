"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

type Layer = {
  key: string;
  render: () => React.ReactNode;
  fromX: number;
  fromY: number;
  fromRot: number;
  floatDuration: number;
  floatDelay: number;
  overlap?: string;
};

function TopBun() {
  return (
    <svg viewBox="0 0 260 96" className="w-full drop-shadow-[0_10px_14px_rgba(22,20,15,0.18)]">
      <path
        d="M8 92C8 42 52 8 130 8s122 34 122 84z"
        fill="var(--color-mustard)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
      {[62, 95, 130, 165, 198].map((cx, i) => (
        <ellipse
          key={cx}
          cx={cx}
          cy={i % 2 === 0 ? 34 : 26}
          rx="5.5"
          ry="3.2"
          fill="var(--color-cream-soft)"
          stroke="var(--color-ink)"
          strokeWidth="1.4"
        />
      ))}
    </svg>
  );
}

function Lettuce() {
  return (
    <svg viewBox="0 0 260 40" className="w-full">
      <path
        d="M4 18c8-14 18-14 26-4 8-12 20-12 28-2 8-13 22-13 30-2 8-12 20-12 28-1 8-12 20-12 28-1 8-12 20-12 28-1 8-12 20-12 28-1 8-12 18-12 24-2v22H4z"
        fill="#4f7a3d"
        stroke="var(--color-ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Tomato() {
  return (
    <svg viewBox="0 0 260 30" className="w-full">
      {[26, 78, 130, 182, 226].map((cx) => (
        <g key={cx}>
          <circle
            cx={cx}
            cy="15"
            r="13"
            fill="var(--color-terracotta)"
            stroke="var(--color-ink)"
            strokeWidth="2.6"
          />
          <circle cx={cx} cy="15" r="5.5" fill="#e08a54" opacity="0.9" />
        </g>
      ))}
    </svg>
  );
}

function Cheese() {
  return (
    <svg viewBox="0 0 260 40" className="w-full">
      <path
        d="M14 4h232l6 10-14 22H8L4 14z"
        fill="var(--color-mustard-light)"
        stroke="var(--color-ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Patty() {
  return (
    <svg viewBox="0 0 260 54" className="w-full">
      <rect
        x="6"
        y="6"
        width="248"
        height="42"
        rx="21"
        fill="var(--color-ink-soft)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
      {[40, 80, 120, 160, 200].map((x) => (
        <line
          key={x}
          x1={x}
          y1="18"
          x2={x + 20}
          y2="18"
          stroke="var(--color-terracotta)"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.85"
        />
      ))}
      {[24, 64, 104, 144, 184, 220].map((x) => (
        <line
          key={x}
          x1={x}
          y1="34"
          x2={x + 20}
          y2="34"
          stroke="var(--color-terracotta)"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.85"
        />
      ))}
    </svg>
  );
}

function BottomBun() {
  return (
    <svg viewBox="0 0 260 56" className="w-full drop-shadow-[0_14px_16px_rgba(22,20,15,0.22)]">
      <path
        d="M10 8h240c0 26-18 44-40 44H50C28 52 10 34 10 8z"
        fill="var(--color-mustard-dark)"
        stroke="var(--color-ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const layers: Layer[] = [
  { key: "top-bun", render: TopBun, fromX: -60, fromY: -50, fromRot: -14, floatDuration: 6.5, floatDelay: 0 },
  { key: "lettuce", render: Lettuce, fromX: 70, fromY: -30, fromRot: 10, floatDuration: 5.5, floatDelay: 0.3, overlap: "-mt-2" },
  { key: "tomato", render: Tomato, fromX: -80, fromY: -20, fromRot: -8, floatDuration: 6, floatDelay: 0.15, overlap: "-mt-1" },
  { key: "cheese", render: Cheese, fromX: 60, fromY: 30, fromRot: 12, floatDuration: 5, floatDelay: 0.45, overlap: "-mt-2" },
  { key: "patty", render: Patty, fromX: -70, fromY: 40, fromRot: -10, floatDuration: 6.8, floatDelay: 0.2, overlap: "-mt-1" },
  { key: "bottom-bun", render: BottomBun, fromX: 0, fromY: 60, fromRot: 6, floatDuration: 7, floatDelay: 0.35, overlap: "-mt-1" },
];

export function BurgerStack({ className }: { className?: string }) {
  return (
    <div className={cn("relative mx-auto w-64 sm:w-80 md:w-[360px]", className)}>
      <div
        className="pointer-events-none absolute inset-x-6 bottom-2 h-10 rounded-full bg-(--color-ink)/20 blur-xl"
        aria-hidden="true"
      />
      <div className="relative flex flex-col">
        {layers.map((layer, i) => (
          <motion.div
            key={layer.key}
            className={cn("relative", layer.overlap)}
            style={{ zIndex: layers.length - i }}
            initial={{ opacity: 0, x: layer.fromX, y: layer.fromY, rotate: layer.fromRot }}
            whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.8,
              delay: i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div
              className="animate-float-slow"
              style={
                {
                  animationDuration: `${layer.floatDuration}s`,
                  animationDelay: `${layer.floatDelay}s`,
                  "--float-rot": `${i % 2 === 0 ? 1 : -1}deg`,
                } as React.CSSProperties
              }
            >
              <layer.render />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost";
  className?: string;
  strength?: number;
};

/**
 * Magnetic CTA: the button eases toward the cursor, glows on hover and emits a
 * soft ripple on click. Springs keep every movement buttery.
 */
export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "solid",
  className,
  strength = 0.35,
}: Props) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>(
    []
  );

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 180, damping: 15, mass: 0.4 });
  const y = useSpring(my, { stiffness: 180, damping: 15, mass: 0.4 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    mx.set(relX * strength);
    my.set(relY * strength);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const handleClick = (e: React.MouseEvent) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const id = Date.now();
      setRipples((r) => [
        ...r,
        { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
      ]);
      setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 700);
    }
    onClick?.();
  };

  const base = cn(
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-4 text-sm font-semibold tracking-wide transition-colors duration-500",
    variant === "solid"
      ? "bg-gradient-to-r from-primary to-secondary text-ink shadow-[0_18px_50px_-16px_rgba(217,119,6,0.7)] hover:shadow-[0_24px_70px_-14px_rgba(245,158,11,0.85)]"
      : "border border-white/20 text-white hover:border-accent/70 hover:text-accent",
    className
  );

  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {/* glow sweep */}
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-expo group-hover:translate-x-full" />
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50"
          style={{
            left: r.x,
            top: r.y,
            animation: "ripple 0.7s ease-out forwards",
          }}
        />
      ))}
      <style jsx>{`
        @keyframes ripple {
          to {
            transform: translate(-50%, -50%) scale(60);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );

  const motionProps = {
    ref,
    style: { x, y },
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    onClick: handleClick,
    "data-cursor": "focus",
    className: base,
  } as const;

  if (href) {
    return (
      <motion.a href={href} {...motionProps}>
        {inner}
      </motion.a>
    );
  }
  return (
    <motion.button type="button" {...motionProps}>
      {inner}
    </motion.button>
  );
}

"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Custom mouse-follow cursor: a small dot with a lagging ring that grows and
 * softens over interactive elements ([data-cursor="focus"] or links/buttons).
 * Hidden entirely on touch devices, where the native cursor returns.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [focused, setFocused] = useState(false);
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });
  const dotX = useSpring(x, { stiffness: 700, damping: 40 });
  const dotY = useSpring(y, { stiffness: 700, damping: 40 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as HTMLElement;
      const interactive = el.closest(
        'a, button, [data-cursor="focus"], input, textarea'
      );
      setFocused(Boolean(interactive));
    };
    const dn = () => setDown(true);
    const up = () => setDown(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", dn);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", dn);
      window.removeEventListener("mouseup", up);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="absolute left-0 top-0"
      >
        <motion.div
          animate={{
            width: focused ? 64 : 34,
            height: focused ? 64 : 34,
            opacity: focused ? 0.9 : 0.5,
            borderColor: focused
              ? "rgba(255,183,3,0.9)"
              : "rgba(255,255,255,0.5)",
            scale: down ? 0.85 : 1,
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border"
          style={{ mixBlendMode: "difference" }}
        />
      </motion.div>
      <motion.div
        style={{ x: dotX, y: dotY }}
        className="absolute left-0 top-0"
      >
        <motion.div
          animate={{ scale: focused ? 0 : 1 }}
          transition={{ duration: 0.3 }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
          style={{ width: 7, height: 7 }}
        />
      </motion.div>
    </div>
  );
}

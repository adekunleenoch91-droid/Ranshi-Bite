"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;
const WORDS = ["Fresh", "Bold", "Crafted", "Ranchi Bite"];

/**
 * Cinematic loading screen: a rotating word ritual, an animated 0→100 counter
 * and a progress rail, then the whole overlay lifts away behind a blur wipe.
 * Locks scroll while active.
 */
export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    document.documentElement.classList.add("lenis-stopped");
    document.body.style.overflow = "hidden";

    let current = 0;
    const tick = () => {
      // snappy ease toward 100 — the loader is a quick flourish, not a wait
      const step = Math.max(3, (100 - current) * 0.22) + Math.random() * 4;
      current = Math.min(100, current + step);
      setProgress(current);
      if (current < 100) {
        timer = window.setTimeout(tick, 55);
      } else {
        window.setTimeout(() => setDone(true), 240);
      }
    };
    let timer = window.setTimeout(tick, 120);

    const wordTimer = window.setInterval(
      () => setWordIndex((i) => (i + 1) % WORDS.length),
      300
    );

    return () => {
      window.clearTimeout(timer);
      window.clearInterval(wordTimer);
    };
  }, []);

  useEffect(() => {
    if (done) {
      const t = window.setTimeout(() => {
        document.documentElement.classList.remove("lenis-stopped");
        document.body.style.overflow = "";
      }, 900);
      return () => window.clearTimeout(t);
    }
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-ink"
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            filter: "blur(14px)",
          }}
          transition={{ duration: 1, ease: EASE }}
        >
          {/* ambient glow */}
          <div className="pointer-events-none absolute inset-0 opacity-60">
            <div className="absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[120px]" />
          </div>

          <div className="relative flex flex-col items-center gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="flex items-center gap-3"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-lg">
                🔥
              </span>
              <span className="font-display text-2xl font-semibold tracking-tight">
                Ranchi <span className="text-gradient">Bite</span>
              </span>
            </motion.div>

            <div className="h-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={wordIndex}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.42, ease: EASE }}
                  className="eyebrow text-cream/70"
                >
                  {WORDS[wordIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* progress rail */}
            <div className="relative h-px w-56 overflow-hidden bg-white/10">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-accent"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="font-display text-6xl font-semibold tabular-nums tracking-tight text-white/90">
              {Math.round(progress)}
              <span className="text-accent">%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

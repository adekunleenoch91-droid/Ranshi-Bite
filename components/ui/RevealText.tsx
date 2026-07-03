"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

type Props = {
  text: string;
  className?: string;
  /** stagger unit */
  as?: "word" | "char";
  delay?: number;
  once?: boolean;
  /** apply the amber gradient to each text glyph (clips correctly per-span) */
  gradient?: boolean;
};

/**
 * Split-text reveal. Each word (or character) rises from a masked baseline with
 * a soft blur clearing — the signature "letters reveal individually" motion.
 *
 * Trigger note: we observe the *container* (which is never transformed) with
 * useInView and drive the children from that boolean. Observing the individual
 * glyph spans would fail — they start translated out of their overflow-hidden
 * mask, so an IntersectionObserver sees zero area and never fires.
 *
 * Gradient note: the clip is applied to the inner text-bearing spans, never a
 * wrapper — background-clip:text needs text on the same element.
 */
export default function RevealText({
  text,
  className,
  as = "word",
  delay = 0,
  once = true,
  gradient = false,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once, margin: "-8% 0px" });
  const words = text.split(" ");
  const grad = gradient ? "text-gradient" : "";

  const show = (i: number) => ({
    y: inView ? "0%" : "110%",
    opacity: inView ? 1 : 0,
    filter: inView ? "blur(0px)" : "blur(8px)",
    transition: {
      duration: as === "char" ? 0.9 : 1,
      ease: EASE,
      delay: delay + i * (as === "char" ? 0.03 : 0.075),
    },
  });

  let counter = 0;

  return (
    <span ref={ref} className={cn("inline", className)}>
      {words.map((word, wi) => (
        <span
          key={`${word}-${wi}`}
          className="inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: "0.08em", marginBottom: "-0.08em" }}
        >
          {as === "char" ? (
            word.split("").map((ch, ci) => {
              const i = counter++;
              return (
                <motion.span
                  key={ci}
                  className={cn("inline-block", grad)}
                  initial={{ y: "110%", opacity: 0, filter: "blur(8px)" }}
                  animate={show(i)}
                >
                  {ch}
                </motion.span>
              );
            })
          ) : (
            <motion.span
              className={cn("inline-block", grad)}
              initial={{ y: "110%", opacity: 0, filter: "blur(10px)" }}
              animate={show(wi)}
            >
              {word}
            </motion.span>
          )}
          {wi < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

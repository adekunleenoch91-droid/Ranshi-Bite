"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SmartImage from "@/components/ui/SmartImage";
import RevealText from "@/components/ui/RevealText";
import { INGREDIENTS } from "@/lib/content";

/**
 * Pinned horizontal gallery. The section is tall; its inner rail is sticky and
 * translates on the X axis as you scroll vertically, so cards glide sideways —
 * a smooth, Lenis-friendly take on the classic Awwwards horizontal scroll.
 */
export default function Ingredients() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // translate the rail; last value tuned to reveal the final card + outro
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-82%"]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative h-[320vh] bg-ink">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
          <div className="flex items-end justify-between">
            <div>
              <p className="eyebrow mb-4 flex items-center gap-3 text-highlight">
                <span className="h-px w-8 bg-highlight/50" />
                Ingredients
              </p>
              <h2 className="font-display display-md max-w-xl text-white">
                <RevealText text="Real food starts with" />{" "}
                <RevealText text="real ingredients." delay={0.1} gradient />
              </h2>
            </div>
            <p className="hidden max-w-xs text-sm text-cream/60 md:block">
              Drag your scroll — every element of a Ranchi Bite wrap, sourced
              and prepped fresh.
            </p>
          </div>
        </div>

        {/* Rail */}
        <motion.div
          style={{ x }}
          className="mt-12 flex gap-6 pl-6 will-change-transform md:pl-10"
        >
          {INGREDIENTS.map((ing) => (
            <article
              key={ing.index}
              data-cursor="focus"
              className="group relative h-[52vh] w-[78vw] shrink-0 overflow-hidden rounded-[26px] border border-white/8 sm:w-[58vw] md:h-[58vh] md:w-[38vw] lg:w-[30vw]"
            >
              <div className="h-full w-full transition-transform duration-[1600ms] ease-expo group-hover:scale-[1.08] group-hover:rotate-[0.6deg]">
                <SmartImage id={ing.image} alt={ing.title} width={900} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <span className="absolute right-6 top-6 font-display text-5xl font-semibold text-white/25">
                {ing.index}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="font-display text-2xl font-semibold text-white">
                  {ing.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-cream/80">
                  {ing.copy}
                </p>
              </div>
            </article>
          ))}
        </motion.div>

        {/* progress rail */}
        <div className="mx-auto mt-10 h-px w-[86%] max-w-[1400px] overflow-hidden bg-white/10">
          <motion.div
            style={{ width: progress }}
            className="h-full bg-gradient-to-r from-primary to-accent"
          />
        </div>
      </div>
    </section>
  );
}

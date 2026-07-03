"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LuUtensilsCrossed, LuFlame, LuBike } from "react-icons/lu";
import SectionHeading from "@/components/ui/SectionHeading";
import { STEPS } from "@/lib/content";

const EASE = [0.16, 1, 0.3, 1] as const;
const ICONS = [LuUtensilsCrossed, LuFlame, LuBike];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionHeading
          eyebrow="How it works"
          title="From flame to"
          highlight="front door."
          align="center"
          className="mx-auto"
        />

        <div ref={ref} className="relative mt-20">
          {/* connecting line (desktop) */}
          <div className="absolute left-0 right-0 top-[54px] mx-auto hidden h-px w-[75%] bg-white/10 md:block">
            <motion.div
              style={{ width: lineWidth }}
              className="h-full bg-gradient-to-r from-primary via-secondary to-accent"
            />
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {STEPS.map((step, i) => {
              const Icon = ICONS[i];
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 60, rotateX: 12 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, margin: "-12% 0px" }}
                  transition={{ duration: 0.9, ease: EASE, delay: i * 0.15 }}
                  data-cursor="focus"
                  className="group relative flex flex-col items-center text-center [transform-style:preserve-3d]"
                >
                  <div className="relative z-10 grid h-28 w-28 place-items-center rounded-[28px] border border-white/10 bg-ink-soft transition-all duration-500 ease-expo group-hover:-translate-y-2 group-hover:border-primary/50 group-hover:shadow-[0_30px_60px_-25px_rgba(217,119,6,0.7)]">
                    <Icon className="text-3xl text-accent transition-transform duration-500 group-hover:scale-110" />
                    <span className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary text-xs font-bold text-ink">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/70">
                    {step.copy}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

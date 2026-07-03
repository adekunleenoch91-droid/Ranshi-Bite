"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SmartImage from "@/components/ui/SmartImage";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import { IMAGES } from "@/lib/content";

const STATS = [
  { to: 12, suffix: "+", label: "Years perfecting the flame" },
  { to: 500000, suffix: "+", label: "Wraps served with pride" },
  { to: 100, suffix: "%", label: "Fresh ingredients, daily" },
];

export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const smallY = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);

  return (
    <section id="story" ref={ref} className="relative bg-ink-soft py-24 md:py-36">
      {/* background shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-6 md:grid-cols-2 md:px-10">
        {/* Image collage */}
        <div className="relative">
          <motion.div
            style={{ y: imgY }}
            className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/8"
          >
            <SmartImage
              id={IMAGES.storyInterior}
              alt="The warm, premium interior of Ranchi Bite"
              width={1000}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          </motion.div>

          <motion.div
            style={{ y: smallY }}
            className="absolute -bottom-10 -right-6 hidden aspect-square w-44 overflow-hidden rounded-3xl border border-white/10 shadow-2xl sm:block md:w-56"
          >
            <SmartImage
              id={IMAGES.storyChef}
              alt="A Ranchi Bite chef at the grill"
              width={600}
            />
          </motion.div>

          <div className="absolute -left-4 top-8 hidden rounded-2xl glass px-5 py-4 md:block">
            <p className="font-display text-3xl font-semibold text-gradient">4.9★</p>
            <p className="text-xs text-cream/70">2,140+ reviews</p>
          </div>
        </div>

        {/* Text */}
        <div>
          <SectionHeading
            eyebrow="Our Story"
            title="A little obsession"
            highlight="with doing it right."
          />
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-lg text-cream/80">
              Ranchi Bite began with a single rotating spit and a stubborn
              belief: that fast food could taste hand-crafted. We marinate for
              twenty-four hours, grill over real flame and refuse to cut a
              corner your tastebuds would notice.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-4 max-w-lg text-cream/60">
              Today that obsession lives in every wrap we fold — bold, fresh and
              unmistakably ours.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-3 gap-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={0.1 * i} direction="up">
                <div className="border-t border-white/10 pt-5">
                  <p className="font-display text-3xl font-semibold text-white md:text-4xl">
                    <Counter to={s.to} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-xs leading-snug text-cream/60">
                    {s.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

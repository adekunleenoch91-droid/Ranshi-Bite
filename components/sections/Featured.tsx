"use client";

import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import SmartImage from "@/components/ui/SmartImage";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { FEATURES } from "@/lib/content";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Featured() {
  return (
    <section className="relative bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured"
            title="Fired to order,"
            highlight="never pre-made."
          />
          <Reveal delay={0.2} className="max-w-sm">
            <p className="text-cream/80">
              Three signatures our regulars keep coming back for — each shaved
              off the flame the moment you order.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {FEATURES.map((item, i) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 1, ease: EASE, delay: i * 0.12 }}
              className="group relative flex flex-col overflow-hidden rounded-[24px] border border-white/8 bg-ink-soft transition-all duration-500 ease-expo hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_40px_90px_-40px_rgba(217,119,6,0.6)]"
              data-cursor="focus"
            >
              {/* animated glow border */}
              <div className="pointer-events-none absolute inset-0 rounded-[24px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(120%_60%_at_50%_0%,rgba(255,183,3,0.18),transparent_60%)]" />

              <div className="relative h-72 overflow-hidden">
                <div className="h-full w-full transition-transform duration-[1400ms] ease-expo group-hover:scale-110">
                  <SmartImage id={item.image} alt={item.name} width={800} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink-soft via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full glass px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-highlight">
                  {item.tag}
                </span>
              </div>

              <div className="relative flex flex-1 flex-col p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {item.name}
                  </h3>
                  <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.12 }}
                    className="font-display text-xl font-semibold text-gradient"
                  >
                    {item.price}
                  </motion.span>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-cream/75">
                  {item.description}
                </p>
                <a
                  href="#menu"
                  data-cursor="focus"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-accent"
                >
                  Order this
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15 transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                    <FiArrowUpRight />
                  </span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { FiPlus } from "react-icons/fi";
import SmartImage from "@/components/ui/SmartImage";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { MENU } from "@/lib/content";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Menu() {
  return (
    <section id="menu" className="relative bg-ink-soft py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Signature Menu"
            title="Every wrap, a"
            highlight="little ceremony."
          />
          <MagneticButton href="#location" variant="ghost">
            Full Menu
          </MagneticButton>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MENU.map((item, i) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.1 }}
              data-cursor="focus"
              className="group relative flex flex-col overflow-hidden rounded-[24px] glass transition-all duration-500 ease-expo hover:-translate-y-1.5 hover:border-accent/40"
            >
              <div className="relative h-56 overflow-hidden">
                <div className="h-full w-full transition-transform duration-[1400ms] ease-expo group-hover:scale-[1.12]">
                  <SmartImage id={item.image} alt={item.name} width={700} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink-soft/90 via-ink-soft/10 to-transparent" />
                {item.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-primary to-secondary px-3 py-1 text-[0.62rem] font-bold uppercase tracking-widest text-ink">
                    {item.badge}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.name}
                  </h3>
                  <span className="font-display text-lg font-semibold text-accent">
                    {item.price}
                  </span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-cream/70">
                  {item.description}
                </p>

                {/* reveal-on-hover order row */}
                <div className="mt-5 grid grid-rows-[0fr] transition-all duration-500 ease-expo group-hover:grid-rows-[1fr]">
                  <div className="overflow-hidden">
                    <button
                      data-cursor="focus"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary py-3 text-sm font-semibold text-ink"
                    >
                      <FiPlus /> Add to order
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

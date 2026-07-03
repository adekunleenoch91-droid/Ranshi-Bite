"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiPlus } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { FAQS } from "@/lib/content";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative bg-ink py-24 md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 md:grid-cols-[0.8fr_1.2fr] md:px-10">
        <div className="md:sticky md:top-32 md:self-start">
          <SectionHeading
            eyebrow="FAQ"
            title="Good to"
            highlight="know."
          />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xs text-cream/70">
              Still curious? Message us any time — we love talking shawarma.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-white/10">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  data-cursor="focus"
                  className="flex w-full items-center justify-between gap-6 py-7 text-left"
                >
                  <span className="font-display text-lg font-medium text-white transition-colors md:text-xl">
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 135 : 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-lg text-accent"
                  >
                    <FiPlus />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-7 text-cream/70">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

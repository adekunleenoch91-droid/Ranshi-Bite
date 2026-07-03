"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import SmartImage from "@/components/ui/SmartImage";
import SectionHeading from "@/components/ui/SectionHeading";
import { IMAGES } from "@/lib/content";

const EASE = [0.16, 1, 0.3, 1] as const;

const SHOTS: { id: string; alt: string; span: string }[] = [
  { id: IMAGES.gallery1, alt: "Ranchi Bite dining room", span: "row-span-2" },
  { id: IMAGES.gallery3, alt: "Signature shawarma plated", span: "" },
  { id: IMAGES.gallery5, alt: "Fresh ingredient bowl", span: "" },
  { id: IMAGES.gallery2, alt: "Warm restaurant interior", span: "" },
  { id: IMAGES.gallery4, alt: "Golden hand-cut fries", span: "row-span-2" },
  { id: IMAGES.gallery6, alt: "Loaded shawarma wrap", span: "" },
  { id: IMAGES.gallery7, alt: "Grilled to order", span: "" },
  { id: IMAGES.gallery8, alt: "Guests enjoying a meal", span: "" },
];

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative bg-ink-soft py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionHeading
          eyebrow="Gallery"
          title="Come hungry."
          highlight="Leave in love."
        />

        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-4">
          {SHOTS.map((shot, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              data-cursor="focus"
              initial={{ opacity: 0, scale: 0.94, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.9, ease: EASE, delay: (i % 4) * 0.08 }}
              className={`group relative overflow-hidden rounded-[20px] border border-white/8 ${shot.span}`}
            >
              <div className="h-full w-full transition-transform duration-[1400ms] ease-expo group-hover:scale-110">
                <SmartImage id={shot.id} alt={shot.alt} width={800} />
              </div>
              <div className="absolute inset-0 bg-ink/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-4 left-4 translate-y-3 text-sm font-medium text-white opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100">
                {shot.alt}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[9000] flex items-center justify-center bg-ink/90 p-6 backdrop-blur-xl"
          >
            <button
              onClick={() => setActive(null)}
              data-cursor="focus"
              className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full border border-white/15 text-xl text-white transition-colors hover:border-accent hover:text-accent"
              aria-label="Close"
            >
              <FiX />
            </button>
            <motion.div
              initial={{ scale: 0.9, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-[24px] border border-white/10"
            >
              <SmartImage
                id={SHOTS[active].id}
                alt={SHOTS[active].alt}
                width={1600}
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

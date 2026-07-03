"use client";

import { PARTNERS } from "@/lib/content";

export default function Partners() {
  const loop = [...PARTNERS, ...PARTNERS];
  return (
    <section className="relative border-y border-white/5 bg-ink-soft py-12">
      <div className="mx-auto mb-8 max-w-[1400px] px-6 md:px-10">
        <p className="eyebrow text-center text-cream/50">
          Order us on your favourite app
        </p>
      </div>
      <div
        className="group relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
        }}
      >
        <div className="marquee flex w-max items-center gap-16 px-8">
          {loop.map((name, i) => (
            <span
              key={i}
              data-cursor="focus"
              className="font-display text-2xl font-semibold text-white/40 transition-colors duration-300 hover:text-accent md:text-3xl"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
      <style jsx>{`
        .marquee {
          animation: slide 32s linear infinite;
        }
        .group:hover .marquee {
          animation-play-state: paused;
        }
        @keyframes slide {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

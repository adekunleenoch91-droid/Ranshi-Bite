"use client";

import { FaStar, FaQuoteLeft } from "react-icons/fa";
import SmartImage from "@/components/ui/SmartImage";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS, type Testimonial } from "@/lib/content";

function Card({ t }: { t: Testimonial }) {
  return (
    <figure className="relative flex w-[86vw] shrink-0 flex-col gap-5 rounded-[24px] glass p-7 sm:w-[420px]">
      <FaQuoteLeft className="text-2xl text-primary/60" />
      <blockquote className="text-[1.02rem] leading-relaxed text-white/90">
        “{t.quote}”
      </blockquote>
      <div className="mt-auto flex items-center gap-4 border-t border-white/10 pt-5">
        <span className="h-12 w-12 overflow-hidden rounded-full">
          <SmartImage id={t.image} alt={t.name} width={120} />
        </span>
        <div>
          <figcaption className="font-semibold text-white">{t.name}</figcaption>
          <p className="text-xs text-cream/60">{t.role}</p>
        </div>
        <div className="ml-auto flex gap-0.5 text-accent">
          {Array.from({ length: 5 }).map((_, i) => (
            <FaStar key={i} className="text-xs" />
          ))}
        </div>
      </div>
    </figure>
  );
}

export default function Testimonials() {
  const loop = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section className="relative overflow-hidden bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionHeading
          eyebrow="Loved by locals"
          title="They came for the wrap,"
          highlight="they stayed for the ritual."
          align="center"
          className="mx-auto"
        />
      </div>

      <div
        className="group relative mt-16 flex flex-col gap-6"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="marquee flex w-max gap-6">
          {loop.map((t, i) => (
            <Card key={`a-${i}`} t={t} />
          ))}
        </div>
        <div className="marquee marquee--reverse flex w-max gap-6">
          {loop.map((t, i) => (
            <Card key={`b-${i}`} t={t} />
          ))}
        </div>
      </div>

      <style jsx>{`
        .marquee {
          animation: scroll 42s linear infinite;
        }
        .marquee--reverse {
          animation-direction: reverse;
          animation-duration: 52s;
        }
        .group:hover .marquee {
          animation-play-state: paused;
        }
        @keyframes scroll {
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

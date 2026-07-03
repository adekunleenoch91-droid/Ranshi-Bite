"use client";

import { FiClock, FiMapPin, FiPhone } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import SmartImage from "@/components/ui/SmartImage";
import { IMAGES } from "@/lib/content";

const HOURS = [
  { day: "Mon — Thu", time: "11:00 — 22:00" },
  { day: "Fri — Sat", time: "11:00 — 23:30" },
  { day: "Sunday", time: "12:00 — 22:00" },
];

export default function Location() {
  return (
    <section id="location" className="relative bg-ink-soft py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionHeading
          eyebrow="Visit us"
          title="Find the flame."
          highlight="Book a table."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          {/* Map */}
          <Reveal className="relative min-h-[380px] overflow-hidden rounded-[26px] border border-white/8">
            <iframe
              title="Ranchi Bite location map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=3.4200%2C6.4200%2C3.4700%2C6.4600&layer=mapnik&marker=6.4400%2C3.4450"
              className="h-full w-full min-h-[380px] grayscale-[0.3] invert-[0.9] hue-rotate-[180deg]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
          </Reveal>

          {/* Info card */}
          <div className="flex flex-col gap-6">
            <Reveal className="relative h-44 overflow-hidden rounded-[26px] border border-white/8">
              <SmartImage
                id={IMAGES.locationInterior}
                alt="Ranchi Bite storefront"
                width={900}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
              <p className="absolute bottom-5 left-6 font-display text-2xl font-semibold">
                Ranchi Bite · Lekki
              </p>
            </Reveal>

            <Reveal delay={0.1} className="flex flex-1 flex-col gap-5 rounded-[26px] glass p-7">
              <div className="flex items-start gap-4">
                <FiMapPin className="mt-1 shrink-0 text-lg text-accent" />
                <p className="text-sm text-cream/85">
                  18 Flame Street, Lekki Phase 1, Lagos, Nigeria
                </p>
              </div>
              <div className="flex items-start gap-4">
                <FiPhone className="mt-1 shrink-0 text-lg text-accent" />
                <p className="text-sm text-cream/85">+234 800 000 0000</p>
              </div>
              <div className="flex items-start gap-4">
                <FiClock className="mt-1 shrink-0 text-lg text-accent" />
                <ul className="flex-1 space-y-1.5 text-sm text-cream/85">
                  {HOURS.map((h) => (
                    <li key={h.day} className="flex justify-between gap-4">
                      <span className="text-cream/60">{h.day}</span>
                      <span>{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <MagneticButton href="#top" className="mt-2 w-full">
                Reserve a Table
              </MagneticButton>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

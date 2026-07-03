"use client";

import { useState } from "react";
import { FaInstagram, FaTiktok, FaXTwitter, FaFacebookF } from "react-icons/fa6";
import { FiArrowRight } from "react-icons/fi";
import RevealText from "@/components/ui/RevealText";
import MagneticButton from "@/components/ui/MagneticButton";
import { NAV_LINKS } from "@/lib/content";

const SOCIALS = [
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaTiktok, label: "TikTok" },
  { icon: FaXTwitter, label: "X" },
  { icon: FaFacebookF, label: "Facebook" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="relative overflow-hidden bg-ink pt-24">
      {/* Big CTA */}
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="relative overflow-hidden rounded-[32px] border border-white/8 bg-gradient-to-br from-ink-soft to-ink px-8 py-16 text-center md:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_120%_at_50%_0%,rgba(217,119,6,0.28),transparent_60%)]" />
          <p className="eyebrow relative text-highlight">Hungry yet?</p>
          <h2 className="relative mx-auto mt-5 max-w-3xl font-display display-lg text-white">
            <RevealText text="Your next favourite meal" />{" "}
            <RevealText text="is one tap away." delay={0.1} gradient />
          </h2>
          <div className="relative mt-10 flex flex-wrap justify-center gap-4">
            <MagneticButton href="#menu">
              Order Now <FiArrowRight />
            </MagneticButton>
            <MagneticButton href="#location" variant="ghost">
              Find Us
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Columns */}
      <div className="mx-auto mt-20 grid max-w-[1400px] gap-12 px-6 md:grid-cols-[1.4fr_1fr_1.4fr] md:px-10">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary to-accent">
              🔥
            </span>
            <span className="font-display text-lg font-semibold">
              Ranchi <span className="text-gradient">Bite</span>
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
            Premium shawarma, crafted fresh and wrapped with passion. Real
            flame, real ingredients, real flavour — every single day.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href="#top"
                aria-label={s.label}
                data-cursor="focus"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-cream/70 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
              >
                <s.icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow text-cream/50">Explore</p>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-cursor="focus"
                  className="text-cream/75 transition-colors hover:text-accent"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-cream/50">Newsletter</p>
          <p className="mt-5 text-sm text-cream/60">
            Fresh drops, secret specials and the odd free wrap.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email) setSent(true);
            }}
            className="mt-5 flex items-center gap-2 rounded-full border border-white/12 bg-white/5 p-1.5 pl-5 focus-within:border-accent/60"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={sent ? "You're on the list 🔥" : "you@email.com"}
              className="flex-1 bg-transparent text-sm text-white placeholder:text-cream/40 focus:outline-none"
            />
            <button
              type="submit"
              data-cursor="focus"
              aria-label="Subscribe"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-r from-primary to-secondary text-ink"
            >
              <FiArrowRight />
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-[1400px] flex-col items-center justify-between gap-4 border-t border-white/8 px-6 py-8 text-xs text-cream/40 md:flex-row md:px-10">
        <p>© {new Date().getFullYear()} Ranchi Bite. Crafted with fire.</p>
        <div className="flex gap-6">
          <a href="#top" data-cursor="focus" className="hover:text-cream">
            Privacy
          </a>
          <a href="#top" data-cursor="focus" className="hover:text-cream">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenuAlt4, HiX } from "react-icons/hi";
import { NAV_LINKS } from "@/lib/content";
import { cn } from "@/lib/utils";
import Lenis from "lenis";

const EASE = [0.16, 1, 0.3, 1] as const;

function scrollTo(href: string) {
  const el = document.querySelector(href);
  if (!el) return;
  const lenis = (window as unknown as { lenis?: Lenis }).lenis;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -20, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    // let the menu close before scrolling
    setTimeout(() => scrollTo(href), open ? 250 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0, filter: "blur(6px)" }}
        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 1, ease: EASE, delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-[500]"
      >
        <div
          className={cn(
            "transition-all duration-700 ease-expo",
            solid
              ? "border-b border-white/10 bg-ink/85 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md"
              : "border-b border-transparent bg-transparent backdrop-blur-0"
          )}
        >
          <nav
            className={cn(
              "mx-auto flex max-w-[1400px] items-center justify-between px-6 transition-all duration-700 ease-expo md:px-10",
              solid ? "py-3.5" : "py-5"
            )}
          >
            {/* Logo */}
            <button
              onClick={() => go("#top")}
              data-cursor="focus"
              className="flex items-center gap-2.5"
              aria-label="Ranchi Bite home"
            >
              <motion.span
                initial={{ scale: 0, rotate: -40 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
                className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-sm"
              >
                🔥
              </motion.span>
              <span className="font-display text-lg font-semibold tracking-tight">
                Ranchi <span className="text-gradient">Bite</span>
              </span>
            </button>

            {/* Links */}
            <div className="hidden items-center gap-9 md:flex">
              {NAV_LINKS.map((l) => (
                <button
                  key={l.href}
                  onClick={() => go(l.href)}
                  data-cursor="focus"
                  className="group relative text-sm font-medium text-cream/85 transition-colors hover:text-white"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-500 ease-expo group-hover:w-full" />
                </button>
              ))}
            </div>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => go("#menu")}
                data-cursor="focus"
                className="relative hidden overflow-hidden rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-2.5 text-sm font-semibold text-ink shadow-[0_10px_30px_-10px_rgba(217,119,6,0.8)] transition-shadow hover:shadow-[0_16px_44px_-8px_rgba(245,158,11,0.9)] md:inline-flex"
              >
                Order Now
              </button>
              <button
                onClick={() => setOpen((v) => !v)}
                data-cursor="focus"
                aria-label="Toggle menu"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-xl text-white md:hidden"
              >
                {open ? <HiX /> : <HiOutlineMenuAlt4 />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[490] flex flex-col justify-center gap-2 bg-ink/95 px-8 backdrop-blur-2xl md:hidden"
          >
            {NAV_LINKS.map((l, i) => (
              <motion.button
                key={l.href}
                onClick={() => go(l.href)}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ delay: 0.08 * i, duration: 0.6, ease: EASE }}
                className="border-b border-white/10 py-5 text-left font-display text-4xl font-semibold tracking-tight"
              >
                {l.label}
              </motion.button>
            ))}
            <motion.button
              onClick={() => go("#menu")}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6, ease: EASE }}
              className="mt-8 rounded-full bg-gradient-to-r from-primary to-secondary py-4 text-center font-semibold text-ink"
            >
              Order Now
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FiArrowRight, FiArrowDown } from "react-icons/fi";
import SmartImage from "@/components/ui/SmartImage";
import MagneticButton from "@/components/ui/MagneticButton";
import { IMAGES } from "@/lib/content";

const EASE = [0.16, 1, 0.3, 1] as const;

const HEADLINE_TOP = "Crafted Fresh.";
const HEADLINE_BOTTOM = "Wrapped with Passion.";

function Line({
  text,
  delay,
  gradient = false,
}: {
  text: string;
  delay: number;
  gradient?: boolean;
}) {
  return (
    <span className="block overflow-hidden">
      <span className="flex flex-wrap">
        {text.split("").map((ch, i) => (
          <motion.span
            key={i}
            initial={{ y: "115%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 1.1,
              ease: EASE,
              delay: delay + i * 0.032,
            }}
            className={gradient ? "inline-block text-gradient" : "inline-block"}
            style={{ whiteSpace: ch === " " ? "pre" : "normal" }}
          >
            {ch === " " ? " " : ch}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Scroll parallax
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  // Mouse depth
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const depthX = useSpring(mvX, { stiffness: 60, damping: 18 });
  const depthY = useSpring(mvY, { stiffness: 60, damping: 18 });

  const onMouse = (e: React.MouseEvent) => {
    const { innerWidth, innerHeight } = window;
    mvX.set((e.clientX / innerWidth - 0.5) * 28);
    mvY.set((e.clientY / innerHeight - 0.5) * 28);
  };

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMouse}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden"
    >
      {/* Background image with scroll + mouse parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.div style={{ x: depthX, y: depthY }} className="absolute -inset-[4%]">
          <SmartImage
            id={IMAGES.heroWrap}
            alt="Flame-grilled shawarma being sliced fresh at Ranchi Bite"
            width={2200}
            priority
            className="h-full w-full"
          />
        </motion.div>
      </motion.div>

      {/* Gradients / overlay */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink"
      />
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_120%,rgba(217,119,6,0.35),transparent_60%)]" />

      {/* Content */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-24 md:px-10 md:pb-28"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.6 }}
          className="eyebrow mb-6 flex items-center gap-3 text-highlight"
        >
          <span className="h-px w-10 bg-highlight/60" />
          Premium Shawarma · Made Fresh Daily
        </motion.p>

        <h1 className="font-display display-hero text-white">
          <Line text={HEADLINE_TOP} delay={0.55} />
          <Line text={HEADLINE_BOTTOM} delay={0.85} gradient />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: EASE, delay: 1.15 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-cream md:text-lg"
        >
          Premium shawarma made fresh every day using authentic ingredients,
          bold flavours and unforgettable taste.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.35 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton href="#menu">
            Order Now <FiArrowRight className="transition-transform group-hover:translate-x-1" />
          </MagneticButton>
          <MagneticButton href="#menu" variant="ghost">
            View Menu
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-cream/60">
          <span className="text-[0.6rem] uppercase tracking-[0.3em]">Scroll</span>
          <FiArrowDown className="animate-bounce-soft" />
        </div>
      </motion.div>
    </section>
  );
}

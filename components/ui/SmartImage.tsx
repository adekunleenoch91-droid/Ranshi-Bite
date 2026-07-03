"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ux } from "@/lib/utils";

type Props = {
  /** Unsplash photo id, e.g. "photo-1529006557810-274b9b2fc783" */
  id: string;
  alt: string;
  className?: string;
  /** delivery width for the CDN */
  width?: number;
  quality?: number;
  priority?: boolean;
  sizes?: string;
};

/**
 * Resilient food image. Loads authentic Unsplash photography directly from the
 * Unsplash CDN (auto webp/avif + resize = optimized, no server round-trip),
 * fading in on load. If a source ever fails, it degrades to an on-brand
 * gradient tile instead of a broken-image icon — the layout always looks
 * intentional and premium.
 */
export default function SmartImage({
  id,
  alt,
  className,
  width = 1400,
  quality = 80,
  priority = false,
  sizes,
}: Props) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <span
      className={cn(
        "relative block h-full w-full overflow-hidden bg-ink-soft",
        className
      )}
    >
      {/* Branded shimmer / fallback layer */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 transition-opacity duration-700",
          loaded && !failed ? "opacity-0" : "opacity-100"
        )}
        style={{
          background:
            "radial-gradient(120% 120% at 30% 20%, #2a1c0c 0%, #181818 55%, #111111 100%)",
        }}
      >
        {failed && (
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
            <span className="text-2xl">🔥</span>
            <span className="eyebrow text-highlight/70">Ranchi Bite</span>
          </span>
        )}
      </span>

      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={ux(id, { w: width, q: quality })}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          sizes={sizes}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "h-full w-full object-cover transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
            loaded ? "scale-100 opacity-100" : "scale-105 opacity-0"
          )}
        />
      )}
    </span>
  );
}

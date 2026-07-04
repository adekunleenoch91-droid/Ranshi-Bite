"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ux } from "@/lib/utils";

type Props = {
  /** Local asset path ("/images/...") or an Unsplash photo id */
  id: string;
  alt: string;
  className?: string;
  /** delivery width when the source is a remote CDN id */
  width?: number;
  quality?: number;
  priority?: boolean;
  sizes?: string;
  /** CSS object-position for the cover crop, e.g. "center right" */
  position?: string;
};

/**
 * Resilient food image. Self-hosted assets (paths starting with "/") are served
 * same-origin as pre-optimised WebP — guaranteed to load and fast. Any remote
 * Unsplash id is delivered via its CDN. Images fade in on load, and if a source
 * ever fails they degrade to an on-brand gradient tile instead of a broken
 * icon — the layout always looks intentional and premium.
 */
export default function SmartImage({
  id,
  alt,
  className,
  width = 1400,
  quality = 80,
  priority = false,
  sizes,
  position,
}: Props) {
  const src = id.startsWith("/") ? id : ux(id, { w: width, q: quality });
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  // A preloaded/cached image can finish before React attaches onLoad, leaving
  // it stuck invisible. Reconcile with the element's actual state on mount.
  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete) {
      if (img.naturalWidth > 0) setLoaded(true);
      else setFailed(true);
    }
  }, []);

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
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          sizes={sizes}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={position ? { objectPosition: position } : undefined}
          className={cn(
            "h-full w-full object-cover transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
            loaded ? "scale-100 opacity-100" : "scale-105 opacity-0"
          )}
        />
      )}
    </span>
  );
}

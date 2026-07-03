import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes without conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Build an optimized Unsplash delivery URL. Unsplash serves resized,
 * auto-format (webp/avif) images from its own CDN, so we get optimization
 * without depending on a server-side fetch.
 */
export function ux(
  id: string,
  { w = 1600, q = 80, ar }: { w?: number; q?: number; ar?: string } = {}
) {
  const params = new URLSearchParams({
    auto: "format",
    fit: "crop",
    w: String(w),
    q: String(q),
  });
  if (ar) params.set("ar", ar);
  return `https://images.unsplash.com/${id}?${params.toString()}`;
}

# Ranchi Bite — Premium Shawarma

An ultra-premium, immersive marketing site for the shawarma brand **Ranchi Bite**.
Built to feel like an Awwwards-calibre experience: cinematic motion, buttery
smooth scrolling, split-text reveals, magnetic buttons and a warm, dark-luxury
palette inspired by flame-grilled shawarma.

> _Crafted Fresh. Wrapped with Passion._

## ✨ Highlights

- **Cinematic hero** — background zoom + scroll parallax, mouse-driven depth,
  character-by-character headline reveal, animated scroll indicator.
- **Smooth scrolling** with [Lenis](https://github.com/darkroomengineering/lenis)
  and a long, expensive easing curve.
- **Signature motion** — split-text word/character reveals, blur/mask reveals,
  fade-ups, animated counters, a scroll-driven **horizontal ingredients gallery**,
  infinite testimonial + partner marquees, an accordion FAQ and a lightbox gallery.
- **Custom cursor** (mouse-follow dot + lagging ring) and **magnetic CTAs** with
  glow sweep and click ripple.
- **Premium loading screen** with a word ritual, animated counter and blur wipe.
- **Resilient imagery** — authentic, royalty-free food photography served from the
  Unsplash CDN (auto webp/avif). Every image degrades to an on-brand tile if a
  source is ever unavailable, so the layout never breaks. **No AI-generated images.**
- **SEO ready** — semantic HTML, Open Graph, Twitter cards, `Restaurant` JSON-LD,
  responsive + accessible, `prefers-reduced-motion` aware.

## 🧱 Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router) + React 18 + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) & [GSAP](https://gsap.com/)
- [Lenis](https://github.com/darkroomengineering/lenis) smooth scroll
- [React Icons](https://react-icons.github.io/react-icons/)

## 🎨 Design Tokens

| Token            | Value     |
| ---------------- | --------- |
| Primary          | `#D97706` |
| Secondary        | `#F59E0B` |
| Accent           | `#FFB703` |
| Highlight        | `#F4A261` |
| Background        | `#111111` |
| Section surface  | `#181818` |
| Text / muted     | `#FFFFFF` / `#CFCFCF` |

Display type: **Bricolage Grotesque** · Body type: **Manrope**.

## 🚀 Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

## 📁 Structure

```
app/                 # App Router: layout (SEO + JSON-LD), page, globals, icon
components/
  Navbar.tsx         # glass nav: transparent → solid, animated logo, mobile menu
  providers/         # Lenis smooth-scroll provider
  sections/          # Hero, Featured, Story, Ingredients, Menu, Testimonials,
                     # Gallery, Process, Partners, FAQ, Location, Footer
  ui/                # Loader, Cursor, MagneticButton, RevealText, Reveal,
                     # Counter, SmartImage, SectionHeading, ScrollProgress
lib/                 # content/data + helpers (cn, Unsplash URL builder)
```

## ♿ Accessibility & Performance

- Respects `prefers-reduced-motion` (smooth scroll + animations disabled).
- Custom cursor only on fine pointers; native cursor returns on touch.
- Lazy-loaded, CDN-optimised imagery and GPU-friendly transforms for 60fps.

---

Imagery via [Unsplash](https://unsplash.com/license) (royalty-free, real photography).

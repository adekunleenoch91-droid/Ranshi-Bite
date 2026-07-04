import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://ranchibite.example";
const TITLE = "Ranchi Bite — Premium Shawarma, Crafted Fresh";
const DESCRIPTION =
  "Premium shawarma made fresh every day using authentic ingredients, bold flavours and unforgettable taste. Crafted fresh. Wrapped with passion.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · Ranchi Bite",
  },
  description: DESCRIPTION,
  keywords: [
    "shawarma",
    "premium shawarma",
    "chicken shawarma",
    "beef shawarma",
    "Ranchi Bite",
    "grilled wraps",
    "food delivery",
  ],
  authors: [{ name: "Ranchi Bite" }],
  creator: "Ranchi Bite",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Ranchi Bite",
    images: [
      {
        url: "/images/hero.webp",
        width: 2000,
        height: 1124,
        alt: "Flame-grilled shawarma at Ranchi Bite",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/hero.webp"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Ranchi Bite",
  description: DESCRIPTION,
  servesCuisine: ["Shawarma", "Middle Eastern", "Grill"],
  priceRange: "₦₦",
  url: SITE_URL,
  image: `${SITE_URL}/images/hero.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "18 Flame Street, Lekki Phase 1",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "11:00",
      closes: "23:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "2140",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=Manrope:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Preload the hero image so it paints immediately */}
        <link rel="preload" as="image" href="/images/hero.webp" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="grain">{children}</body>
    </html>
  );
}

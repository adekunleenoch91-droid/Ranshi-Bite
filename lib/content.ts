/**
 * Central content + curated real food photography.
 *
 * All imagery is authentic, professionally shot photography (no AI-generated
 * imagery), optimised to WebP and self-hosted — see IMAGES below.
 */

/**
 * Self-hosted, optimised WebP photography served from /public/images.
 * Same-origin delivery = guaranteed to load and fast (Vercel edge cached),
 * with no dependency on any third-party image host.
 */
export const IMAGES = {
  // Hero / cinematic
  heroWrap: "/images/ingredients-dark.webp", // dark slate + fresh ingredients, empty centre for text
  heroFlame: "/images/hero.webp",
  heroPlate: "/images/mixed-shawarma.webp",

  // Featured shawarma
  chickenShawarma: "/images/chicken-shawarma.webp",
  beefShawarma: "/images/beef-shawarma.webp",
  mixedGrill: "/images/mixed-shawarma.webp",
  spicyWrap: "/images/loaded.webp",

  // Story
  storyInterior: "/images/interior-dark.webp",
  storyChef: "/images/chef.webp",

  // Ingredients
  vegetables: "/images/veg-board.webp",
  garlicSauce: "/images/garlic-sauce.webp",
  freshBread: "/images/prep.webp",
  spices: "/images/ingredients-dark.webp",
  freshHerbs: "/images/fresh-salad.webp",
  premiumMeat: "/images/premium-meat.webp",

  // Signature menu
  menuClassic: "/images/chicken-shawarma.webp",
  menuBeef: "/images/beef-shawarma.webp",
  menuFalafel: "/images/falafel-bowl.webp",
  menuPlatter: "/images/grill-platter.webp",
  menuFries: "/images/loaded.webp",
  menuFamily: "/images/family-box.webp",

  // Gallery
  gallery1: "/images/interior-dark.webp",
  gallery2: "/images/salmon.webp",
  gallery3: "/images/grill-platter.webp",
  gallery4: "/images/bao.webp",
  gallery5: "/images/fresh-salad.webp",
  gallery6: "/images/sandwich.webp",
  gallery7: "/images/premium-meat.webp",
  gallery8: "/images/interior-2.webp",

  // Location
  locationInterior: "/images/interior-warm.webp",
} as const;

export type Feature = {
  name: string;
  tag: string;
  description: string;
  price: string;
  image: string;
};

export const FEATURES: Feature[] = [
  {
    name: "Charcoal Chicken",
    tag: "Signature",
    description:
      "Marinated 24 hours, shaved off the flame and folded into warm flatbread with garlic cream.",
    price: "₦4,500",
    image: IMAGES.chickenShawarma,
  },
  {
    name: "Smoked Beef",
    tag: "Bold",
    description:
      "Slow-turned prime beef with caramelised onions, chilli oil and a whisper of sumac.",
    price: "₦5,800",
    image: IMAGES.beefShawarma,
  },
  {
    name: "The Ranchi Mixed",
    tag: "Fan Favourite",
    description:
      "Chicken and beef together, layered with pickles, fresh salad and our house sauce trio.",
    price: "₦6,400",
    image: IMAGES.mixedGrill,
  },
];

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  image: string;
  badge?: string;
};

export const MENU: MenuItem[] = [
  {
    name: "Classic Chicken Shawarma",
    description: "Flame-shaved chicken, garlic sauce, crisp vegetables.",
    price: "₦4,500",
    image: IMAGES.menuClassic,
    badge: "Best Seller",
  },
  {
    name: "Prime Beef Shawarma",
    description: "Smoked beef, caramelised onion, chilli & sumac.",
    price: "₦5,800",
    image: IMAGES.menuBeef,
  },
  {
    name: "Falafel Verde",
    description: "Herb falafel, tahini, pickled slaw — fully plant-based.",
    price: "₦4,200",
    image: IMAGES.menuFalafel,
    badge: "Vegan",
  },
  {
    name: "Grill Platter",
    description: "A carving of chicken & beef with rice, salad and dips.",
    price: "₦8,900",
    image: IMAGES.menuPlatter,
    badge: "Sharing",
  },
  {
    name: "Loaded Fries",
    description: "Hand-cut fries, shawarma meat, cheese and garlic drizzle.",
    price: "₦3,900",
    image: IMAGES.menuFries,
  },
  {
    name: "The Family Wrap Box",
    description: "Four wraps, fries and drinks — built for the table.",
    price: "₦18,500",
    image: IMAGES.menuFamily,
    badge: "Value",
  },
];

export type Ingredient = {
  title: string;
  copy: string;
  image: string;
  index: string;
};

export const INGREDIENTS: Ingredient[] = [
  {
    index: "01",
    title: "Prime Cut Meat",
    copy: "Hand-trimmed, marinated overnight and stacked by hand every single morning.",
    image: IMAGES.premiumMeat,
  },
  {
    index: "02",
    title: "Garden Vegetables",
    copy: "Crisp, colourful and delivered daily — never frozen, never yesterday's.",
    image: IMAGES.vegetables,
  },
  {
    index: "03",
    title: "House Garlic Cream",
    copy: "Whipped fresh in-house from a recipe we guard a little too closely.",
    image: IMAGES.garlicSauce,
  },
  {
    index: "04",
    title: "Warm Flatbread",
    copy: "Baked through the day so every wrap meets the flame soft and pillowy.",
    image: IMAGES.freshBread,
  },
  {
    index: "05",
    title: "Toasted Spice Blend",
    copy: "A warm signature of cumin, paprika and sumac, ground for balance.",
    image: IMAGES.spices,
  },
];

export type Step = {
  number: string;
  title: string;
  copy: string;
};

export const STEPS: Step[] = [
  {
    number: "01",
    title: "Choose Your Craft",
    copy: "Pick a wrap, platter or box. Build it your way — heat, sauce and extras.",
  },
  {
    number: "02",
    title: "We Fire It Fresh",
    copy: "Every order is shaved off the flame the moment it lands. Nothing pre-made.",
  },
  {
    number: "03",
    title: "Wrapped & Delivered",
    copy: "Sealed warm, tracked to your door, and still crackling when it arrives.",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  image: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Amara O.",
    role: "Regular since day one",
    quote:
      "The beef shawarma ruined every other spot for me. That smoky char is unreal.",
    image: "/images/portrait-1.webp",
  },
  {
    name: "Tobi A.",
    role: "Lunch-run captain",
    quote:
      "Delivery is always hot and the garlic sauce is dangerous. We order weekly for the team.",
    image: "/images/portrait-2.webp",
  },
  {
    name: "Zainab M.",
    role: "Food creator",
    quote:
      "It looks premium and tastes even better. Ranchi Bite is genuinely a cut above.",
    image: "/images/portrait-3.webp",
  },
  {
    name: "Kelechi D.",
    role: "First-timer, now hooked",
    quote:
      "You can taste that everything is fresh. The flatbread alone is worth the trip.",
    image: "/images/portrait-4.webp",
  },
  {
    name: "Ife B.",
    role: "Weekend loyalist",
    quote:
      "The mixed wrap is a religious experience. Portion, flavour, vibe — all elite.",
    image: "/images/portrait-5.webp",
  },
];

export const PARTNERS = [
  "Bolt Food",
  "Chowdeck",
  "Glovo",
  "Uber Eats",
  "Jumia Food",
  "Heybite",
];

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "What makes Ranchi Bite different?",
    a: "Everything is fired to order. We marinate for 24 hours, shave off the flame on demand, and never pre-wrap. It is fast food built with fine-dining discipline.",
  },
  {
    q: "Do you offer vegetarian and vegan options?",
    a: "Absolutely. Our Falafel Verde is fully plant-based, and most wraps can be built veggie-first with the same fresh vegetables and house sauces.",
  },
  {
    q: "How long does delivery take?",
    a: "Within our core zones, most orders arrive in 25–40 minutes. You'll get live tracking from the flame to your front door through our delivery partners.",
  },
  {
    q: "Can I cater for an event?",
    a: "Yes — our sharing platters and family boxes scale beautifully. Reach out at least 24 hours ahead and we'll craft a spread for any headcount.",
  },
  {
    q: "Where are you located?",
    a: "You'll find us on the high street with dine-in seating, plus fast pickup and delivery across the city. Full address and hours are in the location section below.",
  },
];

export const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Story", href: "#story" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
];

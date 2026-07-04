/**
 * Central content + curated real food photography.
 *
 * All imagery references Unsplash photo IDs — authentic, professionally shot,
 * royalty-free photographs (no AI-generated imagery). Delivery goes through
 * Unsplash's own CDN with auto-format/resize for optimization.
 */

export const IMAGES = {
  // Hero / cinematic
  heroWrap: "photo-1529006557810-274b9b2fc783", // grilled meat on skewer
  heroFlame: "photo-1555939594-58d7cb561ad1", // flame grilling
  heroPlate: "photo-1633321702518-7feccafb94d5", // wrap / shawarma

  // Featured shawarma
  chickenShawarma: "photo-1561651823-34feb02250e4", // doner meat close
  beefShawarma: "photo-1606755962773-d324e0a13086", // kebab plate
  mixedGrill: "photo-1529006557810-274b9b2fc783",
  spicyWrap: "photo-1600891964599-f61ba0e24092", // saucy dish

  // Story
  storyInterior: "photo-1517248135467-4c7edcad34c4", // restaurant interior
  storyChef: "photo-1577219491135-ce391730fb2c", // chef

  // Ingredients
  vegetables: "photo-1540420773420-3366772f4999",
  garlicSauce: "photo-1596040033229-a9821ebd058d",
  freshBread: "photo-1509440159596-0249088772ff",
  spices: "photo-1596040033229-a9821ebd058d",
  freshHerbs: "photo-1512621776951-a57141f2eefd", // greens/salad
  premiumMeat: "photo-1607116667981-ff148a14e975",

  // Signature menu
  menuClassic: "photo-1561651823-34feb02250e4",
  menuBeef: "photo-1606755962773-d324e0a13086",
  menuFalafel: "photo-1546069901-ba9599a7e63c", // fresh plant-based bowl
  menuPlatter: "photo-1544025162-d76694265947",
  menuFries: "photo-1573080496219-bb080dd4f877",
  menuFamily: "photo-1504674900247-0877df9cc836",

  // Gallery
  gallery1: "photo-1414235077428-338989a2e8c0", // restaurant tables
  gallery2: "photo-1552566626-52f8b828add9", // interior
  gallery3: "photo-1565299624946-b28f40a0ae38", // burger/food
  gallery4: "photo-1571091718767-18b5b1457add", // fries
  gallery5: "photo-1546069901-ba9599a7e63c", // fresh bowl
  gallery6: "photo-1550547660-d9450f859349", // sandwich
  gallery7: "photo-1568901346375-23c9450c58cd", // food
  gallery8: "photo-1559339352-11d035aa65de", // dining

  // Location
  locationInterior: "photo-1550966871-3ed3cdb5ed0c",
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
    image: "photo-1494790108377-be9c29b29330",
  },
  {
    name: "Tobi A.",
    role: "Lunch-run captain",
    quote:
      "Delivery is always hot and the garlic sauce is dangerous. We order weekly for the team.",
    image: "photo-1500648767791-00dcc994a43e",
  },
  {
    name: "Zainab M.",
    role: "Food creator",
    quote:
      "It looks premium and tastes even better. Ranchi Bite is genuinely a cut above.",
    image: "photo-1438761681033-6461ffad8d80",
  },
  {
    name: "Kelechi D.",
    role: "First-timer, now hooked",
    quote:
      "You can taste that everything is fresh. The flatbread alone is worth the trip.",
    image: "photo-1507003211169-0a1dd7228f2d",
  },
  {
    name: "Ife B.",
    role: "Weekend loyalist",
    quote:
      "The mixed wrap is a religious experience. Portion, flavour, vibe — all elite.",
    image: "photo-1544005313-94ddf0286df2",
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

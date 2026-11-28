export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  season: string;
  categoryFilter: string;
  image: string;
  layoutClass: string;
}

export const FEATURED_COLLECTIONS: CollectionItem[] = [
  {
    id: "col-outerwear",
    title: "Architectural Outerwear",
    subtitle: "Double-faced cashmere, camel hair & Tuscan calfskin",
    season: "Men's Autumn / Winter",
    categoryFilter: "Outerwear",
    image: "/images/hero-campaign.jpg",
    layoutClass:
      "md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto md:min-h-[640px]",
  },
  {
    id: "col-tailoring",
    title: "Nocturne Tailoring",
    subtitle: "Hand-basted horsehair canvas & Barathea wool",
    season: "Atelier 01",
    categoryFilter: "Tailoring",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1000&q=85",
    layoutClass: "md:col-span-5 aspect-[4/5] md:min-h-[308px]",
  },
  {
    id: "col-knitwear",
    title: "Sculpted Knitwear",
    subtitle: "Scottish 4-ply cashmere & 18-gauge merino",
    season: "Essentialité",
    categoryFilter: "Knitwear",
    image: "/images/prod-turtleneck-2.jpg",
    layoutClass: "md:col-span-5 aspect-[4/5] md:min-h-[308px]",
  },
];

export const MARQUEE_STATEMENTS = [
  "NEUKVANE MENSWEAR • PARIS & MILAN",
  "ARCHITECTURAL TAILORING",
  "GQ — “QUIET AUTHORITY IN EVERY SEAM”",
  "DOUBLE-FACED INNER MONGOLIAN CASHMERE",
  "NUMBERED LIMITED EDITIONS",
  "FINANCIAL TIMES — “DISCIPLINED MENSWEAR MINIMALISM”",
  "HAND-FINISHED IN PARIS & FLORENCE",
];

export interface StoryChapter {
  index: string;
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  caption: string;
}

export const BRAND_STORY_CHAPTERS: StoryChapter[] = [
  {
    index: "01",
    eyebrow: "The Discipline of Cut",
    title: "Forty-two hours in a single seam.",
    body: "Every NEUKVANE menswear coat begins on unbleached linen canvas. Our master cutters work without rush, letting heavy 680gsm cashmere settle under its own gravity before a single stitch is committed.",
    image: "/images/prod-blazer-2.jpg",
    caption: "Hand-pick stitched Barathea lapel, Atelier 01",
  },
  {
    index: "02",
    eyebrow: "Material Honesty",
    title: "Scottish cashmere, calfskin, and quiet shadow.",
    body: "We reject synthetic sheen in favor of living textiles: spring-washed Scottish cashmere, two-fold Sea Island poplin, and Tuscan calfskin that develops an unmistakable patina.",
    image: "/images/prod-turtleneck-2.jpg",
    caption: "Archival textile study — 5-gauge Warm Ivory Cashmere",
  },
  {
    index: "03",
    eyebrow: "Living Architecture",
    title: "Built for a permanent men's wardrobe.",
    body: "Rather than chasing fleeting micro-trends, each piece is numbered and archived as part of a permanent men's uniform—meant to be worn across decades, never discarded after a winter.",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=85",
    caption: "Look 03 — Nocturne Men's Tailoring",
  },
];

export interface LookbookEntry {
  id: string;
  lookNumber: string;
  title: string;
  caption: string;
  image: string;
  productSlugs: string[];
  aspect: "tall" | "wide" | "square";
}

export const LOOKBOOK_ENTRIES: LookbookEntry[] = [
  {
    id: "lb-1",
    lookNumber: "LOOK 01",
    title: "L'Ombre du Palais",
    caption: "Valmont Cashmere Overcoat over Alpin Ivory Turtleneck",
    image: "/images/hero-campaign.jpg",
    productSlugs: [
      "valmont-double-faced-cashmere-overcoat",
      "alpin-ribbed-cashmere-turtleneck",
    ],
    aspect: "wide",
  },
  {
    id: "lb-2",
    lookNumber: "LOOK 02",
    title: "Salon de Minuit",
    caption: "Vendôme Barathea Suit & Céleste Poplin Shirt",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1000&q=85",
    productSlugs: [
      "vendome-noir-tailored-suit",
      "celeste-sea-island-atelier-shirt",
    ],
    aspect: "tall",
  },
  {
    id: "lb-3",
    lookNumber: "LOOK 03",
    title: "Limestone Horizon",
    caption: "Palais Camel Hair Topcoat & Essentialité Supima Tee",
    image:
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1000&q=85",
    productSlugs: [
      "palais-camel-hair-topcoat",
      "maison-architectural-supima-tee",
    ],
    aspect: "tall",
  },
  {
    id: "lb-4",
    lookNumber: "LOOK 04",
    title: "Mercer Dusk",
    caption: "Montaigne Calfskin Blouson & Rivoli Pleated Trousers",
    image:
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1000&q=85",
    productSlugs: [
      "montaigne-calfskin-moto-jacket",
      "rivoli-pleated-wool-trousers",
    ],
    aspect: "square",
  },
  {
    id: "lb-5",
    lookNumber: "LOOK 05",
    title: "Galerie Vendôme",
    caption: "Nocturne Midnight Executive Suit",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=85",
    productSlugs: [
      "nocturne-midnight-executive-suit",
      "ombre-hand-loomed-cashmere-stole",
    ],
    aspect: "square",
  },
  {
    id: "lb-6",
    lookNumber: "LOOK 06",
    title: "Nocturne Hardware",
    caption: "Serpentin Box Calfskin Folio & Brushed Champagne Gold",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=85",
    productSlugs: [
      "serpentin-calfskin-weekender-folio",
      "montaigne-calfskin-moto-jacket",
    ],
    aspect: "tall",
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  location: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "The Valmont coat possesses the kind of weightless drape I thought vanished from contemporary menswear. Every seam feels deliberated.",
    author: "Julien Moreau",
    role: "Menswear Editor, Revue Art & Forme",
    location: "Paris",
  },
  {
    quote:
      "NEUKVANE understands restraint. No loud monograms—only extraordinary Barathea wool and silhouettes that command a room in silence.",
    author: "Arjun Malhotra",
    role: "Architectural Collector",
    location: "Mumbai",
  },
  {
    quote:
      "My Serpentin folio and Céleste Sea Island shirts have become my permanent travel uniform between Milan, Tokyo, and New York.",
    author: "Marcus Vance",
    role: "Gallery Director",
    location: "London",
  },
];

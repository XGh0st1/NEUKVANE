export type ProductCategory =
  | "Outerwear"
  | "Knitwear"
  | "Tailoring"
  | "Essentials"
  | "Accessories";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  collection: "Atelier 01" | "Nocturne" | "Essentialité";
  priceUSD: number;
  priceINR: number;
  images: [string, string];
  colors: ProductColor[];
  sizes: string[];
  description: string;
  details: string[];
  materialsAndCare: string;
  shippingAndReturns: string;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  completeTheLookIds: string[];
}

export const CATEGORIES: ProductCategory[] = [
  "Outerwear",
  "Tailoring",
  "Knitwear",
  "Essentials",
  "Accessories",
];

export const ALL_SIZES = ["S", "M", "L", "XL", "XXL", "OS"] as const;

const IMG = {
  hero: "/images/hero-campaign.jpg",
  blazerDetail: "/images/prod-blazer-2.jpg",
  knitMacro: "/images/prod-turtleneck-2.jpg",
  menSuitBurgundy:
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1000&q=85",
  menDarkSuit:
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=85",
  menWindowpaneSuit:
    "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1000&q=85",
  menCamelCoat:
    "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1000&q=85",
  menLeatherMoto:
    "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1000&q=85",
  leatherFlatlay:
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=85",
  menDressShirts:
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=85",
  menTrouserTeeFlat:
    "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=85",
  menTailorFlat:
    "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1000&q=85",
  leatherBag:
    "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=85",
  woolScarf:
    "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=1000&q=85",
  knitRack:
    "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=85",
  mensSupimaTee:
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85",
};

export const PRODUCTS: Product[] = [
  {
    id: "nv-01",
    slug: "valmont-double-faced-cashmere-overcoat",
    name: "Valmont Cashmere Overcoat",
    subtitle: "Men's double-faced architectural coat in obsidian",
    category: "Outerwear",
    collection: "Nocturne",
    priceUSD: 24,
    priceINR: 1999,
    images: [IMG.hero, IMG.blazerDetail],
    colors: [
      { name: "Obsidian", hex: "#111113" },
      { name: "Espresso", hex: "#2A1F1B" },
      { name: "Warm Ivory", hex: "#E8E0D2" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Cut on a broad architectural shoulder block from 680gsm Italian double-faced cashmere. Unlined and finished with invisible hand-blind seams across forty-two hours in the NEUKVANE workroom.",
    details: [
      "100% Inner Mongolian cashmere, milled in Biella",
      "Unlined hand-split seam construction",
      "Horn buttons carved in Jura, France",
      "Generous menswear drape engineered over suiting",
    ],
    materialsAndCare:
      "100% Virgin Cashmere (680gsm). Specialist dry clean only. Brush lightly along the nap and store on a contoured cedar hanger.",
    shippingAndReturns:
      "Complimentary insured white-glove courier delivery within 2–4 business days. Returns and size exchanges accepted within 14 days.",
    isNewArrival: true,
    isFeatured: true,
    completeTheLookIds: ["nv-07", "nv-05", "nv-13"],
  },
  {
    id: "nv-02",
    slug: "palais-camel-hair-topcoat",
    name: "Palais Camel Hair Topcoat",
    subtitle: "Men's tailored notched-lapel camel overcoat",
    category: "Outerwear",
    collection: "Atelier 01",
    priceUSD: 22,
    priceINR: 1849,
    images: [IMG.menCamelCoat, IMG.menTailorFlat],
    colors: [
      { name: "Limestone", hex: "#B9AF9F" },
      { name: "Obsidian", hex: "#111113" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "A disciplined study in menswear proportion. Woven from pure baby camel hair with crisp notched lapels, horn buttons, and an effortless straight-cut fall.",
    details: [
      "100% pure baby camel hair (620gsm)",
      "Cupro-bemberg half lining with champagne piping",
      "Horn buttons and internal document pocket",
      "True-to-size tailored menswear shoulder",
    ],
    materialsAndCare:
      "Outer: 100% Camel Hair. Lining: 100% Cupro. Specialist dry clean only.",
    shippingAndReturns:
      "Complimentary express courier shipping worldwide. 14-day complimentary returns.",
    isNewArrival: true,
    isFeatured: true,
    completeTheLookIds: ["nv-12", "nv-05", "nv-14"],
  },
  {
    id: "nv-03",
    slug: "montaigne-calfskin-moto-jacket",
    name: "Montaigne Calfskin Blouson",
    subtitle: "Full-grain Tuscan calfskin biker jacket",
    category: "Outerwear",
    collection: "Nocturne",
    priceUSD: 24,
    priceINR: 1999,
    images: [IMG.menLeatherMoto, IMG.leatherFlatlay],
    colors: [
      { name: "Obsidian", hex: "#111113" },
      { name: "Noir Espresso", hex: "#1B1615" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Supple full-grain Tuscan calfskin treated for a velvet-matte finish and lined in quilted silk-cupro. Cut with articulated sleeves and custom brushed hardware.",
    details: [
      "100% full-grain vegetable-tanned calfskin",
      "Custom Excella brushed steel & champagne hardware",
      "Asymmetric storm lapel with snap tab",
      "Made in Florence, Italy",
    ],
    materialsAndCare:
      "100% Calfskin Leather. Specialist leather clean only. Avoid prolonged direct moisture.",
    shippingAndReturns:
      "Dispatched in a breathable canvas archive cover within 24 hours. 14-day complimentary return.",
    isNewArrival: true,
    completeTheLookIds: ["nv-09", "nv-05", "nv-13"],
  },
  {
    id: "nv-04",
    slug: "vendome-noir-tailored-suit",
    name: "Vendôme Barathea Suit",
    subtitle: "Men's hand-basted obsidian wool suit",
    category: "Tailoring",
    collection: "Atelier 01",
    priceUSD: 22,
    priceINR: 1899,
    images: [IMG.menSuitBurgundy, IMG.blazerDetail],
    colors: [
      { name: "Obsidian", hex: "#111113" },
      { name: "Bordeaux", hex: "#6B1E2E" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Anchored by a structured roped shoulder and sculpted chest, the Vendôme Suit uses a floating horsehair canvas that molds to the wearer over decades.",
    details: [
      "100% Super 150s Barathea wool",
      "Full hand-basted horsehair canvas construction",
      "Working surgeon cuffs & silk lining",
      "Paired with pleated tailored trousers",
    ],
    materialsAndCare:
      "Outer: 100% Virgin Wool. Lining: 100% Silk. Dry clean only. Steam lightly from inside.",
    shippingAndReturns:
      "Complimentary tailoring alteration credit at our Paris, Mumbai, and New York salons.",
    isFeatured: true,
    completeTheLookIds: ["nv-10", "nv-13", "nv-14"],
  },
  {
    id: "nv-05",
    slug: "rivoli-pleated-wool-trousers",
    name: "Rivoli Pleated Trousers",
    subtitle: "Men's tailored charcoal wool trousers",
    category: "Tailoring",
    collection: "Atelier 01",
    priceUSD: 11,
    priceINR: 899,
    images: [IMG.menTrouserTeeFlat, IMG.menDarkSuit],
    colors: [
      { name: "Charcoal", hex: "#2A2A2D" },
      { name: "Obsidian", hex: "#111113" },
      { name: "Limestone", hex: "#B9AF9F" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Mid-to-high-rise tailored trousers cut with clean forward pleats and an extended waistband tab. Drapes in an unbroken line from hip to shoe.",
    details: [
      "100% high-twist Barathea wool",
      "Extended horn-button waist tab with internal French bearer",
      "5cm blind-stitched interior cuff allowance",
      "Half-lined to the knee in silk habotai",
    ],
    materialsAndCare:
      "100% Virgin Wool. Dry clean only. Hang inverted by cuffs on clamp hanger.",
    shippingAndReturns:
      "Complimentary express courier shipping and 14-day returns.",
    isNewArrival: true,
    completeTheLookIds: ["nv-04", "nv-10", "nv-07"],
  },
  {
    id: "nv-06",
    slug: "nocturne-midnight-executive-suit",
    name: "Nocturne Midnight Suit",
    subtitle: "Architectural two-piece midnight wool suit",
    category: "Tailoring",
    collection: "Nocturne",
    priceUSD: 22,
    priceINR: 1849,
    images: [IMG.menDarkSuit, IMG.menSuitBurgundy],
    colors: [
      { name: "Midnight", hex: "#0E1017" },
      { name: "Obsidian", hex: "#111113" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Evening and architectural daywear distilled to pure line. Tailored in deep midnight Barathea with hand-pick stitched notch lapels and horn buttons.",
    details: [
      "100% Barathea wool milled in Biella",
      "Two-button tailored closure with jetted pockets",
      "Internal champagne monogram pocket",
      "Crafted in our Rue Saint-Honoré tailoring workroom",
    ],
    materialsAndCare: "100% Virgin Wool. Specialist dry clean only.",
    shippingAndReturns:
      "Delivered in a rigid archival suit box with cedar hanger. 14-day complimentary return.",
    isFeatured: true,
    completeTheLookIds: ["nv-10", "nv-05", "nv-14"],
  },
  {
    id: "nv-07",
    slug: "alpin-ribbed-cashmere-turtleneck",
    name: "Alpin Cashmere Turtleneck",
    subtitle: "Men's 5-gauge fisherman rib in warm ivory",
    category: "Knitwear",
    collection: "Essentialité",
    priceUSD: 13,
    priceINR: 1099,
    images: [IMG.knitMacro, IMG.knitRack],
    colors: [
      { name: "Warm Ivory", hex: "#EAE2D3" },
      { name: "Obsidian", hex: "#111113" },
      { name: "Champagne", hex: "#C9A96E" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Knitted in Hawick, Scotland from four-ply Grade-A cashmere washed in soft spring water for an unmatched halo and enduring menswear structure.",
    details: [
      "100% 4-ply Scottish-knitted cashmere (5-gauge)",
      "Fully fashioned saddle shoulders",
      "Substantial fold-over turtleneck collar",
      "580g heavyweight garment density",
    ],
    materialsAndCare:
      "100% Cashmere. Hand wash cold with pH-neutral wool cleanser; dry flat away from direct heat.",
    shippingAndReturns:
      "Complimentary delivery in signature linen dust pouch. 14-day returns.",
    isNewArrival: true,
    isFeatured: true,
    completeTheLookIds: ["nv-01", "nv-05", "nv-13"],
  },
  {
    id: "nv-08",
    slug: "opera-windowpane-three-piece-suit",
    name: "Opéra Windowpane Suit",
    subtitle: "Three-piece chalk-check worsted wool",
    category: "Tailoring",
    collection: "Nocturne",
    priceUSD: 23,
    priceINR: 1949,
    images: [IMG.menWindowpaneSuit, IMG.menDarkSuit],
    colors: [
      { name: "Midnight", hex: "#0E1017" },
      { name: "Charcoal", hex: "#2A2A2D" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Three-piece heritage tailoring reimagined with NEUKVANE sharpness. Crafted in high-twist Super 150s worsted wool with matching five-button waistcoat.",
    details: [
      "100% Super 150s worsted wool",
      "Structured roped shoulder and full-canvas chest",
      "Silk-backed tailored waistcoat included",
    ],
    materialsAndCare:
      "100% Virgin Wool. Specialist dry clean only. Store on contoured wood hanger.",
    shippingAndReturns:
      "Delivered in a protective garment box. 14-day returns.",
    isFeatured: true,
    completeTheLookIds: ["nv-10", "nv-13", "nv-14"],
  },
  {
    id: "nv-09",
    slug: "lisse-fine-merino-crewneck",
    name: "Lisse Merino Knit Layer",
    subtitle: "18-gauge superfine Australian merino",
    category: "Knitwear",
    collection: "Essentialité",
    priceUSD: 8,
    priceINR: 649,
    images: [IMG.knitRack, IMG.knitMacro],
    colors: [
      { name: "Charcoal", hex: "#2A2A2D" },
      { name: "Obsidian", hex: "#111113" },
      { name: "Warm Ivory", hex: "#EAE2D3" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "A second-skin architectural base knit on ultra-fine 18-gauge frames. Engineered to layer effortlessly beneath tailored coats without collar bulk.",
    details: [
      "100% 15.5-micron superfine merino wool",
      "Linked mock-rib collar and elongated cuffs",
      "Breathable, thermoregulating weave",
    ],
    materialsAndCare:
      "100% Extrafine Merino. Hand wash cold or specialist dry clean.",
    shippingAndReturns: "Complimentary courier shipping and 14-day returns.",
    completeTheLookIds: ["nv-02", "nv-05", "nv-13"],
  },
  {
    id: "nv-10",
    slug: "celeste-sea-island-atelier-shirt",
    name: "Céleste Atelier Dress Shirt",
    subtitle: "Two-fold Sea Island cotton poplin trio",
    category: "Essentials",
    collection: "Atelier 01",
    priceUSD: 7,
    priceINR: 549,
    images: [IMG.menDressShirts, IMG.menTailorFlat],
    colors: [
      { name: "Warm Ivory", hex: "#EAE2D3" },
      { name: "Bordeaux", hex: "#6B1E2E" },
      { name: "Charcoal", hex: "#2A2A2D" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Crisp yet supple. Woven from two-fold 140/2 Sea Island cotton poplin with single-needle 22-stitches-per-inch French seams and Australian mother-of-pearl buttons.",
    details: [
      "100% 140/2 two-fold Sea Island cotton",
      "Structured cutaway collar with removable brass stays",
      "Single-needle French side seams",
      "Available in Warm Ivory, Bordeaux, and Slate Charcoal",
    ],
    materialsAndCare:
      "100% Cotton. Delicate cold machine wash or specialist dry clean; steam press.",
    shippingAndReturns: "Complimentary courier shipping and 14-day returns.",
    isNewArrival: true,
    completeTheLookIds: ["nv-04", "nv-05", "nv-06"],
  },
  {
    id: "nv-11",
    slug: "savile-unstructured-linen-blazer",
    name: "Savile Unstructured Blazer",
    subtitle: "Men's limestone cotton-linen sports jacket",
    category: "Tailoring",
    collection: "Atelier 01",
    priceUSD: 15,
    priceINR: 1299,
    images: [IMG.menTailorFlat, IMG.menCamelCoat],
    colors: [
      { name: "Limestone", hex: "#B9AF9F" },
      { name: "Espresso", hex: "#2A1F1B" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Featherlight unlined sports tailoring crafted in crisp Italian cotton-linen twill with patch pockets and natural corozo nut buttons.",
    details: [
      "60% Virgin Cotton, 40% Belgian Linen",
      "Zero shoulder padding for natural drape",
      "Buggy-lined back yoke in breathable cupro",
    ],
    materialsAndCare: "60% Cotton, 40% Linen. Specialist dry clean only.",
    shippingAndReturns: "Complimentary courier shipping and 14-day returns.",
    completeTheLookIds: ["nv-10", "nv-05", "nv-12"],
  },
  {
    id: "nv-12",
    slug: "maison-architectural-supima-tee",
    name: "Essentialité Heavyweight Tee",
    subtitle: "320gsm mercerized Supima cotton jersey",
    category: "Essentials",
    collection: "Essentialité",
    priceUSD: 4,
    priceINR: 299,
    images: [IMG.mensSupimaTee, IMG.menTrouserTeeFlat],
    colors: [
      { name: "Warm Ivory", hex: "#EAE2D3" },
      { name: "Obsidian", hex: "#111113" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "An architectural study in an essential menswear staple. Double-mercerized 320gsm Supima cotton holds a crisp drape with a high-set ribbed collar that never loses tension.",
    details: [
      "100% extra-long-staple Supima cotton (320gsm)",
      "Boxy tailored shoulder cut",
      "Discreet tonal NEUKVANE emblem at back yoke",
    ],
    materialsAndCare:
      "100% Cotton. Machine wash cold gentle cycle inside out; lay flat to dry.",
    shippingAndReturns: "Complimentary courier shipping and 14-day returns.",
    isNewArrival: true,
    completeTheLookIds: ["nv-02", "nv-05", "nv-13"],
  },
  {
    id: "nv-13",
    slug: "serpentin-calfskin-weekender-folio",
    name: "Serpentin Calfskin Folio",
    subtitle: "Matte black French box calfskin carryall",
    category: "Accessories",
    collection: "Atelier 01",
    priceUSD: 23,
    priceINR: 1899,
    images: [IMG.leatherBag, IMG.leatherFlatlay],
    colors: [
      { name: "Obsidian", hex: "#111113" },
      { name: "Bordeaux", hex: "#6B1E2E" },
    ],
    sizes: ["OS"],
    description:
      "Hand-assembled by a single leather artisan over eighteen hours. Constructed from vegetable-tanned French box calfskin with chevron quilting and brushed champagne-gold hardware.",
    details: [
      "100% French box calfskin, lambskin suede lining",
      "Solid brass hardware in brushed champagne gold",
      "Internal padded tech sleeve & zip vault",
      "Dimensions: 34 × 24 × 10 cm",
    ],
    materialsAndCare:
      "Condition twice yearly with neutral beeswax balm. Store stuffed with acid-free tissue inside cotton dust bag.",
    shippingAndReturns:
      "Insured priority courier in rigid presentation box. 14-day returns.",
    isNewArrival: true,
    isFeatured: true,
    completeTheLookIds: ["nv-01", "nv-04", "nv-14"],
  },
  {
    id: "nv-14",
    slug: "ombre-hand-loomed-cashmere-stole",
    name: "Ombre Tartan Cashmere Scarf",
    subtitle: "Hand-loomed charcoal & camel cashmere",
    category: "Accessories",
    collection: "Essentialité",
    priceUSD: 9,
    priceINR: 749,
    images: [IMG.woolScarf, IMG.knitMacro],
    colors: [
      { name: "Espresso", hex: "#2A1F1B" },
      { name: "Obsidian", hex: "#111113" },
    ],
    sizes: ["OS"],
    description:
      "Woven on wooden shuttle looms using hand-spun cashmere yarns in muted archive checks accented with a brushed selvedge border and hand-knotted fringe.",
    details: [
      "100% hand-loomed Scottish cashmere",
      "Generous menswear drape: 200 × 45 cm",
      "Hand-twisted fringe ends",
    ],
    materialsAndCare:
      "100% Cashmere. Specialist dry clean only. Store folded in cedar-lined drawer.",
    shippingAndReturns: "Complimentary courier shipping and 14-day returns.",
    completeTheLookIds: ["nv-01", "nv-02", "nv-06"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByIds(ids: string[]): Product[] {
  return ids
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
}

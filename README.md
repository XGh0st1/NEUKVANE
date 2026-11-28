# NEUKVANE — Luxury Menswear & Parisian Atelier

An editorial, dark-warm luxury menswear e-commerce storefront built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **GSAP + ScrollTrigger**, **Lenis**, and **Zustand**.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router, `next/image`, `next/font`)
- **Language**: Strict TypeScript
- **Styling**: Tailwind CSS v4 with custom CSS design tokens (`#0B0B0C` near-black dark mode & `#F5F1EA` warm-ivory light mode)
- **Typography**: `Cormorant Garamond` (luxury serif display) & `Manrope` (UI/body sans)
- **UI Primitives**: Radix UI (`Dialog`, `Accordion`, `Slot`) + `class-variance-authority`
- **Motion & Scroll**: Framer Motion (page transitions, modals, drawers, custom cursor), Lenis (smooth scroll), GSAP + ScrollTrigger (pinned storytelling & image parallax)
- **State Management**: Zustand with `localStorage` persistence (`cart`, `wishlist`, `user`, `addresses`, `currency`, `theme`)
- **Icons**: Lucide React

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Typecheck, lint, and production build
npm run lint
npm run build
npm run start
```

Open `http://localhost:3000` in your browser.

---

## Folder Structure

```text
├── app/
│   ├── about/page.tsx           # Editorial house story & craftsmanship metrics
│   ├── checkout/page.tsx        # Address auto-fill & static UI preview for order summary
│   ├── contact/page.tsx         # Salons & concierge inquiry UI
│   ├── login/page.tsx           # Private Client Login, Saved Addresses & Member Catalog
│   ├── lookbook/page.tsx        # Shoppable seasonal menswear lookbook
│   ├── product/[slug]/page.tsx  # Product detail page (SSG via generateStaticParams)
│   ├── shop/page.tsx            # Filterable menswear catalog with grid/list toggle
│   ├── globals.css              # Design tokens, dark/light theme vars, grain overlay
│   ├── icon.svg                 # NEUKVANE monogram favicon
│   ├── layout.tsx               # Root layout, SEO metadata, fonts, global providers
│   ├── not-found.tsx            # Custom editorial 404 page
│   └── page.tsx                 # Editorial Home page
├── components/
│   ├── account/                 # AccountPortal (login, address book, member catalog)
│   ├── home/                    # Hero, Marquee, Featured Collections, Carousel, Story, Lookbook, Testimonials, Newsletter
│   ├── layout/                  # Navbar (with logo.jpeg & Mega Menu), Footer, CartDrawer, SearchOverlay, CustomCursor, LenisProvider
│   ├── product/                 # ProductCard, QuickViewModal, ProductDetailClient
│   ├── shop/                    # ShopClient (filters, sort, skeletons, drawer)
│   └── ui/                      # Button, Dialog, Accordion, Skeleton, ToastContainer
├── data/
│   ├── editorial.ts             # Menswear collections, story chapters, lookbook, testimonials
│   └── products.ts              # 14 luxury menswear products with USD & INR pricing
├── lib/
│   ├── format.ts                # USD / INR currency formatter
│   └── utils.ts                 # Classname merge helper
├── public/
│   ├── logo.jpeg                # Official NEUKVANE brand emblem
│   └── images/                  # Bespoke high-fashion editorial campaign & studio assets
└── store/
    └── useStore.ts              # Persisted Zustand store (cart, wishlist, auth, addresses, theme, currency)
```

---

## Future Backend Integration Guide

This build is intentionally **frontend-only** with mock data, client-side demo authentication, and static checkout UI. Plug in production services at these locations:

1. **Product Catalog & CMS (Database)**:
   - Replace `PRODUCTS` in `data/products.ts` and helpers (`getProductBySlug`, `getProductsByIds`) with queries to **Supabase**, **PostgreSQL (Prisma/Drizzle)**, or **Sanity / Shopify Storefront API**.

2. **Authentication & Client Profiles**:
   - Replace `login`/`logout` and `addresses` in `store/useStore.ts` and `components/account/AccountPortal.tsx` with **NextAuth / Auth.js** or **Supabase Auth**.

3. **Payments & Order Processing**:
   - Wire `app/checkout/page.tsx` (`handleSubmit`) to a Next.js Route Handler (`app/api/checkout/route.ts`) creating a **Stripe Checkout Session** or **Razorpay Order** (for INR payments).

4. **Newsletter & Concierge Forms**:
   - Connect `components/home/NewsletterSection.tsx` and `app/contact/page.tsx` to **Resend**, **Postmark**, or **Klaviyo**.

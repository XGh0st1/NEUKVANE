import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeSync } from "@/components/layout/ThemeSync";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { ToastContainer } from "@/components/ui/ToastContainer";
import { PageTransition } from "@/components/layout/PageTransition";
import { Preloader } from "@/components/layout/Preloader";
import { FlyToCartLayer } from "@/components/layout/FlyToCartLayer";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://neukvane.com"
  ),
  title: {
    default: "NEUKVANE — Luxury Menswear & Parisian Atelier",
    template: "%s | NEUKVANE",
  },
  description:
    "Architectural menswear silhouettes in double-faced cashmere, Barathea wool, and Sea Island cotton. Discover numbered editions crafted by NEUKVANE.",
  keywords: [
    "NEUKVANE",
    "luxury menswear",
    "Parisian atelier",
    "cashmere overcoat",
    "men's tailoring",
    "editorial menswear",
  ],
  openGraph: {
    title: "NEUKVANE — Luxury Menswear & Atelier",
    description:
      "Editorial, minimal, architectural men's clothing crafted in limited numbered editions.",
    type: "website",
    locale: "en_US",
    siteName: "NEUKVANE",
    images: [
      {
        url: "/logo.jpeg",
        width: 1024,
        height: 1024,
        alt: "NEUKVANE Menswear Emblem",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NEUKVANE — Luxury Menswear",
    description:
      "Architectural men's clothing in cashmere, Barathea wool, and Tuscan calfskin.",
    images: ["/logo.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${syne.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen antialiased">
        <Preloader />
        <ThemeSync />
        <LenisProvider>
          <div className="grain-overlay" aria-hidden="true" />
          <CustomCursor />
          <Navbar />
          <CartDrawer />
          <FlyToCartLayer />
          <SearchOverlay />
          <ToastContainer />
          <main id="main-content" className="min-h-screen">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}

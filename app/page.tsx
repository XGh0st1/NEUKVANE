import { HeroSection } from "@/components/home/HeroSection";
import { MarqueeStrip } from "@/components/home/MarqueeStrip";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { NewArrivalsCarousel } from "@/components/home/NewArrivalsCarousel";
import { BrandStorySection } from "@/components/home/BrandStorySection";
import { LookbookPreview } from "@/components/home/LookbookPreview";
import { TestimonialsSlider } from "@/components/home/TestimonialsSlider";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <FeaturedCollections />
      <NewArrivalsCarousel />
      <BrandStorySection />
      <LookbookPreview />
      <TestimonialsSlider />
      <NewsletterSection />
    </>
  );
}

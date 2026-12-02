import Hero from "@/components/sections/Hero";
import IntentionCategories from "@/components/sections/IntentionCategories";
import FeaturedCrystals from "@/components/sections/FeaturedCrystals";
import HealingServices from "@/components/sections/HealingServices";
import About from "@/components/sections/About";
import Testimonials from "@/components/sections/Testimonials";
import BlogHighlights from "@/components/sections/BlogHighlights";
import WhatsAppCta from "@/components/sections/WhatsAppCta";

export default function Home() {
  return (
    <main>
      <Hero />
      <IntentionCategories />
      <FeaturedCrystals />
      <HealingServices />
      <About />
      <Testimonials />
      <BlogHighlights />
      <WhatsAppCta />
    </main>
  );
}

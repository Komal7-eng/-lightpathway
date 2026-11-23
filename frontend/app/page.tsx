import Hero from "@/components/sections/Hero";
import IntentionCategories from "@/components/sections/IntentionCategories";
import FeaturedCrystals from "@/components/sections/FeaturedCrystals";
import HealingServices from "@/components/sections/HealingServices";
import About from "@/components/sections/About";

export default function Home() {
  return (
    <main>
      <Hero />
      <IntentionCategories />
      <FeaturedCrystals />
      <HealingServices />
      <About />
    </main>
  );
}

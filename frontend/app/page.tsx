import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/hero";
import FeaturedCrystals from "@/components/home/FeaturedCrystals";
import HealingServices from "@/components/home/HealingServices";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCrystals />
      <HealingServices />
    </>
  );
}
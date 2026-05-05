import { Hero } from "@/components/sections/Hero";
import { Witness } from "@/components/sections/Witness";
import { Cosmos } from "@/components/sections/Cosmos";
import { SEOContent } from "@/components/sections/SEOContent";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <Witness />
      <Cosmos />
      <SEOContent />
      <CTA />
    </main>
  );
}

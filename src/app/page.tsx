import { HeroSection } from "@/components/sections/hero-section";
import { OperationsStrip } from "@/components/sections/operations-strip";
import { ProductShowcaseSection } from "@/components/sections/product-showcase-section";
import { HowWeWorkSection } from "@/components/sections/how-we-work-section";
import { EngineeringSpecSection } from "@/components/sections/engineering-spec-section";
import { ServicesSection } from "@/components/sections/services-section";
import { ContactCtaSection } from "@/components/sections/contact-cta-section";

export default function HomePage() {
  return (
    <div className="bg-[#0A0A0B] text-[#EDEDEF]">
      <HeroSection />
      <OperationsStrip />
      <ProductShowcaseSection />
      <HowWeWorkSection />
      <EngineeringSpecSection />
      <ServicesSection />
      <ContactCtaSection />
    </div>
  );
}

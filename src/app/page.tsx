import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Portfolio } from "@/components/Portfolio";
import { PricingSection } from "@/components/PricingSection";
import { BusinessNeedsSection } from "@/components/BusinessNeedsSection";
import { PartnershipSection } from "@/components/PartnershipSection";
import { WorkProcess } from "@/components/WorkProcess";
import { InsightsSection } from "@/components/InsightsSection";
import { FaqSection } from "@/components/FaqSection";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Portfolio />
      <PricingSection />
      <BusinessNeedsSection />
      <PartnershipSection />
      <WorkProcess />
      <InsightsSection />
      <FaqSection />
      <Contact />
    </>
  );
}

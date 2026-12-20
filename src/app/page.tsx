import { HeroSection } from "@/components/sections/HeroSection";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { IntroSection } from "@/components/sections/IntroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { CtaSection } from "@/components/sections/CtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PartnerStrip />
      <IntroSection />
      <ServicesSection />
      <WhyChooseSection />
      <ApproachSection />
      <TestimonialSection />
      <CtaSection />
    </>
  );
}

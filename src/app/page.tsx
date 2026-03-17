import { Hero } from "@/components/sections/hero";
import { ChannelsBar } from "@/components/sections/channels-bar";
import { HowItWorks } from "@/components/sections/how-it-works";
import { FeaturesOverview } from "@/components/sections/features-overview";
import { SocialProof } from "@/components/sections/social-proof";
import { PricingSection } from "@/components/sections/pricing-section";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaBanner } from "@/components/sections/cta-banner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ChannelsBar />
      <HowItWorks />
      <FeaturesOverview />
      <SocialProof />
      <PricingSection />
      <FaqSection />
      <CtaBanner />
    </>
  );
}

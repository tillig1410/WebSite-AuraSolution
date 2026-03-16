import { Hero } from "@/components/sections/hero";
import { ChannelsBar } from "@/components/sections/channels-bar";
import { FeaturesOverview } from "@/components/sections/features-overview";
import { PricingSection } from "@/components/sections/pricing-section";
import { CtaBanner } from "@/components/sections/cta-banner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ChannelsBar />
      <FeaturesOverview />
      <PricingSection />
      <CtaBanner />
    </>
  );
}

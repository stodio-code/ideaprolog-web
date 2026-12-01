import { ClientMarquee } from "@/components/home/client-marquee";
import { HomeHero } from "@/components/home/home-hero";
import { PillarsSection, PortfolioHighlight, WhyUsSection } from "@/components/home/home-sections";
import { ClosingCta } from "@/components/ui/closing-cta";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ description: site.description, path: "/" });

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ClientMarquee />
      <PillarsSection />
      <WhyUsSection />
      <PortfolioHighlight />
      <ClosingCta />
    </>
  );
}

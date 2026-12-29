
import { PageHero } from "@/components/shared/PageHero";
import { AboutHeroIllustration as HeroIllustration } from "@/components/ui/illustrations";
import { PageMetadata } from "@/lib/seo";
import { AboutOverviewSection } from "../components/AboutOverviewSection";
import { TimelineMilestonesSection } from "../components/TimelineMileStone";
import { AboutServicesSection } from "../components/AboutServicesSections";
import { TeamExpertiseSection } from "../components/TeamExpertiseSection";
import { AboutCTASection } from "../components/AboutCTASection";


export function AboutPage() {
  return (
    <main>
      <PageMetadata
        path="/about-us"
        title="About us"
        description="THIJAR helps leaders expand across markets, bringing financial discipline, local knowledge and practical technology together in one team across India and the GCC."
      />
      <PageHero
        label="ABOUT THIJAR"
        title="A Steady hand for businesses in motion."
        text="THIJAR helps leaders expand across markets. We bring financial discipline, local knowledge, and practical tech solutions together into one simple conversation."
        illustration={<HeroIllustration />}
      />
      <AboutOverviewSection />
      <TimelineMilestonesSection />
      <AboutServicesSection />
      <TeamExpertiseSection />
      <AboutCTASection />
    </main>
  );
}

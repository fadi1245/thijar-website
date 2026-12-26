import { CareerBenefitsSection } from "@/components/carrers/CareerBenefitSection";
import { CareerStatusSection } from "@/components/carrers/CareerStatusSection";
import { CareerCultureSection } from "@/components/carrers/CarrerCultureSection";
import { PageHero } from "@/components/shared/PageHero";
import { CareerIllustration as CultureIllustration } from "@/components/ui/illustrations";
import { PageMetadata } from "@/lib/seo";
// import HeroImage from '../assets/images/career.avif'

export function CareersPage() {
  return (
    <main>
      <PageMetadata
        path="/careers"
        title="Careers"
        description="THIJAR helps leaders expand across markets, bringing financial discipline, local knowledge and practical technology together in one team across India and the GCC."
      />
      <PageHero
        label="CAREERS / GROW WITH US"
        title="Where talent meets momentum."
        text="Bring your discipline, curiosity, and point of view. We are building a team that helps ambitious businesses operate with more confidence."
        illustration={<CultureIllustration />}
      />

      <CareerBenefitsSection />
      <CareerCultureSection />
      <CareerStatusSection />
    </main>
  );
}

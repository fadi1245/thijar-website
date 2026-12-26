import { AuditAssuranceSection } from "@/components/services/AuditAssuranceSection";
import { CustomSoftwareSection } from "@/components/services/CustomSoftwareSection";
import { EcommerceSolutionsSection } from "@/components/services/EcommerceSolutionsSection";
import { ERPImplementationSection } from "@/components/services/ERPimplementationSection";
import { ProcessSection } from "@/components/services/ProcessSection";
import { ServiceDetailSection } from "@/components/services/ServiceDetailSection";
import { ServicesCTASection } from "@/components/services/ServicesCTASection";
import { ServicesStatsSection } from "@/components/services/ServiceStatsSection";
import { SoftwareSection } from "@/components/services/SoftwareSection";
import { TaxConsultationSection } from "@/components/services/TaxConsultationSection";
import { PageHero } from "@/components/shared/PageHero";
import { ServiceIllustration as ServicesIllustration } from "@/components/ui/illustrations";
import { PageMetadata } from "@/lib/seo";
// import HeroImage from '../assets/images/service.jpeg'



export function ServicesPage() {
  return (
    <>
    <main>
    <PageMetadata
        path="/services"
        title="Services"
        description="THIJAR helps leaders expand across markets, bringing financial discipline, local knowledge and practical technology together in one team across India and the GCC."
      />
      <PageHero
        label="Services / INDIA & GCC"
        title="Clear, reliable business services for india & GCC"
        text="Practical accounting, tax, audit, software and company setup tailored specifically for growing businesses and enterprise across india and Gulf region."
        illustration={<ServicesIllustration/>}
      />

      <ServiceDetailSection/>
      <SoftwareSection/>
      <CustomSoftwareSection/>
      <ERPImplementationSection/>
      <EcommerceSolutionsSection/>
      <TaxConsultationSection/>
      <AuditAssuranceSection/>
      <ProcessSection/>
      <ServicesStatsSection/>
      <ServicesCTASection/>
      </main>
    </>
  );
}
import { AuditAssuranceSection } from "@/modules/service/components/AuditAssuranceSection";
import { ProcessSection } from "@/modules/service/components/ProcessSection";
import { ServiceDetailSection } from "@/modules/service/components/ServiceDetailSection";
import { ServicesStatsSection } from "@/modules/service/components/ServiceStatsSection";
import { TaxConsultationSection } from "@/modules/service/components/TaxConsultationSection";
import { PageHero } from "@/components/shared/PageHero";
import { ServiceIllustration as ServicesIllustration } from "@/components/ui/illustrations";
import { PageMetadata } from "@/lib/seo";
import { SoftwareSection } from "../components/SoftwareSection";
import { CustomSoftwareSection } from "../components/CustomSoftwareSection";
import { ERPImplementationSection } from "../components/ERPimplementationSection";
import { EcommerceSolutionsSection } from "../components/EcommerceSolutionsSection";
import { ServicesCTASection } from "../components/ServicesCTASection";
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
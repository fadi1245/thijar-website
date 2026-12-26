import { ERPBenefits } from "@/components/Erp/ERPBenefits";
import { ERPCTA } from "@/components/Erp/ERPCTA";
import { ERPDashboard } from "@/components/Erp/ERPDashboard";
import { ERPFeatures } from "@/components/Erp/ERPFeatures";
import { ERPHero } from "@/components/Erp/ERPHero";
// import { ERPImplementation } from "@/components/Erp/ERPImplementation";
import { ERPReports } from "@/components/Erp/ERPReports";
import { ERPUserViews } from "@/components/Erp/ERPUserViews";
import { InstallSection } from "@/components/Erp/InstallSection";
import { PosSection } from "@/components/Erp/POSDetails";
import { ZatcaSection } from "@/components/Erp/ZatcaSection";
import { PageMetadata } from "@/lib/seo";

export function ERPPage() {
  return (
    <main>
      <PageMetadata
        path="/erp"
        title="ERP"
        description="THIJAR helps leaders expand across markets, bringing financial discipline, local knowledge and practical technology together in one team across India and the GCC."
      />
      <ERPHero />
      <ERPDashboard />
      <InstallSection />
      {/* <ERPPromise /> */}
      <ERPFeatures />
      {/* <ERPWorkflow /> */}
      <PosSection />
      <ERPReports />
      <ZatcaSection />
      <ERPUserViews />
      <ERPBenefits />
      {/* <ERPImplementation /> */}
      <ERPCTA />
    </main>
  );
}

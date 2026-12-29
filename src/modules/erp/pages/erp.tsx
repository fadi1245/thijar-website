
import { ERPDashboard } from "@/modules/erp/components/ERPDashboard";

// import { ERPImplementation } from "@/components/Erp/ERPImplementation";

import { InstallSection } from "@/modules/erp/components/InstallSection";

import { PageMetadata } from "@/lib/seo";
import { ERPHero } from "../components/ERPHero";
import { ERPFeatures } from "../components/ERPFeatures";
import { PosSection } from "../components/POSDetails";
import { ERPReports } from "../components/ERPReports";
import { ZatcaSection } from "../components/ZatcaSection";
import { ERPUserViews } from "../components/ERPUserViews";
import { ERPBenefits } from "../components/ERPBenefits";
import { ERPCTA } from "../components/ERPCTA";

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

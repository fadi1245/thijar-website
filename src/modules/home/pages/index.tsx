import { Hero } from "@/modules/home/components/Hero";
import { PageMetadata } from "@/lib/seo";
import { TrustBar } from "@/modules/home/components/TrustBar";
import { ERPHighlight } from "@/modules/home/components/ERPHighlight";
import { ServiceSection } from "@/modules/home/components/ServiceSection";
import { ClientSection } from "@/modules/home/components/ClientSection";
import { CTASection } from "@/modules/home/components/CTASection";
import { TeamSection } from "../components/TeamSection";
import { MetricSection } from "../components/MetricSection";
import { AboutSection } from "../components/AboutSection";

export function HomePage() {
  return (
    <>
      <PageMetadata
        path="/"
        title="Home"
        description="THIJAR helps leaders expand across markets, bringing financial discipline, local knowledge and practical technology together in one team across India and the GCC."
      />
      <main className="overflow-x-clip">
        <Hero />
        <ServiceSection />
        <TrustBar />
        <ERPHighlight />
        <AboutSection />
        <MetricSection />
        <TeamSection />
        <ClientSection />
        <CTASection />
      </main>
    </>
  );
}

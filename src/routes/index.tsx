import { Hero } from "@/components/home/Hero";
import { PageMetadata } from "@/lib/seo";
import { TrustBar } from "@/components/home/TrustBar";
import { MetricSection } from "@/components/home/MetricSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ERPHighlight } from "@/components/home/ERPHighlight";
import { ServiceSection } from "@/components/home/ServiceSection";
import { TeamSection } from "@/components/home/TeamSection";
import { ClientSection } from "@/components/home/ClientSection";
import { CTASection } from "@/components/home/CTASection";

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

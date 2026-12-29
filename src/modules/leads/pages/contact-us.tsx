import { ContactFormSection } from "@/modules/leads/components/ContactFormSection";
import { ContactInfoSection } from "@/modules/leads/components/ContactInfoSection";
import { PageHero } from "@/components/shared/PageHero";
import { ContactUsIllustration as ContactHeroIllustration } from "@/components/ui/illustrations";
import { PageMetadata } from "@/lib/seo";

export function ContactPage() {
  return (
    <>
      <PageMetadata
        path="/contact-us"
        title="Contact Us"
        description="THIJAR helps leaders expand across markets, bringing financial discipline, local knowledge and practical technology together in one team across India and the GCC."
      />
      <PageHero
        label="CONTACT / START HERE"
        title="Tell us what you are building."
        text="Share a little about the business, the market, or the problem in front of you. We will bring the right people into the first conversation."
        illustration={<ContactHeroIllustration />}
      />

      <section className="container-tajin grid gap-16 py-24 md:grid-cols-[.7fr_1.3fr] md:py-32">
        <ContactInfoSection />
        <ContactFormSection />
      </section>
    </>
  );
}

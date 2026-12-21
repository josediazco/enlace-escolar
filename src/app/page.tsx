import { AboutSection } from "@/components/about-section";
import { AudienceSection } from "@/components/audience-section";
import { DeliverablesSection } from "@/components/deliverables-section";
import { HeroSection } from "@/components/hero-section";
import { QuoteSection } from "@/components/quote-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AudienceSection />
        <AboutSection />
        <DeliverablesSection />
        <QuoteSection />
      </main>
      <SiteFooter />
    </>
  );
}

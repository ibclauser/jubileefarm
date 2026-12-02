import { ApproachSection } from "@/components/approach-section";
import { ContactSection } from "@/components/contact-section";
import { Hero } from "@/components/hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WorkSection } from "@/components/work-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <WorkSection />
        <ApproachSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}

import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { CoreValuesSection } from "@/components/CoreValuesSection";
import { ServicesSection } from "@/components/ServicesSection";
import { RecentProjectSection } from "@/components/RecentProjectSection";
import { CtaSection } from "@/components/CtaSection";
import { FooterSection } from "@/components/FooterSection";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-white">
      <HeroSection />
      <AboutSection />
      <CoreValuesSection />
      <ServicesSection />
      <RecentProjectSection />
      <CtaSection />
      <FooterSection />
    </main>
  );
}

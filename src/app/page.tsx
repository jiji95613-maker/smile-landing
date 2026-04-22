import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import ProfileShowcase from "@/components/ProfileShowcase";
import ModesGrid from "@/components/ModesGrid";
import PrivacySection from "@/components/PrivacySection";
import VisionSection from "@/components/VisionSection";
import CtaFinal from "@/components/CtaFinal";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <HowItWorks />
      <ProfileShowcase />
      <ModesGrid />
      <PrivacySection />
      <VisionSection />
      <CtaFinal />
      <Footer />
    </main>
  );
}

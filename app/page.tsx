import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import GrowSection from "@/components/GrowSection";
import MissionSection from "@/components/MissionSection";
import FounderSection from "@/components/FounderSection";
import TeamsSection from "@/components/TeamsSection";
import VisionSection from "@/components/VisionSection";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <GrowSection />
        <MissionSection />
        <FounderSection />
        <TeamsSection />
        <VisionSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}

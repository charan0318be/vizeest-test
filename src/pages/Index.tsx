import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { AnnouncementBar } from "@/components/home/AnnouncementBar";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustBar } from "@/components/home/TrustBar";
import { FeatureGrid } from "@/components/home/FeatureGrid";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhoItHelps } from "@/components/home/WhoItHelps";
import { PricingTeaser } from "@/components/home/PricingTeaser";
import { FAQSection } from "@/components/home/FAQSection";
import { LeadCaptureCTA } from "@/components/home/LeadCaptureCTA";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <AnnouncementBar />
      <Navbar />
      <main>
        <section id="top"><HeroSection /></section>
        <TrustBar />
        <section id="features" className="scroll-mt-24"><FeatureGrid /></section>
        <section id="how-it-works" className="scroll-mt-24"><HowItWorks /></section>
        <section id="who-its-for" className="scroll-mt-24"><WhoItHelps /></section>
        <section id="pricing" className="scroll-mt-24"><PricingTeaser /></section>
        <section id="faq" className="scroll-mt-24"><FAQSection /></section>
        <LeadCaptureCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

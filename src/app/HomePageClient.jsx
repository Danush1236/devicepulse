// Keep this file as a Server Component (NO "use client")
import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/hero/Hero";
import WhatsAppWidget from "@/components/WhatsAppWidget/WhatsAppWidget";
import ProblemSection from "@/components/Problem/ProblemSection";
import DeviceTimeline from "@/components/DayInLife/DeviceTimeline";
import DevicePulseFeature from "@/components/DevicePulseFeature/DevicePulseFeature";
import FeaturesSection from "@/components/MainFeaturesSection/FeaturesSection";
import HowItWorksTimeline from "@/components/HowItWork/howitwork";
import DifferenceSection from "@/components/DifferenceSection/DifferenceSection";
import PartnersSection from "@/components/PartnersSection/PartnersSection";
import CtaBanner from "@/components/CTABanner/CtaBanner";
import FaqSection from "@/components/FAQ/FaqSection";
import Footer from "@/components/Footer/Footer";

export default function HomePageClient() {
  return (
    <main className="w-full overflow-x-hidden">
      <Navbar />

      <Hero />

      <WhatsAppWidget />

      <section id="Problem">
        <ProblemSection />
      </section>

      <DeviceTimeline />

      <section id="DevicePulseFeature">
        <DevicePulseFeature />
      </section>

      <FeaturesSection />

      <section id="HowItWork">
        <HowItWorksTimeline />
      </section>

      <PartnersSection />

      <section id="DifferenceSection">
        <DifferenceSection />
      </section>

      <CtaBanner />

      <FaqSection />

      <Footer />
    </main>
  );
}
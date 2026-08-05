// Keep this file as a Server Component (NO "use client")
import dynamic from "next/dynamic";

import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Homepage/hero/Hero";


const WhatsAppWidget = dynamic(
  () => import("@/components/WhatsAppWidget/WhatsAppWidget"),
  { ssr: true }
);

const ProblemSection = dynamic(
  () => import("@/components/Homepage/Problem/ProblemSection"),
  { ssr: true }
);

const DeviceTimeline = dynamic(
  () => import("@/components/Homepage/DayInLife/DeviceTimeline"),
  { ssr: true }
);

const DevicePulseFeature = dynamic(
  () => import("@/components/Homepage/DevicePulseFeature/DevicePulseFeature"),
  { ssr: true }
);

const FeaturesSection = dynamic(
  () => import("@/components/Homepage/MainFeaturesSection/FeaturesSection"),
  { ssr: true }
);

const HowItWorksTimeline = dynamic(
  () => import("@/components/Homepage/HowItWork/howitwork"),
  { ssr: true }
);

const PartnersSection = dynamic(
  () => import("@/components/Homepage/PartnersSection/PartnersSection"),
  { ssr: true }
);

const DifferenceSection = dynamic(
  () => import("@/components/Homepage/DifferenceSection/DifferenceSection"),
  { ssr: true }
);

const CtaBanner = dynamic(
  () => import("@/components/Homepage/CTABanner/CtaBanner"),
  { ssr: true }
);

const FaqSection = dynamic(
  () => import("@/components/Homepage/FAQ/FaqSection"),
  { ssr: true }
);

const Footer = dynamic(() => import("@/components/Footer/Footer"), {
  ssr: true,
});

export default function HomePageClient() {
  return (
    <main className="w-full overflow-x-hidden">
      {/* Critical Path */}
      <Navbar />
      <Hero />

      {/* Floating Widget - Deferred rendering */}
      <WhatsAppWidget />

      {/* Dynamic Main Content Sections */}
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
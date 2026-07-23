"use client";

import dynamic from "next/dynamic";

// Critical above-the-fold components loaded immediately for low LCP
import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/hero/Hero";

// Non-critical interactive floating widget loaded client-only to reduce TBT
const WhatsAppWidget = dynamic(
  () => import("@/components/WhatsAppWidget/WhatsAppWidget"),
  { ssr: false }
);

// Dynamic Lazy Imports for below-the-fold sections
const ProblemSection = dynamic(
  () => import("@/components/Problem/ProblemSection"),
  { loading: () => <div className="min-h-[600px] w-full bg-slate-50/50" /> }
);

const DeviceTimeline = dynamic(
  () => import("@/components/DayInLife/DeviceTimeline"),
  { loading: () => <div className="min-h-[700px] w-full bg-white" /> }
);

const DevicePulseFeature = dynamic(
  () => import("@/components/DevicePulseFeature/DevicePulseFeature"),
  { loading: () => <div className="min-h-[700px] w-full bg-slate-50/50" /> }
);

const FeaturesSection = dynamic(
  () => import("@/components/MainFeaturesSection/FeaturesSection"),
  { loading: () => <div className="min-h-[800px] w-full bg-white" /> }
);

const HowItWorksTimeline = dynamic(
  () => import("@/components/HowItWork/howitwork"),
  { loading: () => <div className="min-h-[800px] w-full bg-slate-50/50" /> }
);

const DifferenceSection = dynamic(
  () => import("@/components/DifferenceSection/DifferenceSection"),
  { loading: () => <div className="min-h-[700px] w-full bg-white" /> }
);

const PartnersSection = dynamic(
  () => import("@/components/PartnersSection/PartnersSection"),
  { loading: () => <div className="min-h-[500px] w-full bg-slate-50/50" /> }
);

const CtaBanner = dynamic(
  () => import("@/components/CTABanner/CtaBanner"),
  { loading: () => <div className="min-h-[300px] w-full bg-indigo-600/10" /> }
);

const FaqSection = dynamic(
  () => import("@/components/FAQ/FaqSection"),
  { loading: () => <div className="min-h-[600px] w-full bg-white" /> }
);

const Footer = dynamic(
  () => import("@/components/Footer/Footer"),
  { loading: () => <div className="min-h-[400px] w-full bg-slate-900" /> }
);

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

      <section id="DifferenceSection">
        <DifferenceSection />
      </section>

      <PartnersSection />

      <CtaBanner />

      <FaqSection />

      <Footer />
    </main>
  );
}
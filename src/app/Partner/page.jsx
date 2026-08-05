import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar/Navbar";
import PartnerHero from "@/components/Partner/hero/PartnerHero";
import DeviceTrustSection from "@/components/Partner/DeviceTrust/DeviceTrustSection";

// Dynamically import heavy below-the-fold components
const WhyPartner = dynamic(() => import("@/components/Partner/WhyPartner/WhyPartner"));
const PartnerBanner = dynamic(() => import("@/components/Partner/PartnerBanner/PartnerBanner"));
const BetterTogether = dynamic(() => import("@/components/Partner/BetterTogether/BetterTogether"));
const PartnershipSteps = dynamic(() => import("@/components/Partner/PartnershipSteps/PartnershipSteps"));
const AdvantagesSection = dynamic(() => import("@/components/Partner/AdvantagesSection/AdvantagesSection"));
const ComparisonSection = dynamic(() => import("@/components/Partner/ComparisonSection/ComparisonSection"));
const IndustriesSection = dynamic(() => import("@/components/Partner/IndustriesSection/IndustriesSection"));
const KeyBenefits = dynamic(() => import("@/components/Partner/KeyBenefits/KeyBenefits"));
const PartnerRegistrationForm = dynamic(() => import("@/components/Partner/PartnerRegistrationForm/PartnerRegistrationForm"));
const Footer = dynamic(() => import("@/components/Footer/Footer"));

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        {/* Force remount on load by passing a fixed key or component-level key */}
        <PartnerHero key="partner-hero" />
        <DeviceTrustSection />
        <WhyPartner />
        <PartnerBanner />
        <BetterTogether />
        <PartnershipSteps />
        <AdvantagesSection />
        <ComparisonSection />
        <IndustriesSection />
        <KeyBenefits />
        <PartnerRegistrationForm />
      </main>
      <Footer />
    </>
  );
}
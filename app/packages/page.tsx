import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import SubpageHeader from "@/components/SubpageHeader";
import Pricing from "@/components/Pricing";
import Calculator from "@/components/Calculator";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadFormModal from "@/components/LeadFormModal";

export const metadata: Metadata = {
  title: "Growth Packages & Interactive ROI Estimator",
  description:
    "Review Scalix Labs feature-structured digital growth packages and model your acquisition funnel with our interactive ROI calculator.",
  alternates: {
    canonical: "https://www.scalixlabs.in/packages",
  },
};

export default function PackagesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Navbar />
      <SubpageHeader
        eyebrow="Custom Proposals & Scoping"
        title="Growth Packages & ROI Planning"
        description="Structured capabilities across Growth Starter, Performance Scale, and dedicated Growth Partner engagements tailored to your exact features and timeline."
        breadcrumbLabel="Packages"
        primaryAction={{ label: "Request Custom Proposal", href: "/contact" }}
        secondaryAction={{ label: "View Our Services", href: "/services" }}
      />
      <Pricing />
      <Calculator />
      <Footer />
      <WhatsAppButton />
      <LeadFormModal />
    </main>
  );
}

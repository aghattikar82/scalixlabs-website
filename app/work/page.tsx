import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import SubpageHeader from "@/components/SubpageHeader";
import WorkSection from "@/components/WorkSection";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadFormModal from "@/components/LeadFormModal";

export const metadata: Metadata = {
  title: "Selected Work & Case Studies",
  description:
    "Explore Scalix Labs production deployments and client case studies across EdTech (YUKTA VERSE), Residential Co-Living (SLN Homes), and Luxury Real Estate (V2 Properties).",
  alternates: {
    canonical: "https://www.scalixlabs.in/work",
  },
};

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Navbar />
      <SubpageHeader
        eyebrow="Selected Case Studies"
        title="Production Platforms & Proven Growth"
        description="A closer look at custom platforms engineered by Scalix Labs for client acquisition, rapid booking workflows, and sustainable inbound leads."
        breadcrumbLabel="Our Work"
        primaryAction={{ label: "Start a Similar Project", href: "/contact" }}
        secondaryAction={{ label: "Explore Services", href: "/services" }}
      />
      <WorkSection />
      <Testimonials />
      <Footer />
      <WhatsAppButton />
      <LeadFormModal />
    </main>
  );
}

import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import Authority from "@/components/Authority";
import Services from "@/components/Services";
import HomeAutomationShowcase from "@/components/HomeAutomationShowcase";
import WorkSection from "@/components/WorkSection";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadFormModal from "@/components/LeadFormModal";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.scalixlabs.in",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white relative">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Authority />
      <Services />
      <HomeAutomationShowcase />
      <WorkSection />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <LeadFormModal />
    </main>
  );
}

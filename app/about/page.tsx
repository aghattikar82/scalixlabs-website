import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import SubpageHeader from "@/components/SubpageHeader";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadFormModal from "@/components/LeadFormModal";

export const metadata: Metadata = {
  title: "About Us, Process & FAQs",
  description:
    "Learn how Scalix Labs works—our engineering philosophy, 6-step execution framework, and answers to common questions about web development, software, and AI automation.",
  alternates: {
    canonical: "https://www.scalixlabs.in/about",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Navbar />
      <SubpageHeader
        eyebrow="Inside Scalix Labs"
        title="Engineered Systems Over Vanity Metrics"
        description="We partner with businesses as builders and growth engineers—combining software craftsmanship, disciplined execution, and practical automation."
        breadcrumbLabel="About & FAQs"
        primaryAction={{ label: "Discuss Your Project", href: "/contact" }}
        secondaryAction={{ label: "View Case Studies", href: "/work" }}
      />
      <WhyUs />
      <Process />
      <FAQ />
      <Footer />
      <WhatsAppButton />
      <LeadFormModal />
    </main>
  );
}

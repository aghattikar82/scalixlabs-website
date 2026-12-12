import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import SubpageHeader from "@/components/SubpageHeader";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadFormModal from "@/components/LeadFormModal";

export const metadata: Metadata = {
  title: "Contact & Book a Strategy Call",
  description:
    "Connect with Scalix Labs to discuss custom web development, Next.js software engineering, SEO/GEO growth, or practical AI workflow automation.",
  alternates: {
    canonical: "https://www.scalixlabs.in/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Navbar />
      <SubpageHeader
        eyebrow="Start a Conversation"
        title="Let's Scope Your Next Growth System"
        description="Share your goals, timeline, and current manual bottlenecks. We will outline a clear roadmap for your website, software, or automation build."
        breadcrumbLabel="Contact"
        primaryAction={{ label: "Try AI Demo Centre", href: "/ai-automation" }}
        secondaryAction={{ label: "Explore Services", href: "/services" }}
      />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <LeadFormModal />
    </main>
  );
}

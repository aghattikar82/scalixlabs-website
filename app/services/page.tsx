import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import SubpageHeader from "@/components/SubpageHeader";
import Services from "@/components/Services";
import AIAutomation from "@/components/AIAutomation";
import WebDevHighlight from "@/components/WebDevHighlight";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadFormModal from "@/components/LeadFormModal";

export const metadata: Metadata = {
  title: "Services — Web Development, Custom Software & AI Automation",
  description:
    "Explore Scalix Labs engineering and digital growth services: custom websites, Next.js software platforms, SMB AI workflow automation, SEO/GEO/AIO, and performance marketing.",
  alternates: {
    canonical: "https://www.scalixlabs.in/services",
  },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Navbar />
      <SubpageHeader
        eyebrow="Engineering & Digital Growth"
        title="Full-Stack Systems & Growth Services"
        description="From conversion-engineered websites and bespoke SaaS software to practical AI automation workflows and technical SEO/GEO, we build digital infrastructure meant for scale."
        breadcrumbLabel="Services"
        primaryAction={{ label: "Try AI Demo Centre", href: "/ai-automation" }}
        secondaryAction={{ label: "Book Strategy Call", href: "/contact" }}
      />
      <Services />
      <AIAutomation />
      <WebDevHighlight />

      <section className="py-16 bg-background border-t border-white/10">
        <div className="container mx-auto px-6 md:px-12 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">
              Want to see AI workflow automation in action first?
            </h2>
            <p className="text-sm sm:text-base text-gray-300">
              Try our interactive simulations for Real Estate, Healthcare, and Education.
            </p>
          </div>
          <Link
            href="/ai-automation"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-primary hover:bg-blue-700 text-white font-semibold text-sm transition-colors shrink-0"
          >
            <span>Open AI Demo Centre</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
      <LeadFormModal />
    </main>
  );
}

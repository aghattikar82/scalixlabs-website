"use client";

import {
  ArrowRight,
  Bell,
  ClipboardCheck,
  Cpu,
  Inbox,
  Send,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadFormModal from "@/components/LeadFormModal";
import AutomationHero from "./AutomationHero";
import AutomationCard from "./AutomationCard";
import DemoDisclaimer from "./DemoDisclaimer";
import AutomationContactSection from "./AutomationContactSection";

const DEMO_CARDS = [
  {
    badge: "Card 01 — Real Estate",
    icon: "real-estate" as const,
    title: "AI Real Estate Lead Conversion",
    problem:
      "Property enquiries come from multiple channels, but sales teams struggle with timely follow-ups, lead qualification, and property matching.",
    features: [
      "Automatic lead information extraction.",
      "Buyer requirement analysis.",
      "Property matching.",
      "Lead prioritisation.",
      "Personalised WhatsApp response preparation.",
      "Follow-up task creation.",
    ],
    ctaLabel: "Explore Real Estate Automation",
    href: "/ai-automation/real-estate-ai",
  },
  {
    badge: "Card 02 — Healthcare",
    icon: "healthcare" as const,
    title: "AI Healthcare Appointment Assistant",
    problem:
      "Reception teams spend considerable time handling appointment enquiries, checking availability, and managing booking requests.",
    features: [
      "Patient enquiry processing.",
      "Department and doctor selection.",
      "Appointment availability checking.",
      "Appointment booking simulation.",
      "Confirmation preparation.",
      "Cancellation and rescheduling simulation.",
    ],
    ctaLabel: "Explore Healthcare Automation",
    href: "/ai-automation/healthcare-ai",
  },
  {
    badge: "Card 03 — Education",
    icon: "education" as const,
    title: "AI Education Admissions Assistant",
    problem:
      "Education consultants and institutions receive many student enquiries and spend time collecting requirements, matching programmes, assigning counsellors, and following up.",
    features: [
      "Student enquiry processing.",
      "Education requirement extraction.",
      "Course matching.",
      "Lead prioritisation.",
      "Counsellor assignment.",
      "Personalised response preparation.",
      "Counselling follow-up.",
    ],
    ctaLabel: "Explore Education Automation",
    href: "/ai-automation/education-ai",
  },
];

const PROCESS_STAGES = [
  {
    step: "01",
    title: "ENQUIRY RECEIVED",
    detail: "Web forms, portals, or inbound messages arrive in one unified intake structure.",
    Icon: Inbox,
  },
  {
    step: "02",
    title: "INFORMATION ANALYSED",
    detail: "Customer preferences, budgets, dates, and urgency cues are structured clearly.",
    Icon: Cpu,
  },
  {
    step: "03",
    title: "AUTOMATION RULES APPLIED",
    detail: "Inventory search, slot checks, scoring rules, and routing logic execute consistently.",
    Icon: ClipboardCheck,
  },
  {
    step: "04",
    title: "ACTION PREPARED",
    detail: "Drafted responses, matched records, and suggested next steps are queued for review.",
    Icon: Send,
  },
  {
    step: "05",
    title: "TEAM NOTIFIED",
    detail: "The right advisor, front-desk coordinator, or counsellor receives an actionable brief.",
    Icon: Bell,
  },
];

export default function AutomationLanding() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <AutomationHero
        label="Scalix Labs AI Automation Demo Centre"
        heading="AI THAT WORKS BEHIND YOUR BUSINESS."
        subheading="Automate enquiries. Simplify operations. Improve customer experiences. Give your team more time to focus on growth."
        description="Explore interactive automation experiences designed around real business challenges in real estate, healthcare, and education."
        primaryCtaLabel="Explore Automation Demos"
        primaryCtaHref="#automation-demos"
        secondaryCtaLabel="Build My Business Automation"
        secondaryCtaHref="#automation-enquiry"
      />

      {/* Transparency banner */}
      <section className="bg-white border-b border-slate-200 py-5">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <DemoDisclaimer compact />
        </div>
      </section>

      {/* Three interactive demos */}
      <section id="automation-demos" className="py-16 md:py-20 bg-slate-50">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="max-w-3xl mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-primary mb-2">
              Interactive Industry Workflows
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-[#0B1426] mb-3">
              Choose an Automation Experience
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Enter sample customer details, run each simulated workflow step by step, and inspect
              the exact decisions, records, and drafted responses produced by the system.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {DEMO_CARDS.map((card) => (
              <AutomationCard key={card.href} {...card} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works section */}
      <section className="py-16 md:py-20 bg-white border-y border-slate-200">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="max-w-3xl mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-primary mb-2">
              How It Works
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-[#0B1426] mb-4">
              FROM MANUAL TASKS TO INTELLIGENT WORKFLOWS.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Practical workflow automation can reduce repetitive manual work, improve response
              consistency across channels, and help your team manage inbound enquiries more
              efficiently—without forcing staff to copy data manually between tools.
            </p>
          </div>

          {/* Visual horizontal flow on desktop, stacked on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROCESS_STAGES.map((stage, idx) => (
              <div
                key={stage.step}
                className="relative rounded-2xl border border-slate-200 bg-slate-50/80 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
                      <stage.Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-bold text-slate-400">{stage.step}</span>
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1426] mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{stage.detail}</p>
                </div>

                {idx < PROCESS_STAGES.length - 1 && (
                  <div
                    className="hidden lg:flex items-center justify-center absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white border border-slate-200 shadow-sm text-primary"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA + Business Enquiry */}
      <AutomationContactSection
        heading="YOUR BUSINESS HAS ITS OWN WORKFLOW. LET'S AUTOMATE IT."
        description="Tell us how your business currently handles enquiries and operations. We will help identify where automation can make a practical difference."
        ctaLabel="Let's Build Your Automation"
        defaultIndustry="Real Estate"
        sourceLabel="AI Automation Landing Page"
      />

      <Footer />
      <WhatsAppButton />
      <LeadFormModal />
    </main>
  );
}

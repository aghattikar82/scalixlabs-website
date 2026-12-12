"use client";

import Link from "next/link";
import { ArrowRight, Bot, Briefcase, Code2, Layers, MessageSquare } from "lucide-react";

const sections = [
  {
    eyebrow: "Engineering & Growth",
    title: "Services & Web Development",
    description:
      "Full-stack websites, custom SaaS applications, technical SEO/GEO, and measurable digital marketing tailored to your business goals.",
    href: "/services",
    cta: "Explore All Services",
    icon: Code2,
  },
  {
    eyebrow: "Interactive Lab",
    title: "AI Automation Demo Centre",
    description:
      "Test live front-end workflow simulations for Real Estate lead conversion, Healthcare scheduling, and Education admissions.",
    href: "/ai-automation",
    cta: "Try Live AI Demos",
    icon: Bot,
  },
  {
    eyebrow: "Case Studies",
    title: "Selected Client Platforms",
    description:
      "Inspect how we architected platforms for YUKTA VERSE, SLN Homes, and V2 Properties to drive real business inquiries.",
    href: "/work",
    cta: "View Client Work",
    icon: Briefcase,
  },
  {
    eyebrow: "Process & Scoping",
    title: "Packages, Process & FAQs",
    description:
      "Compare feature-structured growth packages, estimate project ROI, and understand our 6-stage engineering methodology.",
    href: "/packages",
    cta: "View Growth Packages",
    icon: Layers,
  },
];

export default function HomeDirectory() {
  return (
    <section className="py-20 bg-background border-b border-white/10">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-growth mb-3">
              What We Build
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
              Structured Around Clear Outcomes
            </h2>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-white transition-colors shrink-0"
          >
            <span>How Scalix Labs Works &amp; FAQs</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {sections.map((sec) => (
            <Link
              key={sec.href}
              href={sec.href}
              className="group rounded-2xl border border-white/10 bg-[#0F1A30]/70 hover:bg-[#0F1A30] hover:border-primary/40 p-7 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {sec.eyebrow}
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-gray-300 group-hover:text-white">
                    <sec.icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-2.5">{sec.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">{sec.description}</p>
              </div>

              <div className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                <span>{sec.cta}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>

        {/* Clean Direct Contact Strip */}
        <div className="rounded-2xl border border-white/10 bg-[#0F1A30] p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-1.5">
              Ready to build your website, custom software, or AI workflow?
            </h3>
            <p className="text-sm text-gray-300">
              Schedule a free strategy consultation or send your project requirements directly.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-primary hover:bg-blue-700 text-white font-semibold text-sm transition-colors"
            >
              <span>Go to Contact Page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("open-lead-form", { detail: "Homepage CTA Strip" })
                )
              }
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white font-semibold text-sm transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-growth" aria-hidden="true" />
              <span>Quick Strategy Call</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

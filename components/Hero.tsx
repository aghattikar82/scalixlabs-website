"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, BarChart2, Bot, Building2, Code2, Compass } from "lucide-react";

const capabilityRoutes = [
  {
    code: "01",
    title: "Services & Web Engineering",
    detail: "Next.js websites, custom business software, SEO/GEO & performance growth.",
    href: "/services",
    icon: Code2,
  },
  {
    code: "02",
    title: "AI Automation Demo Centre",
    detail: "Interactive workflow demos for Real Estate, Healthcare & Education.",
    href: "/ai-automation",
    icon: Bot,
    badge: "Interactive",
  },
  {
    code: "03",
    title: "Selected Client Case Studies",
    detail: "Production platforms delivered for YUKTA VERSE, SLN Homes & V2 Properties.",
    href: "/work",
    icon: Building2,
  },
  {
    code: "04",
    title: "Growth Packages & Scoping",
    detail: "Feature-structured plans and custom automation roadmaps.",
    href: "/packages",
    icon: Compass,
  },
];

export default function Hero() {
  return (
    <section className="relative bg-background border-b border-white/10 pt-32 pb-20 md:pt-40 md:pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Executive Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-growth mb-6">
              <span className="w-2 h-2 rounded-full bg-growth" aria-hidden="true" />
              <span>Web Engineering • Custom Software • SMB AI Automation</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-heading font-extrabold tracking-tight text-white leading-[1.06] mb-6">
              Scalix Labs.
              <span className="block text-gray-300 font-bold mt-2">
                Websites, Custom Software &amp;{" "}
                <span className="text-primary">AI Automation.</span>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-gray-300 max-w-2xl leading-relaxed mb-9">
              We build high-performance websites, bespoke software platforms, and practical AI
              automation workflows for small and medium businesses—engineered for search visibility,
              clean operations, and measurable lead conversion.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent("open-lead-form", { detail: "Hero - Strategy Call" })
                  )
                }
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-primary hover:bg-blue-700 text-white rounded-lg font-semibold text-sm sm:text-base transition-colors"
              >
                <span>Book a Strategy Call</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-white rounded-lg font-semibold text-sm sm:text-base transition-colors"
              >
                <BarChart2 className="w-4 h-4 text-growth" aria-hidden="true" />
                <span>Explore Case Studies</span>
              </Link>
            </div>

            {/* Clean Architectural Metrics Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-white/10">
              <div>
                <div className="text-xl font-heading font-bold text-white">4,500+</div>
                <div className="text-xs text-gray-400 mt-0.5">Qualified Business Inquiries</div>
              </div>
              <div>
                <div className="text-xl font-heading font-bold text-white">Next.js &amp; SaaS</div>
                <div className="text-xs text-gray-400 mt-0.5">Full-Stack Web Engineering</div>
              </div>
              <div>
                <div className="text-xl font-heading font-bold text-white">SEO, GEO &amp; AIO</div>
                <div className="text-xs text-gray-400 mt-0.5">Search &amp; AI Visibility Systems</div>
              </div>
            </div>
          </div>

          {/* Right Multi-Page Capabilities Directory Panel */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#0F1A30] p-6 sm:p-7">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-gray-400">
                    Explore Scalix Labs
                  </div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    Capabilities &amp; Interactive Demos
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="text-xs font-semibold text-primary hover:text-blue-400 transition-colors"
                >
                  Contact Us →
                </Link>
              </div>

              <div className="space-y-3">
                {capabilityRoutes.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group block rounded-xl border border-white/10 bg-background/70 hover:bg-background hover:border-primary/50 p-4 transition-all"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-primary shrink-0 mt-0.5">
                          <item.icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-mono text-gray-500">{item.code}</span>
                            <h2 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                              {item.title}
                            </h2>
                            {item.badge && (
                              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-growth/15 text-growth border border-growth/30">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-400 mt-1 leading-relaxed">{item.detail}</p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-gray-500 group-hover:text-white shrink-0 mt-1 transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

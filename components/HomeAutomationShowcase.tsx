import Link from "next/link";
import { ArrowRight, Building2, Check, GraduationCap, PlayCircle, Stethoscope } from "lucide-react";

const demos = [
  {
    tag: "Demo 01 • Real Estate",
    title: "AI Lead Conversion",
    summary:
      "Qualifies buyer budgets, filters sample inventory cleanly, scores urgency, prepares CRM payloads, and drafts WhatsApp follow-ups.",
    highlights: ["10-step live simulation", "Deterministic HOT/WARM/COLD score", "Budget cap property match"],
    href: "/ai-automation/real-estate-ai",
    cta: "Try Real Estate Demo",
    Icon: Building2,
  },
  {
    tag: "Demo 02 • Healthcare",
    title: "AI Appointment Assistant",
    summary:
      "Routes patient enquiries by department, checks sample doctor rosters, prevents session double-bookings, and handles reschedules.",
    highlights: ["Two-stage scheduling flow", "Duplicate slot prevention", "Reschedule & cancel support"],
    href: "/ai-automation/healthcare-ai",
    cta: "Try Healthcare Demo",
    Icon: Stethoscope,
  },
  {
    tag: "Demo 03 • Education",
    title: "AI Admissions Assistant",
    summary:
      "Extracts academic level, budget, and study destination preferences, highlights programme gaps, and routes to the right counsellor.",
    highlights: ["Programme match & gap checks", "Counsellor routing logic", "Chat response & CRM draft"],
    href: "/ai-automation/education-ai",
    cta: "Try Education Demo",
    Icon: GraduationCap,
  },
];

export default function HomeAutomationShowcase() {
  return (
    <section className="py-20 bg-[#070D1B] border-y border-white/10">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-growth mb-3">
              <PlayCircle className="w-4 h-4" aria-hidden="true" />
              <span>Interactive Workflow Lab</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white leading-tight mb-4">
              Test Our <span className="text-primary">AI Automation</span> Workflows Live
            </h2>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              See exactly how enquiries are validated, scored, matched, and prepared before your team
              ever steps in—across Real Estate, Healthcare, and Education.
            </p>
          </div>

          <Link
            href="/ai-automation"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-primary hover:bg-blue-700 text-white font-semibold text-sm transition-colors shrink-0"
          >
            <span>Open Full Demo Centre</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {demos.map((demo) => (
            <div
              key={demo.href}
              className="rounded-2xl border border-white/10 bg-[#0B1426] p-6 sm:p-7 flex flex-col justify-between hover:border-primary/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center text-primary">
                    <demo.Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    {demo.tag}
                  </span>
                </div>

                <h3 className="text-xl font-heading font-bold text-white mb-2.5">{demo.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-5">{demo.summary}</p>

                <ul className="space-y-2 border-t border-white/10 pt-4 mb-6">
                  {demo.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs text-gray-300">
                      <Check className="w-3.5 h-3.5 text-growth shrink-0" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={demo.href}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-primary hover:border-primary text-white text-sm font-semibold transition-colors"
              >
                <span>{demo.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>

        {/* Cross-links bar to Packages & About/Process pages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          <Link
            href="/services"
            className="rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] px-5 py-4 flex items-center justify-between transition-colors group"
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary">Full Stack</div>
              <div className="text-sm font-semibold text-white mt-0.5">All Services &amp; Software Engineering</div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
          </Link>

          <Link
            href="/packages"
            className="rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] px-5 py-4 flex items-center justify-between transition-colors group"
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-growth">Custom Scoping</div>
              <div className="text-sm font-semibold text-white mt-0.5">Growth Packages &amp; ROI Calculator</div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
          </Link>

          <Link
            href="/about"
            className="rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] px-5 py-4 flex items-center justify-between transition-colors group"
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400">How We Work</div>
              <div className="text-sm font-semibold text-white mt-0.5">Process, Engineering &amp; FAQs</div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
          </Link>
        </div>
      </div>
    </section>
  );
}

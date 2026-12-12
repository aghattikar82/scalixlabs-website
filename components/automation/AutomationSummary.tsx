import { ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";

interface AutomationSummaryProps {
  heading?: string;
  items: string[];
  onReset: () => void;
  resetLabel?: string;
  ctaHeading: string;
  ctaButtonLabel: string;
  ctaHref?: string;
}

export default function AutomationSummary({
  heading = "Final Automation Report",
  items,
  onReset,
  resetLabel = "RUN ANOTHER DEMO",
  ctaHeading,
  ctaButtonLabel,
  ctaHref = "#automation-enquiry",
}: AutomationSummaryProps) {
  return (
    <section
      aria-label={heading}
      className="rounded-2xl bg-[#0B1426] text-white border border-slate-800 p-6 md:p-8 shadow-sm"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-400">
            Workflow Summary
          </span>
          <h3 className="text-2xl font-heading font-bold text-white mt-1">{heading}</h3>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-xs sm:text-sm font-semibold text-white transition-colors"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{resetLabel}</span>
        </button>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2.5 rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-slate-100"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="rounded-xl bg-blue-600/15 border border-blue-500/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h4 className="text-base md:text-lg font-heading font-bold text-white">{ctaHeading}</h4>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            We design production automations tailored to your actual tools, CRM, and team workflow.
          </p>
        </div>
        <a
          href={ctaHref}
          className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary hover:bg-blue-600 text-white text-sm font-semibold transition-colors"
        >
          <span>{ctaButtonLabel}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

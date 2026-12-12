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
      className="rounded-2xl bg-[#0B1426] text-white border border-slate-800 p-5 md:p-6 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-400">
            Workflow Complete
          </span>
          <h3 className="text-lg md:text-xl font-heading font-bold text-white">{heading}</h3>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-semibold text-white transition-colors shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{resetLabel}</span>
        </button>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 my-4">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2 rounded-lg bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-slate-100"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="rounded-xl bg-blue-600/15 border border-blue-500/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="text-sm md:text-base font-heading font-bold text-white">{ctaHeading}</h4>
          <p className="text-xs text-slate-300 mt-0.5">
            We design production automations tailored to your actual tools, CRM, and team workflow.
          </p>
        </div>
        <a
          href={ctaHref}
          className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-blue-600 text-white text-xs sm:text-sm font-semibold transition-colors"
        >
          <span>{ctaButtonLabel}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

import { Flame, Gauge, Snowflake, Sun } from "lucide-react";
import { LeadScoreResult } from "@/lib/automation/types";

interface LeadScoreCardProps {
  title?: string;
  result: LeadScoreResult;
}

const CATEGORY_STYLES = {
  HOT: {
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    bar: "bg-rose-600",
    Icon: Flame,
    description: "High intent — prioritise immediate outreach.",
  },
  WARM: {
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    bar: "bg-amber-500",
    Icon: Sun,
    description: "Moderate intent — structured follow-up recommended.",
  },
  COLD: {
    badge: "bg-sky-50 text-sky-700 border-sky-200",
    bar: "bg-sky-500",
    Icon: Snowflake,
    description: "Exploratory stage — add to nurture sequence.",
  },
};

export default function LeadScoreCard({
  title = "Lead Prioritisation & Score",
  result,
}: LeadScoreCardProps) {
  const style = CATEGORY_STYLES[result.category];
  const CategoryIcon = style.Icon;

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm h-full flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
            <Gauge className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h4 className="text-sm font-heading font-bold text-[#0B1426]">{title}</h4>
            <p className="text-[11px] text-slate-500">Rule-based scoring</p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${style.badge}`}
        >
          <CategoryIcon className="w-3 h-3" aria-hidden="true" />
          <span>{result.category}</span>
        </span>
      </div>

      <div className="mb-3 rounded-xl bg-slate-50 border border-slate-200 p-3">
        <div className="flex items-baseline justify-between mb-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Score
          </span>
          <div className="text-xl font-heading font-extrabold text-[#0B1426]">
            {result.score}
            <span className="text-xs font-medium text-slate-500"> / 100</span>
          </div>
        </div>
        <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${style.bar}`}
            style={{ width: `${result.score}%` }}
          />
        </div>
        <p className="mt-1.5 text-[11px] text-slate-600">{style.description}</p>
      </div>

      <ul className="space-y-1.5 flex-1">
        {result.reasons.map((reason) => (
          <li
            key={reason.label}
            className="rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#0B1426]">
              <span>{reason.label}</span>
              <span className="text-primary shrink-0">
                +{reason.points}/{reason.maxPoints}
              </span>
            </div>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{reason.explanation}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

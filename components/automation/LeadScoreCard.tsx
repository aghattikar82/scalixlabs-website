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
    description: "High intent — prioritise immediate advisor outreach.",
  },
  WARM: {
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    bar: "bg-amber-500",
    Icon: Sun,
    description: "Moderate intent — structured follow-up and information sharing recommended.",
  },
  COLD: {
    badge: "bg-sky-50 text-sky-700 border-sky-200",
    bar: "bg-sky-500",
    Icon: Snowflake,
    description: "Exploratory stage — add to educational nurture sequence.",
  },
};

export default function LeadScoreCard({
  title = "Lead Prioritisation & Score",
  result,
}: LeadScoreCardProps) {
  const style = CATEGORY_STYLES[result.category];
  const CategoryIcon = style.Icon;

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
            <Gauge className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h4 className="text-base font-heading font-bold text-[#0B1426]">{title}</h4>
            <p className="text-xs text-slate-500">Deterministic rule-based scoring</p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${style.badge}`}
        >
          <CategoryIcon className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{result.category} LEAD</span>
        </span>
      </div>

      {/* Score Bar */}
      <div className="mb-5 rounded-xl bg-slate-50 border border-slate-200 p-4">
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Calculated Score
          </span>
          <div className="text-2xl font-heading font-extrabold text-[#0B1426]">
            {result.score}
            <span className="text-sm font-medium text-slate-500"> / 100</span>
          </div>
        </div>
        <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${style.bar}`}
            style={{ width: `${result.score}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-slate-600">{style.description}</p>
      </div>

      {/* Score Breakdown */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
          Transparent Score Breakdown
        </p>
        <ul className="space-y-2.5">
          {result.reasons.map((reason) => (
            <li
              key={reason.label}
              className="rounded-lg border border-slate-100 bg-slate-50/70 px-3.5 py-2.5"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#0B1426]">
                <span>{reason.label}</span>
                <span className="text-primary">
                  +{reason.points} / {reason.maxPoints} pts
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1">{reason.explanation}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import { CalendarClock, UserCheck } from "lucide-react";

interface FollowUpField {
  label: string;
  value: string;
}

interface FollowUpCardProps {
  title: string;
  badgeText: string;
  fields: FollowUpField[];
  recommendedActionLabel?: string;
  recommendedAction: string;
}

export default function FollowUpCard({
  title,
  badgeText,
  fields,
  recommendedActionLabel = "Recommended Next Action",
  recommendedAction,
}: FollowUpCardProps) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm h-full flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
              <CalendarClock className="w-4 h-4" aria-hidden="true" />
            </div>
            <h4 className="text-sm font-heading font-bold text-[#0B1426]">{title}</h4>
          </div>

          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
            {badgeText}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
          {fields.map((f) => (
            <div key={f.label} className="rounded-lg bg-slate-50 border border-slate-100 px-3 py-2">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                {f.label}
              </div>
              <div className="text-xs font-semibold text-[#0B1426] mt-0.5 flex items-center gap-1.5">
                <UserCheck className="w-3 h-3 text-primary shrink-0" aria-hidden="true" />
                <span className="break-words">{f.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50/60 px-3.5 py-2.5">
        <div className="text-[10px] font-bold uppercase tracking-wider text-blue-900 mb-0.5">
          {recommendedActionLabel}
        </div>
        <p className="text-xs text-slate-700 leading-relaxed">{recommendedAction}</p>
      </div>
    </div>
  );
}

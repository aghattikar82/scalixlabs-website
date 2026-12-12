import { AlertTriangle, Building2, CheckCircle2, GraduationCap, MapPin } from "lucide-react";
import { CourseMatchItem } from "@/lib/automation/educationAutomation";
import { PropertyMatchOutput } from "@/lib/automation/realEstateAutomation";

interface PropertyMatchesProps {
  kind: "real-estate";
  data: PropertyMatchOutput;
}

interface CourseMatchesProps {
  kind: "education";
  strongMatches: CourseMatchItem[];
  alternativeMatches: CourseMatchItem[];
}

type MatchResultsProps = PropertyMatchesProps | CourseMatchesProps;

export default function MatchResults(props: MatchResultsProps) {
  if (props.kind === "real-estate") {
    const { exactMatches, alternativeMatches, excludedOverBudgetCount } = props.data;
    const hasAny = exactMatches.length > 0 || alternativeMatches.length > 0;

    return (
      <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm h-full flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
              <Building2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-sm font-heading font-bold text-[#0B1426]">
                Matched Property Inventory
              </h4>
              <p className="text-[11px] text-slate-500">Demo data • Budget cap enforced</p>
            </div>
          </div>

          {excludedOverBudgetCount > 0 && (
            <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
              {excludedOverBudgetCount} over-budget excluded
            </span>
          )}
        </div>

        {!hasAny ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
            No sample properties match that exact budget and unit type without exceeding your budget
            ceiling. Advisor receives this gap alert for manual curation.
          </div>
        ) : (
          <div className="space-y-3 overflow-y-auto max-h-[340px] pr-1">
            {[...exactMatches, ...alternativeMatches].map((item) => (
              <div
                key={item.property.id}
                className={`rounded-xl border p-3.5 ${
                  item.matchType === "Perfect Match"
                    ? "border-emerald-200 bg-emerald-50/35"
                    : "border-slate-200 bg-slate-50/60"
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div>
                    <span
                      className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-1 ${
                        item.matchType === "Perfect Match"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {item.matchType}
                    </span>
                    <h5 className="text-sm font-bold text-[#0B1426]">{item.property.projectName}</h5>
                    <p className="text-[11px] text-slate-600 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" aria-hidden="true" />
                      <span>{item.property.microMarketLabel}</span>
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-sm font-heading font-bold text-primary">
                      {item.property.priceDisplay}
                    </div>
                    <div className="text-[11px] text-slate-600">
                      {item.property.propertyType} • {item.property.areaSqFt}
                    </div>
                  </div>
                </div>

                <ul className="space-y-0.5 border-t border-slate-200/70 pt-2 mt-2">
                  {item.matchReasons.map((r) => (
                    <li key={r} className="flex items-start gap-1.5 text-[11px] text-slate-700">
                      <CheckCircle2
                        className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const { strongMatches, alternativeMatches } = props;
  const hasAny = strongMatches.length > 0 || alternativeMatches.length > 0;

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm h-full flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
          <GraduationCap className="w-4 h-4" aria-hidden="true" />
        </div>
        <div>
          <h4 className="text-sm font-heading font-bold text-[#0B1426]">
            Illustrative Programme Matches
          </h4>
          <p className="text-[11px] text-slate-500">Sample programmes & indicative fees only</p>
        </div>
      </div>

      {!hasAny ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
          None of the sample programmes match this exact destination, subject, and budget
          combination. The assigned counsellor receives these gaps to propose pathways.
        </div>
      ) : (
        <div className="space-y-3 overflow-y-auto max-h-[340px] pr-1">
          {[...strongMatches, ...alternativeMatches].map((item) => (
            <div
              key={item.course.id}
              className={`rounded-xl border p-3.5 ${
                item.alignment === "Strong Match"
                  ? "border-emerald-200 bg-emerald-50/35"
                  : "border-slate-200 bg-slate-50/60"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div>
                  <span
                    className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-1 ${
                      item.alignment === "Strong Match"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    {item.alignment}
                  </span>
                  <h5 className="text-sm font-bold text-[#0B1426]">{item.course.courseName}</h5>
                  <p className="text-[11px] text-slate-600">
                    {item.course.destination} • {item.course.duration}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xs font-heading font-bold text-primary">
                    {item.course.indicativeFeeDisplay}
                  </div>
                  <div className="text-[10px] text-slate-500">{item.course.intakeInfo}</div>
                </div>
              </div>

              <div className="space-y-1 border-t border-slate-200/70 pt-2 mt-2">
                {item.matchReasons.map((reason) => (
                  <div key={reason} className="flex items-start gap-1.5 text-[11px] text-slate-700">
                    <CheckCircle2
                      className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{reason}</span>
                  </div>
                ))}
                {item.mismatchNotes.map((note) => (
                  <div key={note} className="flex items-start gap-1.5 text-[11px] text-amber-900">
                    <AlertTriangle
                      className="w-3 h-3 text-amber-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

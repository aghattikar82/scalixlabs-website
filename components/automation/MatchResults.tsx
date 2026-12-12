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
      <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
              <Building2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-base font-heading font-bold text-[#0B1426]">
                Matched Sample Property Inventory
              </h4>
              <p className="text-xs text-slate-500">
                Demonstration inventory only • Budget ceiling respected
              </p>
            </div>
          </div>

          {excludedOverBudgetCount > 0 && (
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
              {excludedOverBudgetCount} over-budget listing(s) excluded
            </span>
          )}
        </div>

        {!hasAny ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            No sample properties in the demonstration inventory match that exact budget and
            configuration combination without exceeding your budget ceiling. In production, the
            advisor receives this gap alert immediately for manual curation.
          </div>
        ) : (
          <div className="space-y-4">
            {[...exactMatches, ...alternativeMatches].map((item) => (
              <div
                key={item.property.id}
                className={`rounded-xl border p-4 ${
                  item.matchType === "Perfect Match"
                    ? "border-emerald-200 bg-emerald-50/35"
                    : "border-slate-200 bg-slate-50/60"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <span
                      className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1.5 ${
                        item.matchType === "Perfect Match"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {item.matchType}
                    </span>
                    <h5 className="text-base font-bold text-[#0B1426]">
                      {item.property.projectName}
                    </h5>
                    <p className="text-xs text-slate-600 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>{item.property.microMarketLabel}</span>
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="text-base font-heading font-bold text-primary">
                      {item.property.priceDisplay}
                    </div>
                    <div className="text-xs font-medium text-slate-600">
                      {item.property.propertyType} • {item.property.areaSqFt}
                    </div>
                    <div className="text-[11px] text-slate-500">{item.property.availability}</div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 mb-3">{item.property.shortDescription}</p>

                <div className="border-t border-slate-200/80 pt-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    Why Matched
                  </p>
                  <ul className="space-y-1">
                    {item.matchReasons.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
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
    <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
            <GraduationCap className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h4 className="text-base font-heading font-bold text-[#0B1426]">
              Illustrative Programme Matches
            </h4>
            <p className="text-xs text-slate-500">
              Sample demonstration programmes & indicative tuition only
            </p>
          </div>
        </div>
      </div>

      {!hasAny ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          None of the sample programmes match this exact destination, subject, and budget
          combination cleanly. The assigned counsellor receives these gaps to suggest tailored
          pathways.
        </div>
      ) : (
        <div className="space-y-4">
          {[...strongMatches, ...alternativeMatches].map((item) => (
            <div
              key={item.course.id}
              className={`rounded-xl border p-4 ${
                item.alignment === "Strong Match"
                  ? "border-emerald-200 bg-emerald-50/35"
                  : "border-slate-200 bg-slate-50/60"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                <div>
                  <span
                    className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1.5 ${
                      item.alignment === "Strong Match"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    {item.alignment}
                  </span>
                  <h5 className="text-base font-bold text-[#0B1426]">{item.course.courseName}</h5>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {item.course.institutionLabel} • {item.course.destination}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-sm font-heading font-bold text-primary">
                    {item.course.indicativeFeeDisplay}
                  </div>
                  <div className="text-xs text-slate-600">
                    Duration: {item.course.duration} • {item.course.intakeInfo}
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-600 mb-3">{item.course.eligibilityNote}</p>

              <div className="space-y-2 border-t border-slate-200/80 pt-2.5">
                {item.matchReasons.length > 0 && (
                  <ul className="space-y-1">
                    {item.matchReasons.map((reason) => (
                      <li key={reason} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.mismatchNotes.length > 0 && (
                  <ul className="space-y-1 pt-1">
                    {item.mismatchNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2 text-xs text-amber-900">
                        <AlertTriangle
                          className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

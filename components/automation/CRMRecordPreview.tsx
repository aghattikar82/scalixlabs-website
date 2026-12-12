import { useState } from "react";
import { Code2, Database } from "lucide-react";

interface CRMRecordPreviewProps {
  title?: string;
  badgeText?: string;
  record: Record<string, string | number | string[]>;
}

export default function CRMRecordPreview({
  title = "Simulated CRM Record",
  badgeText = "SIMULATED CRM UPDATE — NO EXTERNAL CRM CONNECTED",
  record,
}: CRMRecordPreviewProps) {
  const [showJson, setShowJson] = useState(false);

  const formatKey = (key: string) =>
    key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase());

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
            <Database className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h4 className="text-base font-heading font-bold text-[#0B1426]">{title}</h4>
            <p className="text-xs text-slate-500">Generated locally in browser memory</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowJson((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-blue-700 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
        >
          <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{showJson ? "Structured View" : "View JSON"}</span>
        </button>
      </div>

      <div className="mb-4 rounded-lg bg-amber-50 border border-amber-200 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-amber-900">
        {badgeText}
      </div>

      {showJson ? (
        <pre className="rounded-xl bg-[#0B1426] text-slate-100 p-4 text-xs overflow-x-auto leading-relaxed">
          {JSON.stringify(record, null, 2)}
        </pre>
      ) : (
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.entries(record).map(([key, val]) => (
            <div key={key} className="rounded-lg bg-slate-50 border border-slate-100 px-3.5 py-2.5">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {formatKey(key)}
              </dt>
              <dd className="text-xs sm:text-sm font-semibold text-[#0B1426] mt-0.5 break-words">
                {Array.isArray(val) ? (val.length > 0 ? val.join(", ") : "None") : String(val)}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

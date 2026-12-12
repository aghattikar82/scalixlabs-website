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
    <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm h-full flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
            <Database className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h4 className="text-sm font-heading font-bold text-[#0B1426]">{title}</h4>
            <p className="text-[11px] text-slate-500">Generated locally in memory</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowJson((prev) => !prev)}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:text-blue-700 px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50"
        >
          <Code2 className="w-3 h-3" aria-hidden="true" />
          <span>{showJson ? "Table" : "JSON"}</span>
        </button>
      </div>

      <div className="mb-3 rounded-lg bg-amber-50 border border-amber-200 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-900">
        {badgeText}
      </div>

      {showJson ? (
        <pre className="rounded-xl bg-[#0B1426] text-slate-100 p-3.5 text-[11px] overflow-auto max-h-[260px] leading-relaxed flex-1">
          {JSON.stringify(record, null, 2)}
        </pre>
      ) : (
        <dl className="grid grid-cols-2 gap-2 overflow-y-auto max-h-[260px] pr-1">
          {Object.entries(record).map(([key, val]) => (
            <div key={key} className="rounded-lg bg-slate-50 border border-slate-100 px-2.5 py-2">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 truncate">
                {formatKey(key)}
              </dt>
              <dd className="text-xs font-semibold text-[#0B1426] mt-0.5 break-words">
                {Array.isArray(val) ? (val.length > 0 ? val.join(", ") : "None") : String(val)}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

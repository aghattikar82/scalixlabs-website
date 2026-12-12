import { Info } from "lucide-react";

interface DemoDisclaimerProps {
  compact?: boolean;
}

export default function DemoDisclaimer({ compact = false }: DemoDisclaimerProps) {
  return (
    <div
      role="note"
      aria-label="Demonstration environment notice"
      className={`rounded-xl border border-amber-200 bg-amber-50/95 text-slate-800 ${
        compact ? "px-4 py-3 text-xs" : "px-5 py-4 text-sm"
      }`}
    >
      <div className="flex items-start gap-3">
        <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <span className="font-semibold text-slate-900">Transparency Notice: </span>
          Interactive demonstration only. All records, properties, doctors, courses, appointments,
          messages, and workflow actions shown here are sample data. No real WhatsApp messages are
          sent, appointments are booked, CRM records are updated, or external systems are accessed.
        </p>
      </div>
    </div>
  );
}

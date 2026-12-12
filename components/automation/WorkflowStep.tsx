import { AlertCircle, CheckCircle2, Circle, Loader2 } from "lucide-react";
import { WorkflowStepItem } from "@/lib/automation/types";

interface WorkflowStepProps {
  step: WorkflowStepItem;
  isLast: boolean;
}

const STATUS_META = {
  pending: {
    label: "Pending",
    badgeClass: "bg-slate-100 text-slate-600 border-slate-200",
    rowClass: "border-slate-200 bg-slate-50/50 opacity-75",
    iconClass: "text-slate-400",
  },
  running: {
    label: "Running",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    rowClass: "border-blue-300 bg-blue-50/40 shadow-sm",
    iconClass: "text-primary",
  },
  completed: {
    label: "Completed",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    rowClass: "border-slate-200 bg-white",
    iconClass: "text-emerald-600",
  },
  failed: {
    label: "Failed",
    badgeClass: "bg-red-50 text-red-700 border-red-200",
    rowClass: "border-red-300 bg-red-50/40",
    iconClass: "text-red-600",
  },
};

export default function WorkflowStep({ step, isLast }: WorkflowStepProps) {
  const meta = STATUS_META[step.status];

  return (
    <div className="relative flex gap-3.5">
      {/* Vertical timeline spine */}
      <div className="flex flex-col items-center pt-1">
        <div
          className={`w-7 h-7 rounded-full border flex items-center justify-center bg-white shrink-0 ${
            step.status === "running"
              ? "border-blue-400"
              : step.status === "completed"
                ? "border-emerald-300"
                : step.status === "failed"
                  ? "border-red-300"
                  : "border-slate-200"
          }`}
          aria-hidden="true"
        >
          {step.status === "pending" && <Circle className={`w-3.5 h-3.5 ${meta.iconClass}`} />}
          {step.status === "running" && (
            <Loader2 className={`w-4 h-4 animate-spin ${meta.iconClass}`} />
          )}
          {step.status === "completed" && <CheckCircle2 className={`w-4 h-4 ${meta.iconClass}`} />}
          {step.status === "failed" && <AlertCircle className={`w-4 h-4 ${meta.iconClass}`} />}
        </div>
        {!isLast && (
          <div
            className={`w-px flex-1 my-1 ${
              step.status === "completed" ? "bg-emerald-300" : "bg-slate-200"
            }`}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Card body */}
      <div className={`flex-1 rounded-xl border p-4 mb-3 transition-all ${meta.rowClass}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {step.stepNumber}
            </span>
            <h4 className="text-sm font-bold text-[#0B1426]">{step.title}</h4>
          </div>

          <div className="flex items-center gap-2">
            {step.status === "completed" && step.badgeLabel && (
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                {step.badgeLabel}
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${meta.badgeClass}`}
            >
              {meta.label}
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.description}</p>

        {(step.status === "completed" || step.status === "failed") && step.detail && (
          <p
            className={`mt-2 text-xs font-medium rounded-lg px-3 py-2 border ${
              step.status === "failed"
                ? "bg-red-50 text-red-800 border-red-200"
                : "bg-slate-50 text-slate-700 border-slate-200"
            }`}
          >
            {step.detail}
          </p>
        )}

        {step.status === "completed" && step.highlights && step.highlights.length > 0 && (
          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {step.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-1.5 text-xs"
              >
                <span className="text-slate-500 font-medium">{h.label}: </span>
                <span className="text-[#0B1426] font-semibold">{h.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

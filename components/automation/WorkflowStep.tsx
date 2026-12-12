import { AlertCircle, CheckCircle2, Circle, Loader2 } from "lucide-react";
import { WorkflowStepItem } from "@/lib/automation/types";

interface WorkflowStepProps {
  step: WorkflowStepItem;
  isSelected?: boolean;
  onSelect?: () => void;
}

const STATUS_META = {
  pending: {
    label: "Pending",
    badgeClass: "bg-slate-100 text-slate-500 border-slate-200",
    tileClass: "border-slate-200 bg-slate-50/70 text-slate-500",
    iconClass: "text-slate-400",
  },
  running: {
    label: "Running",
    badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
    tileClass: "border-primary bg-blue-50/70 text-[#0B1426] shadow-sm ring-1 ring-primary/30",
    iconClass: "text-primary",
  },
  completed: {
    label: "Done",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    tileClass: "border-emerald-200 bg-white text-[#0B1426] hover:border-blue-300",
    iconClass: "text-emerald-600",
  },
  failed: {
    label: "Failed",
    badgeClass: "bg-red-50 text-red-700 border-red-200",
    tileClass: "border-red-300 bg-red-50/60 text-red-900",
    iconClass: "text-red-600",
  },
};

export default function WorkflowStep({
  step,
  isSelected = false,
  onSelect,
}: WorkflowStepProps) {
  const meta = STATUS_META[step.status];

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full text-left rounded-xl border p-3 transition-all flex flex-col justify-between min-h-[92px] focus:outline-none focus:ring-2 focus:ring-primary ${
        meta.tileClass
      } ${isSelected ? "ring-2 ring-primary border-primary" : ""}`}
    >
      <div className="flex items-center justify-between gap-1.5 w-full mb-1.5">
        <div className="flex items-center gap-1.5">
          {step.status === "pending" && (
            <Circle className={`w-3.5 h-3.5 shrink-0 ${meta.iconClass}`} aria-hidden="true" />
          )}
          {step.status === "running" && (
            <Loader2
              className={`w-3.5 h-3.5 shrink-0 animate-spin ${meta.iconClass}`}
              aria-hidden="true"
            />
          )}
          {step.status === "completed" && (
            <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${meta.iconClass}`} aria-hidden="true" />
          )}
          {step.status === "failed" && (
            <AlertCircle className={`w-3.5 h-3.5 shrink-0 ${meta.iconClass}`} aria-hidden="true" />
          )}
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            {step.stepNumber}
          </span>
        </div>

        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${meta.badgeClass}`}
        >
          {meta.label}
        </span>
      </div>

      <div className="text-xs font-bold leading-snug line-clamp-2">{step.title}</div>
    </button>
  );
}

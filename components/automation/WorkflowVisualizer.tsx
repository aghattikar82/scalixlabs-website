import { FastForward, Play, RotateCcw, ShieldAlert } from "lucide-react";
import { WorkflowStepItem } from "@/lib/automation/types";
import WorkflowStep from "./WorkflowStep";

interface WorkflowVisualizerProps {
  title: string;
  subtitle: string;
  steps: WorkflowStepItem[];
  activeStepIndex: number; // -1 when idle, >= steps.length when all finished
  isRunning: boolean;
  isComplete: boolean;
  hasFailed?: boolean;
  onFastForward?: () => void;
  onReset?: () => void;
}

export default function WorkflowVisualizer({
  title,
  subtitle,
  steps,
  activeStepIndex,
  isRunning,
  isComplete,
  hasFailed = false,
  onFastForward,
  onReset,
}: WorkflowVisualizerProps) {
  const completedCount = steps.filter((s) => s.status === "completed").length;
  const progressPct =
    steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

  return (
    <section
      aria-label={title}
      className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden"
    >
      {/* Top Bar */}
      <div className="bg-[#0B1426] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Simulated Workflow Engine</span>
          </div>
          <h3 className="text-lg font-heading font-bold mt-0.5">{title}</h3>
          <p className="text-xs text-slate-300">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2.5">
          {isRunning && onFastForward && (
            <button
              type="button"
              onClick={onFastForward}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition-colors"
            >
              <FastForward className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Skip Wait</span>
            </button>
          )}
          {(isComplete || hasFailed) && onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Demo</span>
            </button>
          )}
        </div>
      </div>

      {/* Progress Strip */}
      <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4">
        <div className="flex-1">
          <div className="h-2 rounded-full bg-slate-200 overflow-hidden" role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
            <div
              className={`h-full transition-all duration-300 ${
                hasFailed ? "bg-red-500" : isComplete ? "bg-emerald-600" : "bg-primary"
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
        <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
          {hasFailed
            ? "Validation Stopped"
            : isComplete
              ? `${steps.length} / ${steps.length} Steps Complete`
              : isRunning
                ? `Executing Step ${Math.min(activeStepIndex + 1, steps.length)} of ${steps.length}`
                : "Ready to Execute"}
        </span>
      </div>

      {/* Timeline Body */}
      <div className="p-6">
        {hasFailed && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 flex items-start gap-2.5 text-sm text-red-800">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
            <span>Please fix the highlighted form error and re-run the automation.</span>
          </div>
        )}

        <div>
          {steps.map((step, idx) => (
            <WorkflowStep key={step.id} step={step} isLast={idx === steps.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

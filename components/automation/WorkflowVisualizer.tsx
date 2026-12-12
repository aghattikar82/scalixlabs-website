"use client";

import { useEffect, useState } from "react";
import { FastForward, Play, RotateCcw, ShieldAlert } from "lucide-react";
import { WorkflowStepItem } from "@/lib/automation/types";
import WorkflowStep from "./WorkflowStep";

interface WorkflowVisualizerProps {
  title: string;
  subtitle: string;
  steps: WorkflowStepItem[];
  activeStepIndex: number;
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
  const [inspectedIdx, setInspectedIdx] = useState<number>(0);

  // Track running step automatically, or last step once complete
  useEffect(() => {
    if (steps.length === 0) return;
    const failedIdx = steps.findIndex((s) => s.status === "failed");
    if (failedIdx !== -1) {
      setInspectedIdx(failedIdx);
      return;
    }
    if (isRunning && activeStepIndex >= 0 && activeStepIndex < steps.length) {
      setInspectedIdx(activeStepIndex);
    } else if (isComplete) {
      setInspectedIdx(steps.length - 1);
    }
  }, [activeStepIndex, isComplete, isRunning, steps]);

  const completedCount = steps.filter((s) => s.status === "completed").length;
  const progressPct = steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;
  const activeDetailStep = steps[inspectedIdx] || steps[0];

  return (
    <section
      aria-label={title}
      className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden"
    >
      {/* Horizontal Header Bar */}
      <div className="bg-[#0B1426] text-white px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-300 bg-blue-500/10 border border-blue-400/20 px-2.5 py-1 rounded-full">
            <Play className="w-3 h-3" aria-hidden="true" />
            <span>Horizontal Pipeline</span>
          </div>
          <div>
            <h3 className="text-base font-heading font-bold">{title}</h3>
            <p className="text-xs text-slate-300">{subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="text-xs font-semibold text-blue-200 whitespace-nowrap mr-1">
            {hasFailed
              ? "Validation Stopped"
              : isComplete
                ? `${steps.length} / ${steps.length} Complete`
                : isRunning
                  ? `Step ${Math.min(activeStepIndex + 1, steps.length)} / ${steps.length}`
                  : "Ready"}
          </span>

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

      {/* Slim Progress Bar */}
      <div
        className="h-1.5 w-full bg-slate-200 overflow-hidden"
        role="progressbar"
        aria-valuenow={progressPct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full transition-all duration-300 ${
            hasFailed ? "bg-red-500" : isComplete ? "bg-emerald-600" : "bg-primary"
          }`}
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Horizontal Step Grid + Active Step Inspector Strip */}
      <div className="p-4 md:p-5 space-y-4">
        {hasFailed && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 flex items-center gap-2 text-xs font-medium text-red-800">
            <ShieldAlert className="w-4 h-4 shrink-0 text-red-600" aria-hidden="true" />
            <span>Please fix the highlighted validation error above and re-run the workflow.</span>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {steps.map((step, idx) => (
            <WorkflowStep
              key={step.id}
              step={step}
              isSelected={idx === inspectedIdx}
              onSelect={() => setInspectedIdx(idx)}
            />
          ))}
        </div>

        {/* Single-row horizontal step detail inspector */}
        {activeDetailStep && (
          <div
            className={`rounded-xl border px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3 ${
              activeDetailStep.status === "failed"
                ? "bg-red-50 border-red-200"
                : "bg-slate-50 border-slate-200"
            }`}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-0.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  {activeDetailStep.stepNumber}
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#0B1426]">
                  {activeDetailStep.title}
                </span>
                {activeDetailStep.badgeLabel && activeDetailStep.status === "completed" && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                    {activeDetailStep.badgeLabel}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600">
                {activeDetailStep.detail || activeDetailStep.description}
              </p>
            </div>

            {activeDetailStep.status === "completed" &&
              activeDetailStep.highlights &&
              activeDetailStep.highlights.length > 0 && (
                <div className="flex flex-wrap gap-2 shrink-0">
                  {activeDetailStep.highlights.map((h) => (
                    <div
                      key={h.label}
                      className="rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-xs"
                    >
                      <span className="text-slate-500">{h.label}: </span>
                      <span className="font-semibold text-[#0B1426]">{h.value}</span>
                    </div>
                  ))}
                </div>
              )}
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { WorkflowStepItem } from "./types";

export function useWorkflowPlayer(stepDelayMs = 900) {
  const [steps, setSteps] = useState<WorkflowStepItem[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isComplete, setIsComplete] = useState<boolean>(false);
  const [hasFailed, setHasFailed] = useState<boolean>(false);
  const [completedCount, setCompletedCount] = useState<number>(0);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fullStepsRef = useRef<WorkflowStepItem[]>([]);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    fullStepsRef.current = [];
    setSteps([]);
    setActiveIndex(-1);
    setIsRunning(false);
    setIsComplete(false);
    setHasFailed(false);
    setCompletedCount(0);
  }, [clearTimer]);

  const fastForward = useCallback(() => {
    clearTimer();
    const target = fullStepsRef.current;
    if (target.length === 0) return;
    setSteps(target);
    const failed = target.some((s) => s.status === "failed");
    setHasFailed(failed);
    setIsRunning(false);
    setIsComplete(!failed);
    setActiveIndex(target.length);
    setCompletedCount(target.filter((s) => s.status === "completed").length);
  }, [clearTimer]);

  const play = useCallback(
    (finalSteps: WorkflowStepItem[], startIndex = 0, preCompletedOffset = 0) => {
      clearTimer();
      fullStepsRef.current = finalSteps;

      if (finalSteps.length === 0) return;

      const failedIdx = finalSteps.findIndex((s) => s.status === "failed");
      if (failedIdx !== -1) {
        setSteps(finalSteps);
        setActiveIndex(failedIdx);
        setIsRunning(false);
        setIsComplete(false);
        setHasFailed(true);
        setCompletedCount(preCompletedOffset + failedIdx);
        return;
      }

      setHasFailed(false);
      setIsComplete(false);
      setIsRunning(true);

      const initialView = finalSteps.map((s, idx) => ({
        ...s,
        status:
          idx < startIndex
            ? ("completed" as const)
            : idx === startIndex
              ? ("running" as const)
              : ("pending" as const),
      }));
      setSteps(initialView);
      setActiveIndex(startIndex);
      setCompletedCount(preCompletedOffset + startIndex);

      const advance = (currentIdx: number) => {
        timerRef.current = setTimeout(() => {
          const nextIdx = currentIdx + 1;
          setSteps(
            fullStepsRef.current.map((s, idx) => {
              if (idx < nextIdx) return { ...s, status: "completed" };
              if (idx === nextIdx) return { ...s, status: "running" };
              return { ...s, status: "pending" };
            })
          );
          setCompletedCount(preCompletedOffset + nextIdx);

          if (nextIdx >= fullStepsRef.current.length) {
            setActiveIndex(fullStepsRef.current.length);
            setIsRunning(false);
            setIsComplete(true);
          } else {
            setActiveIndex(nextIdx);
            advance(nextIdx);
          }
        }, stepDelayMs);
      };

      advance(startIndex);
    },
    [clearTimer, stepDelayMs]
  );

  return {
    steps,
    activeIndex,
    isRunning,
    isComplete,
    hasFailed,
    completedCount,
    play,
    fastForward,
    reset,
  };
}

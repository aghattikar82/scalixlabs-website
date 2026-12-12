export type WorkflowStepStatus = "pending" | "running" | "completed" | "failed";

export interface WorkflowHighlight {
  label: string;
  value: string;
}

export interface WorkflowStepItem {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  status: WorkflowStepStatus;
  detail?: string;
  badgeLabel?: string;
  highlights?: WorkflowHighlight[];
}

export type LeadCategory = "HOT" | "WARM" | "COLD";

export interface ScoreReason {
  label: string;
  points: number;
  maxPoints: number;
  explanation: string;
}

export interface LeadScoreResult {
  score: number;
  category: LeadCategory;
  reasons: ScoreReason[];
}

export type AutomationExecutionMode = "local-simulation" | "api-webhook";

/**
 * Future-integration boundary:
 * Current UI calls a deterministic local simulator. In production, the same
 * request/response contract can invoke a Next.js API route or n8n webhook.
 */
export interface AutomationServiceAdapter<TInput, TResult> {
  mode: AutomationExecutionMode;
  execute: (input: TInput) => TResult;
}

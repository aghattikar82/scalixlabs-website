import { LeadCategory, LeadScoreResult, ScoreReason } from "./types";
import { EducationFormInput, RealEstateFormInput } from "./validation";

function deriveCategory(score: number): LeadCategory {
  if (score >= 75) return "HOT";
  if (score >= 48) return "WARM";
  return "COLD";
}

export function calculateRealEstateLeadScore(
  input: RealEstateFormInput,
  exactMatchesCount: number,
  nearbyMatchesCount: number
): LeadScoreResult {
  const reasons: ScoreReason[] = [];

  // 1. Buying timeline urgency (max 40)
  const timelineScores: Record<string, { pts: number; note: string }> = {
    "Immediately": { pts: 40, note: "Buyer indicates immediate purchase readiness." },
    "Within 30 days": { pts: 34, note: "High short-term purchase intent within 30 days." },
    "Within 2–3 months": { pts: 24, note: "Active shortlisting phase (2–3 month horizon)." },
    "Within 6 months": { pts: 15, note: "Planned purchase timeline within 6 months." },
    "Just exploring": { pts: 7, note: "Exploratory stage without an immediate purchase window." },
  };
  const tl = timelineScores[input.buyingTimeline] ?? { pts: 10, note: "Timeline assessed." };
  reasons.push({
    label: "Buying Timeline Urgency",
    points: tl.pts,
    maxPoints: 40,
    explanation: tl.note,
  });

  // 2. Inventory & budget alignment (max 32)
  let matchPts = 8;
  let matchNote = "No exact inventory match within budget ceiling; requires advisor curation.";
  if (exactMatchesCount > 0) {
    matchPts = 32;
    matchNote = `${exactMatchesCount} available demonstration project(s) match budget, type, and location.`;
  } else if (nearbyMatchesCount > 0) {
    matchPts = 20;
    matchNote = `${nearbyMatchesCount} alternative demonstration project(s) fit within the stated budget ceiling.`;
  }
  reasons.push({
    label: "Inventory & Budget Fit",
    points: matchPts,
    maxPoints: 32,
    explanation: matchNote,
  });

  // 3. Budget readiness tier (max 15)
  const budgetPoints: Record<string, number> = {
    "Below ₹50 Lakhs": 11,
    "₹50–75 Lakhs": 13,
    "₹75 Lakhs–₹1 Crore": 14,
    "₹1–1.5 Crore": 15,
    "Above ₹1.5 Crore": 15,
  };
  const bPts = budgetPoints[input.budget] ?? 11;
  reasons.push({
    label: "Budget Qualification",
    points: bPts,
    maxPoints: 15,
    explanation: `Defined budget bracket (${input.budget}) helps focus advisor recommendations.`,
  });

  // 4. Location specificity & contact readiness (max 13)
  const locPts = input.preferredLocation !== "Other" ? 6 : 3;
  const contactPts =
    input.mobileNumber.trim() && input.email.trim()
      ? 7
      : input.mobileNumber.trim()
        ? 6
        : input.email.trim()
          ? 4
          : 2;

  reasons.push({
    label: "Location & Contact Readiness",
    points: locPts + contactPts,
    maxPoints: 13,
    explanation:
      input.mobileNumber.trim() || input.email.trim()
        ? `Specific micro-market (${input.preferredLocation}) and follow-up contact details captured.`
        : `Micro-market (${input.preferredLocation}) captured; optional contact details left blank in demo.`,
  });

  const total = Math.min(100, reasons.reduce((acc, r) => acc + r.points, 0));
  return {
    score: total,
    category: deriveCategory(total),
    reasons,
  };
}

export function calculateEducationLeadScore(
  input: EducationFormInput,
  strongMatchesCount: number,
  alternativeMatchesCount: number
): LeadScoreResult {
  const reasons: ScoreReason[] = [];

  // 1. Intake timeline urgency (max 40)
  const intakeScores: Record<string, { pts: number; note: string }> = {
    "Next available intake": { pts: 40, note: "Ready to apply for the upcoming intake cycle." },
    "Within 6 months": { pts: 30, note: "Active shortlisting for an intake within 6 months." },
    "Within 12 months": { pts: 18, note: "Early planning for an intake within the next year." },
    "Just exploring": { pts: 8, note: "Exploratory research stage; nurture workflow recommended." },
  };
  const intake = intakeScores[input.preferredIntake] ?? { pts: 10, note: "Intake preference recorded." };
  reasons.push({
    label: "Intake Timeline",
    points: intake.pts,
    maxPoints: 40,
    explanation: intake.note,
  });

  // 2. Course & destination clarity (max 28)
  const coursePts = input.interestedCourse !== "Other" ? 14 : 4;
  const destPts = input.preferredDestination !== "Open to suggestions" ? 14 : 4;
  reasons.push({
    label: "Study Preference Clarity",
    points: coursePts + destPts,
    maxPoints: 28,
    explanation:
      input.interestedCourse !== "Other" && input.preferredDestination !== "Open to suggestions"
        ? `Clear subject (${input.interestedCourse}) and destination (${input.preferredDestination}) preferences.`
        : "Partial preference flexibility; counsellor shortlisting can narrow options.",
  });

  // 3. Illustrative catalogue match (max 24)
  let matchPts = 6;
  let matchExplanation = "Budget or destination requirements need tailored counsellor alternatives.";
  if (strongMatchesCount > 0) {
    matchPts = 24;
    matchExplanation = `${strongMatchesCount} illustrative sample programme(s) align with level, subject, destination, and budget.`;
  } else if (alternativeMatchesCount > 0) {
    matchPts = 14;
    matchExplanation = `${alternativeMatchesCount} illustrative programme(s) partially match subject/level with budget or location adjustments.`;
  }
  reasons.push({
    label: "Programme Catalogue Fit",
    points: matchPts,
    maxPoints: 24,
    explanation: matchExplanation,
  });

  // 4. Student profile & reachability (max 8)
  const contactPts = input.contactNumber.trim() ? 8 : 4;
  reasons.push({
    label: "Profile Completeness",
    points: contactPts,
    maxPoints: 8,
    explanation: input.contactNumber.trim()
      ? `Education background (${input.educationLevel}) and contact number provided.`
      : `Education background (${input.educationLevel}) provided; contact number omitted for demo.`,
  });

  const total = Math.min(100, reasons.reduce((acc, r) => acc + r.points, 0));
  return {
    score: total,
    category: deriveCategory(total),
    reasons,
  };
}

import {
  DEMO_COUNSELLORS,
  DEMO_COURSE_CATALOGUE,
  DemoCounsellor,
  DemoCourse,
} from "./data/courseCatalogue";
import { calculateEducationLeadScore } from "./scoringRules";
import { LeadScoreResult, WorkflowStepItem } from "./types";
import { EducationFormInput, validateEducationForm } from "./validation";

export interface CourseMatchItem {
  course: DemoCourse;
  alignment: "Strong Match" | "Partial / Alternative Option";
  matchReasons: string[];
  mismatchNotes: string[];
}

export interface EducationCRMRecord {
  recordId: string;
  statusLabel: string;
  studentName: string;
  contactNumber: string;
  educationLevel: string;
  interestedCourse: string;
  preferredDestination: string;
  budget: string;
  preferredIntake: string;
  leadScore: number;
  leadCategory: string;
  assignedCounsellor: string;
  recommendedCourses: string[];
  createdAtLocal: string;
}

export interface EducationFollowUpTask {
  assignedCounsellor: string;
  studentPriority: string;
  suggestedFollowUp: string;
  recommendedNextAction: string;
}

export interface EducationWorkflowResult {
  isValid: boolean;
  errors: Record<string, string>;
  steps: WorkflowStepItem[];
  extractedRequirements?: {
    educationLevel: string;
    interestedCourse: string;
    preferredDestination: string;
    budget: string;
    preferredIntake: string;
  };
  strongMatches?: CourseMatchItem[];
  alternativeMatches?: CourseMatchItem[];
  leadScore?: LeadScoreResult;
  assignedCounsellor?: DemoCounsellor & { assignmentReason: string };
  crmRecord?: EducationCRMRecord;
  studentResponseMessage?: string;
  followUpTask?: EducationFollowUpTask;
}

function getEducationBudgetBounds(budget: string): { min: number; max: number } {
  switch (budget) {
    case "Below ₹5 Lakhs":
      return { min: 0, max: 5 };
    case "₹5–10 Lakhs":
      return { min: 5, max: 10 };
    case "₹10–20 Lakhs":
      return { min: 10, max: 20 };
    case "₹20–35 Lakhs":
      return { min: 20, max: 35 };
    case "Above ₹35 Lakhs":
      return { min: 35, max: 200 };
    default:
      return { min: 0, max: 200 };
  }
}

export function matchCourses(
  studentRequirements: EducationFormInput,
  courses: DemoCourse[] = DEMO_COURSE_CATALOGUE
): { strongMatches: CourseMatchItem[]; alternativeMatches: CourseMatchItem[] } {
  const { max } = getEducationBudgetBounds(studentRequirements.budget);
  const strongMatches: CourseMatchItem[] = [];
  const alternativeMatches: CourseMatchItem[] = [];

  for (const course of courses) {
    const subjectMatches =
      studentRequirements.interestedCourse === "Other" ||
      course.subjectArea === studentRequirements.interestedCourse;

    const destinationMatches =
      studentRequirements.preferredDestination === "Open to suggestions" ||
      course.destination === studentRequirements.preferredDestination;

    const levelMatches = course.acceptedCurrentLevels.includes(studentRequirements.educationLevel);
    const budgetFits = course.indicativeFeeLakhs <= max;

    const matchReasons: string[] = [];
    const mismatchNotes: string[] = [];

    if (subjectMatches) {
      matchReasons.push(`Matches ${studentRequirements.interestedCourse} subject interest`);
    } else {
      mismatchNotes.push(`Subject differs (${course.subjectArea})`);
    }

    if (destinationMatches) {
      matchReasons.push(
        studentRequirements.preferredDestination === "Open to suggestions"
          ? `Study destination: ${course.destination}`
          : `Located in preferred destination (${course.destination})`
      );
    } else {
      mismatchNotes.push(
        `Destination mismatch: offered in ${course.destination} instead of ${studentRequirements.preferredDestination}`
      );
    }

    if (levelMatches) {
      matchReasons.push(`Suitable pathway for ${studentRequirements.educationLevel}`);
    } else {
      mismatchNotes.push(
        `Academic pathway typically requires: ${course.acceptedCurrentLevels.join(" / ")}`
      );
    }

    if (budgetFits) {
      matchReasons.push(`Indicative tuition (${course.indicativeFeeDisplay}) aligns with ${studentRequirements.budget}`);
    } else {
      mismatchNotes.push(
        `Budget gap: indicative fee (${course.indicativeFeeDisplay}) exceeds selected ${studentRequirements.budget} range`
      );
    }

    if (subjectMatches && destinationMatches && levelMatches && budgetFits) {
      strongMatches.push({
        course,
        alignment: "Strong Match",
        matchReasons,
        mismatchNotes: [],
      });
    } else if ((subjectMatches && levelMatches) || (destinationMatches && subjectMatches)) {
      alternativeMatches.push({
        course,
        alignment: "Partial / Alternative Option",
        matchReasons,
        mismatchNotes,
      });
    }
  }

  return {
    strongMatches,
    alternativeMatches: alternativeMatches.slice(0, 3),
  };
}

export function assignCounsellor(
  requirements: EducationFormInput,
  counsellors: DemoCounsellor[] = DEMO_COUNSELLORS
): DemoCounsellor & { assignmentReason: string } {
  let best = counsellors[0];
  let bestScore = -1;
  let bestReason = "Assigned based on overall admissions availability.";

  for (const c of counsellors) {
    let score = 0;
    const reasons: string[] = [];
    if (c.destinationExpertise.includes(requirements.preferredDestination)) {
      score += 2;
      reasons.push(`destination specialist (${requirements.preferredDestination})`);
    }
    if (c.expertiseAreas.includes(requirements.interestedCourse)) {
      score += 2;
      reasons.push(`subject advisor (${requirements.interestedCourse})`);
    }
    if (score > bestScore) {
      bestScore = score;
      best = c;
      bestReason =
        reasons.length > 0
          ? `Matched as ${reasons.join(" and ")}.`
          : "Assigned from available generalist admissions counsellors.";
    }
  }

  return {
    ...best,
    assignmentReason: bestReason,
  };
}

export function prepareStudentResponse(
  student: EducationFormInput,
  strongMatches: CourseMatchItem[],
  alternativeMatches: CourseMatchItem[],
  counsellor: DemoCounsellor
): string {
  const chosenList = strongMatches.length > 0 ? strongMatches : alternativeMatches;
  const programmeBullets =
    chosenList.length > 0
      ? chosenList
          .slice(0, 2)
          .map(
            (m, idx) =>
              `${idx + 1}. ${m.course.courseName} (${m.course.destination}) — ${m.course.duration}, ${m.course.indicativeFeeDisplay}`
          )
          .join("\n")
      : "Based on your exact preference combination, our counsellor will prepare a customised shortlist of illustrative programmes for discussion.";

  return [
    `Hello ${student.studentName.trim()},`,
    ``,
    `Thank you for sharing your academic enquiry for ${student.interestedCourse} (${student.preferredDestination}).`,
    ``,
    `Based on your current background (${student.educationLevel}), indicative budget (${student.budget}), and intake timeline (${student.preferredIntake}), here are illustrative sample programmes for reference:`,
    programmeBullets,
    ``,
    `Our admissions counsellor (${counsellor.name}) can walk you through entry pathways and next steps during a counselling session. Note: Final eligibility and fees depend on institutional review.`,
    ``,
    `Warm regards,`,
    `Admissions Team (Demo Preview)`,
  ].join("\n");
}

function getSuggestedCounsellingFollowUp(intake: string): { timing: string; action: string } {
  const now = new Date();
  const addDays = (days: number) => {
    const d = new Date(now);
    d.setDate(d.getDate() + days);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  if (intake === "Next available intake") {
    return {
      timing: `Today / ${addDays(1)} (Priority Slot)`,
      action: "Schedule a 20-minute counselling call to review document checklist and intake deadlines.",
    };
  }
  if (intake === "Within 6 months") {
    return {
      timing: `${addDays(2)} (Within 48 hours)`,
      action: "Share illustrative course brochures and arrange profile assessment session.",
    };
  }
  return {
    timing: `${addDays(5)} (Nurture Follow-Up)`,
    action: "Send study destination overview guide and invite student to upcoming webinar.",
  };
}

export function processEducationLead(formData: EducationFormInput): EducationWorkflowResult {
  const errors = validateEducationForm(formData);
  const nowStr = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

  if (Object.keys(errors).length > 0) {
    return {
      isValid: false,
      errors,
      steps: [
        {
          id: "edu-1",
          stepNumber: "STEP 01",
          title: "STUDENT ENQUIRY RECEIVED",
          description: "Student admissions enquiry captured locally in demo mode.",
          status: "completed",
        },
        {
          id: "edu-2",
          stepNumber: "STEP 02",
          title: "STUDENT INFORMATION VALIDATION",
          description: "Checking required academic preferences and optional contact format.",
          status: "failed",
          detail: Object.values(errors)[0],
        },
      ],
    };
  }

  const { strongMatches, alternativeMatches } = matchCourses(formData, DEMO_COURSE_CATALOGUE);
  const leadScore = calculateEducationLeadScore(
    formData,
    strongMatches.length,
    alternativeMatches.length
  );
  const assignedCounsellor = assignCounsellor(formData, DEMO_COUNSELLORS);
  const studentResponseMessage = prepareStudentResponse(
    formData,
    strongMatches,
    alternativeMatches,
    assignedCounsellor
  );
  const followUp = getSuggestedCounsellingFollowUp(formData.preferredIntake);

  const recommendedCourses = [...strongMatches, ...alternativeMatches].map(
    (m) => m.course.courseName
  );

  const demoRecordId = `CRM-EDU-${Math.abs(
    formData.studentName.trim().length * 149 +
      formData.interestedCourse.length * 61 +
      leadScore.score * 19
  )
    .toString()
    .padStart(4, "0")}`;

  const crmRecord: EducationCRMRecord = {
    recordId: demoRecordId,
    statusLabel: "SIMULATED CRM UPDATE — NO EXTERNAL CRM CONNECTED",
    studentName: formData.studentName.trim(),
    contactNumber: formData.contactNumber.trim() || "Not supplied (Demo Mode)",
    educationLevel: formData.educationLevel,
    interestedCourse: formData.interestedCourse,
    preferredDestination: formData.preferredDestination,
    budget: formData.budget,
    preferredIntake: formData.preferredIntake,
    leadScore: leadScore.score,
    leadCategory: leadScore.category,
    assignedCounsellor: assignedCounsellor.name,
    recommendedCourses,
    createdAtLocal: nowStr,
  };

  const followUpTask: EducationFollowUpTask = {
    assignedCounsellor: assignedCounsellor.name,
    studentPriority: `${leadScore.category} (${leadScore.score}/100)`,
    suggestedFollowUp: followUp.timing,
    recommendedNextAction: followUp.action,
  };

  const steps: WorkflowStepItem[] = [
    {
      id: "edu-1",
      stepNumber: "STEP 01",
      title: "STUDENT ENQUIRY RECEIVED",
      description: "Student enquiry details received in browser demonstration session.",
      status: "completed",
      detail: `Captured enquiry for ${formData.studentName.trim()} at ${nowStr}.`,
    },
    {
      id: "edu-2",
      stepNumber: "STEP 02",
      title: "STUDENT INFORMATION VALIDATION",
      description: "Validated mandatory education profile fields and contact format.",
      status: "completed",
      detail: "All required student fields validated.",
    },
    {
      id: "edu-3",
      stepNumber: "STEP 03",
      title: "EDUCATION REQUIREMENT ANALYSIS",
      description: "Extracted education background, course interest, destination, budget, and intake.",
      status: "completed",
      highlights: [
        { label: "Level", value: formData.educationLevel },
        { label: "Course", value: formData.interestedCourse },
        { label: "Destination", value: formData.preferredDestination },
        { label: "Budget", value: formData.budget },
        { label: "Intake", value: formData.preferredIntake },
      ],
    },
    {
      id: "edu-4",
      stepNumber: "STEP 04",
      title: "COURSE CATALOGUE SEARCH",
      description: `Searched ${DEMO_COURSE_CATALOGUE.length} illustrative sample programmes in local catalogue.`,
      status: "completed",
    },
    {
      id: "edu-5",
      stepNumber: "STEP 05",
      title: "COURSE MATCHING",
      description: "Matched programmes by level, subject, destination, and budget — highlighting any mismatches.",
      status: "completed",
      detail: `${strongMatches.length} strong match(es) and ${alternativeMatches.length} partial/alternative option(s) found.`,
    },
    {
      id: "edu-6",
      stepNumber: "STEP 06",
      title: "ENQUIRY PRIORITISATION",
      description: "Calculated admissions priority using deterministic intake and alignment rules.",
      status: "completed",
      badgeLabel: `${leadScore.category} — ${leadScore.score}/100`,
    },
    {
      id: "edu-7",
      stepNumber: "STEP 07",
      title: "COUNSELLOR ASSIGNMENT",
      description: "Matched enquiry to an available counsellor based on destination and subject expertise.",
      status: "completed",
      highlights: [
        { label: "Counsellor", value: assignedCounsellor.name },
        { label: "Reason", value: assignedCounsellor.assignmentReason },
      ],
    },
    {
      id: "edu-8",
      stepNumber: "STEP 08",
      title: "STUDENT CRM RECORD PREPARATION",
      description: "Prepared structured student CRM profile locally.",
      status: "completed",
      badgeLabel: "SIMULATED CRM UPDATE",
      detail: `Record ${demoRecordId} staged locally.`,
    },
    {
      id: "edu-9",
      stepNumber: "STEP 09",
      title: "PERSONAL RESPONSE GENERATION",
      description: "Drafted personalised response referencing matched illustrative programmes.",
      status: "completed",
      badgeLabel: "RESPONSE PREPARED — NOT SENT",
    },
    {
      id: "edu-10",
      stepNumber: "STEP 10",
      title: "COUNSELLING FOLLOW-UP",
      description: "Generated recommended counsellor follow-up action.",
      status: "completed",
      badgeLabel: "SIMULATED FOLLOW-UP",
      detail: followUp.action,
    },
  ];

  return {
    isValid: true,
    errors: {},
    steps,
    extractedRequirements: {
      educationLevel: formData.educationLevel,
      interestedCourse: formData.interestedCourse,
      preferredDestination: formData.preferredDestination,
      budget: formData.budget,
      preferredIntake: formData.preferredIntake,
    },
    strongMatches,
    alternativeMatches,
    leadScore,
    assignedCounsellor,
    crmRecord,
    studentResponseMessage,
    followUpTask,
  };
}

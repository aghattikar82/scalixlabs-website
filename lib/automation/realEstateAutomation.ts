import {
  DEMO_PROPERTY_INVENTORY,
  DEMO_SALES_AGENTS,
  DemoProperty,
  DemoSalesAgent,
} from "./data/propertyInventory";
import { calculateRealEstateLeadScore } from "./scoringRules";
import { LeadScoreResult, WorkflowStepItem } from "./types";
import { RealEstateFormInput, validateRealEstateForm } from "./validation";

export interface PropertyMatchItem {
  property: DemoProperty;
  matchType: "Perfect Match" | "Nearby Alternative";
  matchReasons: string[];
}

export interface PropertyMatchOutput {
  exactMatches: PropertyMatchItem[];
  alternativeMatches: PropertyMatchItem[];
  excludedOverBudgetCount: number;
}

export interface RealEstateFollowUpTask {
  assignedAgent: string;
  agentRole: string;
  suggestedFollowUpDate: string;
  status: string;
  recommendedNextAction: string;
}

export interface RealEstateCRMRecord {
  recordId: string;
  statusLabel: string;
  customerName: string;
  mobileNumber: string;
  email: string;
  budget: string;
  preferredLocation: string;
  propertyType: string;
  buyingTimeline: string;
  leadScore: number;
  leadCategory: string;
  assignedAgent: string;
  matchedProjectNames: string[];
  createdAtLocal: string;
}

export interface RealEstateWorkflowResult {
  isValid: boolean;
  errors: Record<string, string>;
  steps: WorkflowStepItem[];
  extractedRequirements?: {
    budget: string;
    preferredLocation: string;
    propertyType: string;
    buyingTimeline: string;
  };
  matches?: PropertyMatchOutput;
  leadScore?: LeadScoreResult;
  assignedAgent?: DemoSalesAgent & { assignmentReason: string };
  crmRecord?: RealEstateCRMRecord;
  whatsappMessage?: string;
  followUpTask?: RealEstateFollowUpTask;
}

function getBudgetRangeLakhs(budget: string): { min: number; max: number } {
  switch (budget) {
    case "Below ₹50 Lakhs":
      return { min: 0, max: 50 };
    case "₹50–75 Lakhs":
      return { min: 50, max: 75 };
    case "₹75 Lakhs–₹1 Crore":
      return { min: 75, max: 100 };
    case "₹1–1.5 Crore":
      return { min: 100, max: 150 };
    case "Above ₹1.5 Crore":
      return { min: 150, max: 500 };
    default:
      return { min: 0, max: 500 };
  }
}

export function matchProperties(
  requirements: RealEstateFormInput,
  inventory: DemoProperty[] = DEMO_PROPERTY_INVENTORY
): PropertyMatchOutput {
  const { min, max } = getBudgetRangeLakhs(requirements.budget);
  const exactMatches: PropertyMatchItem[] = [];
  const alternativeMatches: PropertyMatchItem[] = [];
  let excludedOverBudgetCount = 0;

  for (const prop of inventory) {
    // Strictly exclude properties that clearly exceed customer's budget ceiling
    if (prop.priceLakhs > max) {
      excludedOverBudgetCount += 1;
      continue;
    }

    const typeMatches = prop.propertyType === requirements.propertyType;
    const locationMatches =
      requirements.preferredLocation === "Other" || prop.location === requirements.preferredLocation;
    const inExactBand = prop.priceLakhs >= min && prop.priceLakhs <= max;

    if (typeMatches && locationMatches && inExactBand) {
      exactMatches.push({
        property: prop,
        matchType: "Perfect Match",
        matchReasons: [
          `Matches requested ${requirements.propertyType} configuration`,
          requirements.preferredLocation === "Other"
            ? `Available in ${prop.location}`
            : `Located in preferred ${prop.location} corridor`,
          `Priced at ${prop.priceDisplay}, within ${requirements.budget}`,
        ],
      });
    } else if (typeMatches || locationMatches) {
      const reasons: string[] = [];
      if (typeMatches) reasons.push(`Matches ${requirements.propertyType} requirement`);
      if (locationMatches) reasons.push(`Located in ${prop.location}`);
      reasons.push(
        inExactBand
          ? `Fits within ${requirements.budget} (${prop.priceDisplay})`
          : `Under your upper budget cap at ${prop.priceDisplay}`
      );
      if (!typeMatches) {
        reasons.push(`Alternative configuration (${prop.propertyType}) within budget`);
      }
      if (!locationMatches) {
        reasons.push(`Alternative micro-market (${prop.location})`);
      }

      alternativeMatches.push({
        property: prop,
        matchType: "Nearby Alternative",
        matchReasons: reasons,
      });
    }
  }

  return {
    exactMatches,
    alternativeMatches: alternativeMatches.slice(0, 3),
    excludedOverBudgetCount,
  };
}

export function assignSalesAgent(
  requirements: RealEstateFormInput,
  agents: DemoSalesAgent[] = DEMO_SALES_AGENTS,
  roundRobinIndex = 0
): DemoSalesAgent & { assignmentReason: string } {
  const matched = agents.find((a) =>
    a.assignedLocations.includes(requirements.preferredLocation)
  );
  if (matched) {
    return {
      ...matched,
      assignmentReason: `Specialist assigned for ${requirements.preferredLocation} corridor enquiries.`,
    };
  }
  const fallback = agents[roundRobinIndex % agents.length];
  return {
    ...fallback,
    assignmentReason: "Assigned via local round-robin workload rule.",
  };
}

export function prepareRealEstateMessage(
  customer: RealEstateFormInput,
  matchOutput: PropertyMatchOutput,
  assignedAgent: DemoSalesAgent
): string {
  const primaryMatches =
    matchOutput.exactMatches.length > 0 ? matchOutput.exactMatches : matchOutput.alternativeMatches;

  const projectLines =
    primaryMatches.length > 0
      ? primaryMatches
          .slice(0, 2)
          .map(
            (m, i) =>
              `${i + 1}. ${m.property.projectName} (${m.property.location}) — ${m.property.propertyType}, ${m.property.priceDisplay}`
          )
          .join("\n")
      : "No exact match in current sample stock, so our advisor will share tailored alternatives.";

  return [
    `Hello ${customer.customerName.trim()},`,
    ``,
    `Thank you for your interest in a ${customer.propertyType} property in ${customer.preferredLocation}.`,
    ``,
    `Based on your budget of ${customer.budget} and timeline (${customer.buyingTimeline}), we have identified sample options that may align with your requirements:`,
    projectLines,
    ``,
    `Our property consultant (${assignedAgent.name}) will be able to assist you with floor plans and next steps.`,
    ``,
    `Thank you,`,
    `Property Sales Team (Demo Preview)`,
  ].join("\n");
}

function getSuggestedFollowUpText(timeline: string): { dateLabel: string; action: string } {
  const now = new Date();
  const addDays = (days: number) => {
    const d = new Date(now);
    d.setDate(d.getDate() + days);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  if (timeline === "Immediately" || timeline === "Within 30 days") {
    return {
      dateLabel: `Today / ${addDays(1)} (Priority Callback)`,
      action: "Call buyer to share brochure PDF and schedule a site visit this week.",
    };
  }
  if (timeline === "Within 2–3 months") {
    return {
      dateLabel: `${addDays(2)} (Within 48 hours)`,
      action: "Send curated shortlist comparison and confirm preferred weekend viewing window.",
    };
  }
  return {
    dateLabel: `${addDays(5)} (Scheduled Nurture)`,
    action: "Share locality market brief and schedule a casual discovery call.",
  };
}

export function processRealEstateLead(
  formData: RealEstateFormInput,
  roundRobinIndex = 0
): RealEstateWorkflowResult {
  const errors = validateRealEstateForm(formData);
  const nowStr = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

  if (Object.keys(errors).length > 0) {
    return {
      isValid: false,
      errors,
      steps: [
        {
          id: "step-1",
          stepNumber: "STEP 01",
          title: "NEW ENQUIRY RECEIVED",
          description: "A new property enquiry has been received through the website.",
          status: "completed",
          detail: "Enquiry payload captured locally in browser session.",
        },
        {
          id: "step-2",
          stepNumber: "STEP 02",
          title: "CUSTOMER DATA VALIDATION",
          description: "Checking whether the submitted customer information is complete and usable.",
          status: "failed",
          detail: Object.values(errors)[0],
        },
      ],
    };
  }

  const matches = matchProperties(formData, DEMO_PROPERTY_INVENTORY);
  const leadScore = calculateRealEstateLeadScore(
    formData,
    matches.exactMatches.length,
    matches.alternativeMatches.length
  );
  const assignedAgent = assignSalesAgent(formData, DEMO_SALES_AGENTS, roundRobinIndex);
  const whatsappMessage = prepareRealEstateMessage(formData, matches, assignedAgent);
  const followUpTiming = getSuggestedFollowUpText(formData.buyingTimeline);

  const matchedNames = [...matches.exactMatches, ...matches.alternativeMatches].map(
    (m) => m.property.projectName
  );

  const demoRecordId = `CRM-RE-${Math.abs(
    formData.customerName.trim().length * 137 +
      formData.preferredLocation.length * 53 +
      leadScore.score * 17
  )
    .toString()
    .padStart(4, "0")}`;

  const crmRecord: RealEstateCRMRecord = {
    recordId: demoRecordId,
    statusLabel: "SIMULATED CRM UPDATE — NO EXTERNAL CRM CONNECTED",
    customerName: formData.customerName.trim(),
    mobileNumber: formData.mobileNumber.trim() || "Not supplied (Demo Mode)",
    email: formData.email.trim() || "Not supplied (Demo Mode)",
    budget: formData.budget,
    preferredLocation: formData.preferredLocation,
    propertyType: formData.propertyType,
    buyingTimeline: formData.buyingTimeline,
    leadScore: leadScore.score,
    leadCategory: leadScore.category,
    assignedAgent: assignedAgent.name,
    matchedProjectNames: matchedNames,
    createdAtLocal: nowStr,
  };

  const followUpTask: RealEstateFollowUpTask = {
    assignedAgent: assignedAgent.name,
    agentRole: assignedAgent.role,
    suggestedFollowUpDate: followUpTiming.dateLabel,
    status: `Queued (${leadScore.category} Priority)`,
    recommendedNextAction: followUpTiming.action,
  };

  const totalMatches = matches.exactMatches.length + matches.alternativeMatches.length;

  const steps: WorkflowStepItem[] = [
    {
      id: "step-1",
      stepNumber: "STEP 01",
      title: "NEW ENQUIRY RECEIVED",
      description: "A new property enquiry has been received through the website.",
      status: "completed",
      detail: `Received enquiry from ${formData.customerName.trim()} at ${nowStr}.`,
    },
    {
      id: "step-2",
      stepNumber: "STEP 02",
      title: "CUSTOMER DATA VALIDATION",
      description: "Checking whether the submitted customer information is complete and usable.",
      status: "completed",
      detail: "All required buyer preferences validated locally.",
    },
    {
      id: "step-3",
      stepNumber: "STEP 03",
      title: "AI REQUIREMENT ANALYSIS",
      description: "Structured buyer requirements extracted for budget, location, unit type, and urgency.",
      status: "completed",
      highlights: [
        { label: "Budget", value: formData.budget },
        { label: "Location", value: formData.preferredLocation },
        { label: "Property Type", value: formData.propertyType },
        { label: "Timeline", value: formData.buyingTimeline },
      ],
    },
    {
      id: "step-4",
      stepNumber: "STEP 04",
      title: "PROPERTY INVENTORY SEARCH",
      description: `Searched ${DEMO_PROPERTY_INVENTORY.length} sample demonstration projects in local JSON database.`,
      status: "completed",
      detail: `${matches.excludedOverBudgetCount} over-budget listing(s) filtered out automatically.`,
    },
    {
      id: "step-5",
      stepNumber: "STEP 05",
      title: "PROPERTY MATCHING",
      description: "Compared buyer criteria against sample inventory within budget ceiling.",
      status: "completed",
      detail: `${matches.exactMatches.length} exact match(es) and ${matches.alternativeMatches.length} nearby alternative(s) identified (${totalMatches} total).`,
    },
    {
      id: "step-6",
      stepNumber: "STEP 06",
      title: "LEAD PRIORITISATION",
      description: "Evaluated urgency, budget qualification, and inventory alignment via deterministic rules.",
      status: "completed",
      badgeLabel: `${leadScore.category} — ${leadScore.score}/100`,
      detail: `Categorised as ${leadScore.category} priority lead.`,
    },
    {
      id: "step-7",
      stepNumber: "STEP 07",
      title: "SALES AGENT ASSIGNMENT",
      description: "Routed enquiry using preferred micro-market & availability rules.",
      status: "completed",
      highlights: [
        { label: "Agent", value: assignedAgent.name },
        { label: "Zone", value: formData.preferredLocation },
        { label: "Priority", value: leadScore.category },
      ],
    },
    {
      id: "step-8",
      stepNumber: "STEP 08",
      title: "CRM RECORD PREPARATION",
      description: "Structured lead profile prepared for CRM ingestion.",
      status: "completed",
      badgeLabel: "SIMULATED CRM UPDATE",
      detail: `Draft record ${demoRecordId} prepared locally (no external CRM connected).`,
    },
    {
      id: "step-9",
      stepNumber: "STEP 09",
      title: "WHATSAPP RESPONSE PREPARATION",
      description: "Generated a personalised WhatsApp message citing matched demonstration properties.",
      status: "completed",
      badgeLabel: "MESSAGE PREPARED — NOT SENT",
    },
    {
      id: "step-10",
      stepNumber: "STEP 10",
      title: "FOLLOW-UP TASK CREATION",
      description: "Created a suggested follow-up reminder aligned to buyer timeline.",
      status: "completed",
      badgeLabel: "SIMULATED FOLLOW-UP",
      detail: followUpTiming.action,
    },
  ];

  return {
    isValid: true,
    errors: {},
    steps,
    extractedRequirements: {
      budget: formData.budget,
      preferredLocation: formData.preferredLocation,
      propertyType: formData.propertyType,
      buyingTimeline: formData.buyingTimeline,
    },
    matches,
    leadScore,
    assignedAgent,
    crmRecord,
    whatsappMessage,
    followUpTask,
  };
}

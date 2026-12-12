"use client";

import { useRef, useState } from "react";
import { Building2, ClipboardList, Play, Sparkles, UserCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadFormModal from "@/components/LeadFormModal";
import {
  processRealEstateLead,
  RealEstateWorkflowResult,
} from "@/lib/automation/realEstateAutomation";
import { RealEstateFormInput } from "@/lib/automation/validation";
import { useWorkflowPlayer } from "@/lib/automation/useWorkflowPlayer";
import AutomationHero from "./AutomationHero";
import DemoDisclaimer from "./DemoDisclaimer";
import WorkflowVisualizer from "./WorkflowVisualizer";
import LeadScoreCard from "./LeadScoreCard";
import MatchResults from "./MatchResults";
import MessagePreview from "./MessagePreview";
import CRMRecordPreview from "./CRMRecordPreview";
import FollowUpCard from "./FollowUpCard";
import AutomationSummary from "./AutomationSummary";
import AutomationContactSection from "./AutomationContactSection";

const BUDGET_OPTIONS = [
  "Below ₹50 Lakhs",
  "₹50–75 Lakhs",
  "₹75 Lakhs–₹1 Crore",
  "₹1–1.5 Crore",
  "Above ₹1.5 Crore",
];

const LOCATION_OPTIONS = ["Gachibowli", "Kondapur", "Kokapet", "Miyapur", "Tellapur", "Other"];
const PROPERTY_TYPES = ["2 BHK", "3 BHK", "4 BHK", "Villa", "Commercial"];
const TIMELINE_OPTIONS = [
  "Immediately",
  "Within 30 days",
  "Within 2–3 months",
  "Within 6 months",
  "Just exploring",
];

const SAMPLE_PRESETS: { label: string; values: RealEstateFormInput }[] = [
  {
    label: "Hot 3 BHK (Gachibowli)",
    values: {
      customerName: "Aarav Sharma",
      mobileNumber: "+91 98480 12345",
      email: "aarav.sample@example.com",
      budget: "₹75 Lakhs–₹1 Crore",
      preferredLocation: "Gachibowli",
      propertyType: "3 BHK",
      buyingTimeline: "Immediately",
    },
  },
  {
    label: "2 BHK (Miyapur)",
    values: {
      customerName: "Sneha Rao",
      mobileNumber: "",
      email: "",
      budget: "Below ₹50 Lakhs",
      preferredLocation: "Miyapur",
      propertyType: "2 BHK",
      buyingTimeline: "Within 2–3 months",
    },
  },
  {
    label: "Villa (Tellapur)",
    values: {
      customerName: "Karthik Varma",
      mobileNumber: "+91 99123 45678",
      email: "",
      budget: "Above ₹1.5 Crore",
      preferredLocation: "Tellapur",
      propertyType: "Villa",
      buyingTimeline: "Just exploring",
    },
  },
];

const EMPTY_FORM: RealEstateFormInput = {
  customerName: "",
  mobileNumber: "",
  email: "",
  budget: "₹75 Lakhs–₹1 Crore",
  preferredLocation: "Gachibowli",
  propertyType: "3 BHK",
  buyingTimeline: "Within 30 days",
};

export default function RealEstateDemo() {
  const [formData, setFormData] = useState<RealEstateFormInput>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [workflowResult, setWorkflowResult] = useState<RealEstateWorkflowResult | null>(null);
  const [roundRobinCounter, setRoundRobinCounter] = useState<number>(0);

  const player = useWorkflowPlayer(850);
  const executionPanelRef = useRef<HTMLDivElement>(null);

  const handleFieldChange = (field: keyof RealEstateFormInput, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = processRealEstateLead(formData, roundRobinCounter);
    setRoundRobinCounter((prev) => prev + 1);
    setFieldErrors(res.errors);
    setWorkflowResult(res);
    player.play(res.steps);

    setTimeout(() => {
      executionPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const handleReset = () => {
    player.reset();
    setWorkflowResult(null);
    setFieldErrors({});
  };

  const applyPreset = (values: RealEstateFormInput) => {
    setFormData(values);
    setFieldErrors({});
  };

  const completed = player.completedCount;
  const hasStarted = player.steps.length > 0;
  const isSuccessResult = workflowResult?.isValid === true;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <AutomationHero
        compact
        label="INTERACTIVE AUTOMATION DEMO"
        heading="NEVER LET A PROPERTY ENQUIRY GO COLD."
        description="See how an intelligent lead management workflow can analyse buyer requirements, match properties, prioritise enquiries, and prepare personalised follow-ups."
        backHref="/ai-automation"
        backLabel="Back to AI Automation Demo Centre"
      />

      <section className="bg-white border-b border-slate-200 py-3.5">
        <div className="container mx-auto px-6 md:px-10 max-w-7xl">
          <DemoDisclaimer compact />
        </div>
      </section>

      <section className="py-8 md:py-10">
        <div className="container mx-auto px-6 md:px-10 max-w-7xl space-y-6">
          {/* Horizontal Intake Form Bar */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 md:p-6 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary shrink-0">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base md:text-lg font-heading font-bold text-[#0B1426]">
                    TRY THE REAL ESTATE AUTOMATION
                  </h2>
                  <p className="text-xs text-slate-500">
                    Enter fictional buyer details or load a quick scenario. Mobile and email are
                    optional for demo privacy.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                  Presets:
                </span>
                {SAMPLE_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => applyPreset(preset.values)}
                    className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 text-slate-700 hover:text-primary transition-colors"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-start">
                <div>
                  <label
                    htmlFor="re-customer-name"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="re-customer-name"
                    type="text"
                    value={formData.customerName}
                    onChange={(e) => handleFieldChange("customerName", e.target.value)}
                    placeholder="e.g., Aarav Sharma"
                    aria-invalid={Boolean(fieldErrors.customerName)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                  {fieldErrors.customerName && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                      {fieldErrors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="re-mobile"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Mobile Number (Optional)
                  </label>
                  <input
                    id="re-mobile"
                    type="tel"
                    value={formData.mobileNumber}
                    onChange={(e) => handleFieldChange("mobileNumber", e.target.value)}
                    placeholder="+91 98480 00000"
                    aria-invalid={Boolean(fieldErrors.mobileNumber)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                  {fieldErrors.mobileNumber && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                      {fieldErrors.mobileNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="re-email"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="re-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    placeholder="sample@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                  {fieldErrors.email && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="re-budget"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Budget *
                  </label>
                  <select
                    id="re-budget"
                    value={formData.budget}
                    onChange={(e) => handleFieldChange("budget", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="re-location"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Preferred Location *
                  </label>
                  <select
                    id="re-location"
                    value={formData.preferredLocation}
                    onChange={(e) => handleFieldChange("preferredLocation", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    {LOCATION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="re-type"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Property Type *
                  </label>
                  <select
                    id="re-type"
                    value={formData.propertyType}
                    onChange={(e) => handleFieldChange("propertyType", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    {PROPERTY_TYPES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="re-timeline"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Buying Timeline *
                  </label>
                  <select
                    id="re-timeline"
                    value={formData.buyingTimeline}
                    onChange={(e) => handleFieldChange("buyingTimeline", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    {TIMELINE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:pt-5">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl bg-primary hover:bg-blue-700 text-white font-semibold text-sm transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 h-[42px]"
                  >
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>RUN AUTOMATION</span>
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Horizontal Execution & Results Workspace */}
          <div ref={executionPanelRef} className="space-y-5">
            {!hasStarted ? (
              <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-8 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-primary flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-base font-heading font-bold text-[#0B1426]">
                    Real Estate Automation Workbench Ready
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Choose a preset or enter buyer details above, then click{" "}
                    <span className="font-semibold text-[#0B1426]">RUN AUTOMATION</span> to see
                    all 10 steps run horizontally.
                  </p>
                </div>
              </div>
            ) : (
              <>
                <WorkflowVisualizer
                  title="Real Estate Lead Conversion Workflow"
                  subtitle="Local rule engine + demonstration property inventory"
                  steps={player.steps}
                  activeStepIndex={player.activeIndex}
                  isRunning={player.isRunning}
                  isComplete={player.isComplete}
                  hasFailed={player.hasFailed}
                  onFastForward={player.fastForward}
                  onReset={handleReset}
                />

                {isSuccessResult && workflowResult && (
                  <div className="space-y-5">
                    {/* Row 1: Extracted Requirements + Sales Agent Assignment side-by-side */}
                    {(completed >= 3 || completed >= 7) && (
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                        {completed >= 3 && workflowResult.extractedRequirements && (
                          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
                            <div className="flex items-center gap-2 mb-3">
                              <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
                                <ClipboardList className="w-4 h-4" aria-hidden="true" />
                              </div>
                              <h4 className="text-sm font-heading font-bold text-[#0B1426]">
                                Extracted Buyer Requirements
                              </h4>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                              <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                                <div className="text-[10px] font-semibold uppercase text-slate-500">
                                  Budget
                                </div>
                                <div className="text-xs font-bold text-[#0B1426] mt-0.5">
                                  {workflowResult.extractedRequirements.budget}
                                </div>
                              </div>
                              <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                                <div className="text-[10px] font-semibold uppercase text-slate-500">
                                  Location
                                </div>
                                <div className="text-xs font-bold text-[#0B1426] mt-0.5">
                                  {workflowResult.extractedRequirements.preferredLocation}
                                </div>
                              </div>
                              <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                                <div className="text-[10px] font-semibold uppercase text-slate-500">
                                  Type
                                </div>
                                <div className="text-xs font-bold text-[#0B1426] mt-0.5">
                                  {workflowResult.extractedRequirements.propertyType}
                                </div>
                              </div>
                              <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                                <div className="text-[10px] font-semibold uppercase text-slate-500">
                                  Timeline
                                </div>
                                <div className="text-xs font-bold text-[#0B1426] mt-0.5">
                                  {workflowResult.extractedRequirements.buyingTimeline}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {completed >= 7 &&
                          workflowResult.assignedAgent &&
                          workflowResult.leadScore && (
                            <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
                              <div className="flex items-center justify-between gap-2 mb-3">
                                <div className="flex items-center gap-2">
                                  <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
                                    <UserCheck className="w-4 h-4" aria-hidden="true" />
                                  </div>
                                  <h4 className="text-sm font-heading font-bold text-[#0B1426]">
                                    Sales Agent Assigned
                                  </h4>
                                </div>
                                <span className="text-[11px] font-bold text-primary">
                                  {workflowResult.leadScore.category} ({workflowResult.leadScore.score}/100)
                                </span>
                              </div>
                              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-2">
                                <div>
                                  <div className="text-xs font-bold text-[#0B1426]">
                                    {workflowResult.assignedAgent.name}
                                  </div>
                                  <div className="text-[11px] text-slate-600">
                                    {workflowResult.assignedAgent.assignmentReason}
                                  </div>
                                </div>
                                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700">
                                  {formData.preferredLocation}
                                </span>
                              </div>
                            </div>
                          )}
                      </div>
                    )}

                    {/* Row 2: 3-Column Horizontal Results Bento Grid */}
                    {(completed >= 5 || completed >= 6 || completed >= 9) && (
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch">
                        {completed >= 5 && workflowResult.matches && (
                          <MatchResults kind="real-estate" data={workflowResult.matches} />
                        )}

                        {completed >= 6 && workflowResult.leadScore && (
                          <LeadScoreCard result={workflowResult.leadScore} />
                        )}

                        {completed >= 9 && workflowResult.whatsappMessage && (
                          <MessagePreview
                            title="Personalised WhatsApp Response"
                            channelLabel="WhatsApp Preview"
                            recipientLabel={
                              formData.mobileNumber.trim() || formData.customerName.trim()
                            }
                            statusBadge="MESSAGE PREPARED — NOT SENT."
                            message={workflowResult.whatsappMessage}
                            variant="whatsapp"
                          />
                        )}
                      </div>
                    )}

                    {/* Row 3: CRM Record + Follow-Up Task horizontally */}
                    {(completed >= 8 || completed >= 10) && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
                        {completed >= 8 && workflowResult.crmRecord && (
                          <CRMRecordPreview
                            title="Real Estate CRM Lead Record"
                            badgeText="SIMULATED CRM UPDATE — NO EXTERNAL CRM CONNECTED."
                            record={
                              workflowResult.crmRecord as unknown as Record<
                                string,
                                string | number | string[]
                              >
                            }
                          />
                        )}

                        {completed >= 10 && workflowResult.followUpTask && (
                          <FollowUpCard
                            title="Follow-Up Task Preparation"
                            badgeText="SIMULATED FOLLOW-UP — NO REAL TASK CREATED."
                            fields={[
                              {
                                label: "Assigned Sales Agent",
                                value: workflowResult.followUpTask.assignedAgent,
                              },
                              {
                                label: "Suggested Follow-Up Date",
                                value: workflowResult.followUpTask.suggestedFollowUpDate,
                              },
                              {
                                label: "Follow-Up Status",
                                value: workflowResult.followUpTask.status,
                              },
                              {
                                label: "Advisor Role",
                                value: workflowResult.followUpTask.agentRole,
                              },
                            ]}
                            recommendedAction={workflowResult.followUpTask.recommendedNextAction}
                          />
                        )}
                      </div>
                    )}

                    {player.isComplete && (
                      <AutomationSummary
                        items={[
                          "Enquiry received.",
                          "Customer requirements extracted.",
                          "Matching properties found.",
                          "Lead priority calculated.",
                          "Sales agent assigned.",
                          "CRM record prepared.",
                          "WhatsApp message drafted.",
                          "Follow-up task prepared.",
                        ]}
                        onReset={handleReset}
                        resetLabel="RUN ANOTHER DEMO"
                        ctaHeading="WANT THIS SYSTEM FOR YOUR REAL ESTATE BUSINESS?"
                        ctaButtonLabel="BUILD MY AUTOMATION"
                        ctaHref="#automation-enquiry"
                      />
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      <AutomationContactSection
        defaultIndustry="Real Estate"
        sourceLabel="AI Automation Demo — Real Estate"
      />

      <Footer />
      <WhatsAppButton />
      <LeadFormModal />
    </main>
  );
}

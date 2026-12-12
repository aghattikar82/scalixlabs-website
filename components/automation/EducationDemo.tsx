"use client";

import { useRef, useState } from "react";
import { ClipboardList, GraduationCap, Play, Sparkles, UserCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadFormModal from "@/components/LeadFormModal";
import {
  EducationWorkflowResult,
  processEducationLead,
} from "@/lib/automation/educationAutomation";
import { useWorkflowPlayer } from "@/lib/automation/useWorkflowPlayer";
import { EducationFormInput } from "@/lib/automation/validation";
import AutomationHero from "./AutomationHero";
import DemoDisclaimer from "./DemoDisclaimer";
import WorkflowVisualizer from "./WorkflowVisualizer";
import MatchResults from "./MatchResults";
import LeadScoreCard from "./LeadScoreCard";
import CRMRecordPreview from "./CRMRecordPreview";
import MessagePreview from "./MessagePreview";
import FollowUpCard from "./FollowUpCard";
import AutomationSummary from "./AutomationSummary";
import AutomationContactSection from "./AutomationContactSection";

const EDUCATION_LEVELS = [
  "12th Grade",
  "Diploma",
  "Bachelor's Degree",
  "Master's Degree",
  "Working Professional",
];

const COURSE_OPTIONS = [
  "Business Management",
  "Computer Science",
  "Engineering",
  "Healthcare",
  "Data Science",
  "Other",
];

const DESTINATION_OPTIONS = [
  "India",
  "United Kingdom",
  "United States",
  "Canada",
  "Australia",
  "Germany",
  "Open to suggestions",
];

const BUDGET_OPTIONS = [
  "Below ₹5 Lakhs",
  "₹5–10 Lakhs",
  "₹10–20 Lakhs",
  "₹20–35 Lakhs",
  "Above ₹35 Lakhs",
];

const INTAKE_OPTIONS = [
  "Next available intake",
  "Within 6 months",
  "Within 12 months",
  "Just exploring",
];

const SAMPLE_PRESETS: { label: string; values: EducationFormInput }[] = [
  {
    label: "UK Data Science (Next Intake)",
    values: {
      studentName: "Diya Nair",
      contactNumber: "+91 98450 67890",
      educationLevel: "Bachelor's Degree",
      interestedCourse: "Data Science",
      preferredDestination: "United Kingdom",
      budget: "₹10–20 Lakhs",
      preferredIntake: "Next available intake",
    },
  },
  {
    label: "India B.Tech (Under ₹5L)",
    values: {
      studentName: "Siddharth Kulkarni",
      contactNumber: "",
      educationLevel: "12th Grade",
      interestedCourse: "Computer Science",
      preferredDestination: "India",
      budget: "Below ₹5 Lakhs",
      preferredIntake: "Within 6 months",
    },
  },
  {
    label: "US Engineering (Budget Gap Test)",
    values: {
      studentName: "Rhea Menon",
      contactNumber: "+91 97400 11223",
      educationLevel: "Bachelor's Degree",
      interestedCourse: "Engineering",
      preferredDestination: "United States",
      budget: "₹10–20 Lakhs",
      preferredIntake: "Just exploring",
    },
  },
];

const INITIAL_FORM: EducationFormInput = {
  studentName: "",
  contactNumber: "",
  educationLevel: "Bachelor's Degree",
  interestedCourse: "Data Science",
  preferredDestination: "United Kingdom",
  budget: "₹10–20 Lakhs",
  preferredIntake: "Within 6 months",
};

export default function EducationDemo() {
  const [formData, setFormData] = useState<EducationFormInput>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [workflowResult, setWorkflowResult] = useState<EducationWorkflowResult | null>(null);

  const player = useWorkflowPlayer(880);
  const executionRef = useRef<HTMLDivElement>(null);

  const handleFieldChange = (field: keyof EducationFormInput, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const applyPreset = (values: EducationFormInput) => {
    setFormData(values);
    setFieldErrors({});
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = processEducationLead(formData);
    setFieldErrors(res.errors);
    setWorkflowResult(res);
    player.play(res.steps);

    setTimeout(() => {
      executionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const handleReset = () => {
    player.reset();
    setWorkflowResult(null);
    setFieldErrors({});
  };

  const completed = player.completedCount;
  const hasStarted = player.steps.length > 0;
  const isSuccessResult = workflowResult?.isValid === true;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <AutomationHero
        label="INTERACTIVE AUTOMATION DEMO"
        heading="TURN STUDENT ENQUIRIES INTO ORGANISED ADMISSIONS WORKFLOWS."
        description="See how an automated admissions assistant can understand student requirements, identify suitable courses, prioritise enquiries, assign counsellors, and prepare follow-ups."
        backHref="/ai-automation"
        backLabel="Back to AI Automation Demo Centre"
      />

      <section className="bg-white border-b border-slate-200 py-5">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl space-y-3">
          <DemoDisclaimer />
          <div className="rounded-xl border border-blue-200 bg-blue-50/80 px-4 py-2.5 text-xs text-slate-700">
            <strong className="text-[#0B1426]">Illustrative Catalogue Notice:</strong> All courses,
            tuition figures, and eligibility descriptions below are fictional demonstration data. No
            real institutions are represented and no admission, scholarship, visa, or placement
            guarantees are implied.
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Column */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white border border-slate-200 p-6 md:p-7 shadow-sm">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-lg font-heading font-bold text-[#0B1426]">
                    TRY THE EDUCATION AUTOMATION
                  </h2>
                </div>
                <p className="text-xs text-slate-500 mb-4">
                  Enter sample student details or load a preset scenario. Contact number is optional
                  for demo privacy.
                </p>

                <div className="mb-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                    Sample Scenarios
                  </span>
                  <div className="flex flex-wrap gap-2">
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

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="edu-student-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                    >
                      Student Name *
                    </label>
                    <input
                      id="edu-student-name"
                      type="text"
                      value={formData.studentName}
                      onChange={(e) => handleFieldChange("studentName", e.target.value)}
                      placeholder="e.g., Diya Nair"
                      aria-invalid={Boolean(fieldErrors.studentName)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                    />
                    {fieldErrors.studentName && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.studentName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="edu-contact"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                    >
                      Contact Number (Optional)
                    </label>
                    <input
                      id="edu-contact"
                      type="tel"
                      value={formData.contactNumber}
                      onChange={(e) => handleFieldChange("contactNumber", e.target.value)}
                      placeholder="+91 98450 00000"
                      aria-invalid={Boolean(fieldErrors.contactNumber)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                    />
                    {fieldErrors.contactNumber && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.contactNumber}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="edu-level"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Current Education Level *
                      </label>
                      <select
                        id="edu-level"
                        value={formData.educationLevel}
                        onChange={(e) => handleFieldChange("educationLevel", e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      >
                        {EDUCATION_LEVELS.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="edu-course"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Interested Course *
                      </label>
                      <select
                        id="edu-course"
                        value={formData.interestedCourse}
                        onChange={(e) => handleFieldChange("interestedCourse", e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      >
                        {COURSE_OPTIONS.map((course) => (
                          <option key={course} value={course}>
                            {course}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="edu-destination"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Study Destination *
                      </label>
                      <select
                        id="edu-destination"
                        value={formData.preferredDestination}
                        onChange={(e) => handleFieldChange("preferredDestination", e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      >
                        {DESTINATION_OPTIONS.map((dest) => (
                          <option key={dest} value={dest}>
                            {dest}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="edu-budget"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Indicative Budget *
                      </label>
                      <select
                        id="edu-budget"
                        value={formData.budget}
                        onChange={(e) => handleFieldChange("budget", e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      >
                        {BUDGET_OPTIONS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="edu-intake"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                    >
                      Preferred Intake *
                    </label>
                    <select
                      id="edu-intake"
                      value={formData.preferredIntake}
                      onChange={(e) => handleFieldChange("preferredIntake", e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                    >
                      {INTAKE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-primary hover:bg-blue-700 text-white font-semibold text-sm transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  >
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>RUN ADMISSIONS AUTOMATION</span>
                  </button>
                </form>
              </div>
            </div>

            {/* Workflow Execution & Results Column */}
            <div ref={executionRef} className="lg:col-span-7 space-y-6">
              {!hasStarted ? (
                <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-8 md:p-12 text-center">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-primary flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-[#0B1426] mb-2">
                    Admissions Automation Workbench
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Submit student requirements or choose a sample profile on the left to observe
                    requirement extraction, illustrative course matching (including budget/preference
                    gaps), counsellor routing, and follow-up generation.
                  </p>
                </div>
              ) : (
                <>
                  <WorkflowVisualizer
                    title="Education Admissions Workflow"
                    subtitle="Local rule engine + illustrative sample course catalogue"
                    steps={player.steps}
                    activeStepIndex={player.activeIndex}
                    isRunning={player.isRunning}
                    isComplete={player.isComplete}
                    hasFailed={player.hasFailed}
                    onFastForward={player.fastForward}
                    onReset={handleReset}
                  />

                  {isSuccessResult && workflowResult && (
                    <div className="space-y-6">
                      {/* Step 3+: Extracted Education Requirements */}
                      {completed >= 3 && workflowResult.extractedRequirements && (
                        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                          <div className="flex items-center gap-2.5 mb-4">
                            <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
                              <ClipboardList className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <div>
                              <h4 className="text-base font-heading font-bold text-[#0B1426]">
                                Extracted Student Requirements
                              </h4>
                              <p className="text-xs text-slate-500">
                                Structured intake parameters ready for matching rules
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                              <div className="text-[11px] font-semibold uppercase text-slate-500">
                                Education Level
                              </div>
                              <div className="text-sm font-bold text-[#0B1426] mt-0.5">
                                {workflowResult.extractedRequirements.educationLevel}
                              </div>
                            </div>
                            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                              <div className="text-[11px] font-semibold uppercase text-slate-500">
                                Course Interest
                              </div>
                              <div className="text-sm font-bold text-[#0B1426] mt-0.5">
                                {workflowResult.extractedRequirements.interestedCourse}
                              </div>
                            </div>
                            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                              <div className="text-[11px] font-semibold uppercase text-slate-500">
                                Destination
                              </div>
                              <div className="text-sm font-bold text-[#0B1426] mt-0.5">
                                {workflowResult.extractedRequirements.preferredDestination}
                              </div>
                            </div>
                            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                              <div className="text-[11px] font-semibold uppercase text-slate-500">
                                Budget Range
                              </div>
                              <div className="text-sm font-bold text-[#0B1426] mt-0.5">
                                {workflowResult.extractedRequirements.budget}
                              </div>
                            </div>
                            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 sm:col-span-2">
                              <div className="text-[11px] font-semibold uppercase text-slate-500">
                                Preferred Intake
                              </div>
                              <div className="text-sm font-bold text-[#0B1426] mt-0.5">
                                {workflowResult.extractedRequirements.preferredIntake}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Step 5+: Course Matches */}
                      {completed >= 5 &&
                        workflowResult.strongMatches &&
                        workflowResult.alternativeMatches && (
                          <MatchResults
                            kind="education"
                            strongMatches={workflowResult.strongMatches}
                            alternativeMatches={workflowResult.alternativeMatches}
                          />
                        )}

                      {/* Step 6+: Enquiry Score */}
                      {completed >= 6 && workflowResult.leadScore && (
                        <LeadScoreCard
                          title="Enquiry Prioritisation & Score"
                          result={workflowResult.leadScore}
                        />
                      )}

                      {/* Step 7+: Counsellor Assignment */}
                      {completed >= 7 && workflowResult.assignedCounsellor && (
                        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                          <div className="flex items-center gap-2.5 mb-4">
                            <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
                              <UserCheck className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <div>
                              <h4 className="text-base font-heading font-bold text-[#0B1426]">
                                Counsellor Assignment
                              </h4>
                              <p className="text-xs text-slate-500">
                                {workflowResult.assignedCounsellor.availabilityStatus}
                              </p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                              <div className="text-[11px] font-semibold uppercase text-slate-500">
                                Assigned Counsellor
                              </div>
                              <div className="text-sm font-bold text-[#0B1426] mt-0.5">
                                {workflowResult.assignedCounsellor.name}
                              </div>
                            </div>
                            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                              <div className="text-[11px] font-semibold uppercase text-slate-500">
                                Expertise Areas
                              </div>
                              <div className="text-xs font-semibold text-[#0B1426] mt-0.5">
                                {workflowResult.assignedCounsellor.expertiseAreas.join(", ")} •{" "}
                                {workflowResult.assignedCounsellor.destinationExpertise.join(", ")}
                              </div>
                            </div>
                          </div>

                          <div className="rounded-xl bg-blue-50/70 border border-blue-100 px-3.5 py-2.5 text-xs text-slate-700">
                            <strong className="text-[#0B1426]">Assignment Reason: </strong>
                            {workflowResult.assignedCounsellor.assignmentReason}
                          </div>
                        </div>
                      )}

                      {/* Step 8+: CRM Record */}
                      {completed >= 8 && workflowResult.crmRecord && (
                        <CRMRecordPreview
                          title="Student Admissions CRM Record"
                          badgeText="SIMULATED CRM UPDATE — NO EXTERNAL CRM CONNECTED."
                          record={
                            workflowResult.crmRecord as unknown as Record<
                              string,
                              string | number | string[]
                            >
                          }
                        />
                      )}

                      {/* Step 9+: Chat Response Preview */}
                      {completed >= 9 && workflowResult.studentResponseMessage && (
                        <MessagePreview
                          title="Personalised Student Response"
                          channelLabel="Admissions Chat / Email Draft"
                          recipientLabel={
                            formData.contactNumber.trim() || formData.studentName.trim()
                          }
                          statusBadge="RESPONSE PREPARED — NOT SENT."
                          message={workflowResult.studentResponseMessage}
                          variant="chat"
                        />
                      )}

                      {/* Step 10+: Follow-up Task */}
                      {completed >= 10 && workflowResult.followUpTask && (
                        <FollowUpCard
                          title="Counselling Follow-Up Task"
                          badgeText="SIMULATED FOLLOW-UP — NO REAL TASK CREATED."
                          fields={[
                            {
                              label: "Assigned Counsellor",
                              value: workflowResult.followUpTask.assignedCounsellor,
                            },
                            {
                              label: "Student Priority",
                              value: workflowResult.followUpTask.studentPriority,
                            },
                            {
                              label: "Suggested Follow-Up",
                              value: workflowResult.followUpTask.suggestedFollowUp,
                            },
                          ]}
                          recommendedAction={workflowResult.followUpTask.recommendedNextAction}
                        />
                      )}

                      {/* Final Summary */}
                      {player.isComplete && (
                        <AutomationSummary
                          items={[
                            "Student enquiry processed.",
                            "Requirements extracted.",
                            "Courses matched.",
                            "Priority calculated.",
                            "Counsellor assigned.",
                            "CRM record prepared.",
                            "Personal response prepared.",
                            "Follow-up task prepared.",
                          ]}
                          onReset={handleReset}
                          resetLabel="RUN ANOTHER DEMO"
                          ctaHeading="WANT TO AUTOMATE YOUR ADMISSIONS PROCESS?"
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
        </div>
      </section>

      <AutomationContactSection
        defaultIndustry="Education"
        sourceLabel="AI Automation Demo — Education"
      />

      <Footer />
      <WhatsAppButton />
      <LeadFormModal />
    </main>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  Clock,
  RefreshCw,
  Stethoscope,
  XCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadFormModal from "@/components/LeadFormModal";
import {
  DEMO_DOCTORS,
  HEALTHCARE_DEPARTMENTS,
  HealthcareDepartment,
  TimeWindow,
} from "@/lib/automation/data/doctors";
import {
  AvailableSlotOption,
  cancelDemoAppointment,
  createDemoAppointment,
  DemoAppointmentRecord,
  findAvailableSlots,
  formatReadableDate,
  HealthcareDiscoveryResult,
  processHealthcareAppointment,
  rescheduleDemoAppointment,
} from "@/lib/automation/healthcareAutomation";
import { useWorkflowPlayer } from "@/lib/automation/useWorkflowPlayer";
import { WorkflowStepItem } from "@/lib/automation/types";
import { getTodayLocalISO, HealthcareFormInput } from "@/lib/automation/validation";
import AutomationHero from "./AutomationHero";
import DemoDisclaimer from "./DemoDisclaimer";
import WorkflowVisualizer from "./WorkflowVisualizer";
import MessagePreview from "./MessagePreview";
import FollowUpCard from "./FollowUpCard";
import AutomationSummary from "./AutomationSummary";
import AutomationContactSection from "./AutomationContactSection";

const SESSION_STORAGE_KEY = "scalix_hc_demo_booked_slots_v1";
const TIME_WINDOWS: TimeWindow[] = ["Morning", "Afternoon", "Evening"];

const getTomorrowISO = (): string => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export default function HealthcareDemo() {
  const todayISO = useMemo(() => getTodayLocalISO(), []);

  const [formData, setFormData] = useState<HealthcareFormInput>(() => ({
    patientName: "",
    contactNumber: "",
    department: "General Medicine",
    preferredDoctor: "",
    preferredDate: getTomorrowISO(),
    preferredTime: "Morning",
  }));

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [bookedSlotKeys, setBookedSlotKeys] = useState<string[]>([]);
  const [discoveryResult, setDiscoveryResult] = useState<HealthcareDiscoveryResult | null>(null);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [appointment, setAppointment] = useState<DemoAppointmentRecord | null>(null);
  const [phase, setPhase] = useState<"idle" | "discovery" | "booking">("idle");

  const [showReschedulePanel, setShowReschedulePanel] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const player = useWorkflowPlayer(850);
  const executionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setBookedSlotKeys(parsed.filter((x) => typeof x === "string"));
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistBookedSlots = (nextKeys: string[]) => {
    setBookedSlotKeys(nextKeys);
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(nextKeys));
    } catch {
      // Ignore storage errors
    }
  };

  const departmentDoctors = useMemo(
    () => DEMO_DOCTORS.filter((d) => d.department === formData.department),
    [formData.department]
  );

  const handleFieldChange = <K extends keyof HealthcareFormInput>(
    field: K,
    value: HealthcareFormInput[K]
  ) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === "department") {
        updated.preferredDoctor = "";
      }
      return updated;
    });
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const loadSamplePreset = (dept: HealthcareDepartment, name: string, window: TimeWindow) => {
    setFormData({
      patientName: name,
      contactNumber: "+91 98490 54321",
      department: dept,
      preferredDoctor: "",
      preferredDate: getTomorrowISO(),
      preferredTime: window,
    });
    setFieldErrors({});
  };

  const handleCheckAvailability = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBookingError(null);
    setActionNotice(null);
    setShowReschedulePanel(false);
    setShowCancelConfirm(false);
    setAppointment(null);

    const res = processHealthcareAppointment(formData, bookedSlotKeys);
    setFieldErrors(res.errors);
    setDiscoveryResult(res);
    setPhase("discovery");
    player.play(res.steps);

    setTimeout(() => {
      executionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const handleBookSlot = (slot: AvailableSlotOption) => {
    setBookingError(null);
    setActionNotice(null);

    const bookingOutcome = createDemoAppointment(formData, slot, bookedSlotKeys);
    const discoveryCompletedSteps: WorkflowStepItem[] =
      discoveryResult?.steps.map((s) => ({ ...s, status: "completed" as const })) ?? [];

    const combinedSteps = [...discoveryCompletedSteps, ...bookingOutcome.completionSteps];
    setPhase("booking");

    if (!bookingOutcome.success || !bookingOutcome.appointment) {
      setBookingError(
        bookingOutcome.error || "This slot could not be booked because it is already reserved."
      );
      player.play(combinedSteps);
      return;
    }

    const updatedBooked = [...bookedSlotKeys, slot.slotKey];
    persistBookedSlots(updatedBooked);
    setAppointment(bookingOutcome.appointment);

    player.play(combinedSteps, discoveryCompletedSteps.length, discoveryCompletedSteps.length);
  };

  const rescheduleOptions = useMemo(() => {
    if (!appointment) return [];
    const found = findAvailableSlots(
      appointment.department,
      "",
      appointment.date,
      appointment.timeWindow,
      bookedSlotKeys
    );
    return found.slots.filter(
      (s) => s.slotKey !== appointment.slotKey && !s.isBookedInSession
    );
  }, [appointment, bookedSlotKeys]);

  const handleReschedule = (newSlot: AvailableSlotOption) => {
    if (!appointment) return;
    if (bookedSlotKeys.includes(newSlot.slotKey)) {
      setActionNotice("That slot is already reserved in this session.");
      return;
    }

    const updatedRecord = rescheduleDemoAppointment(appointment, newSlot);
    const nextBooked = bookedSlotKeys
      .filter((k) => k !== appointment.slotKey)
      .concat(newSlot.slotKey);

    persistBookedSlots(nextBooked);
    setAppointment(updatedRecord);
    setShowReschedulePanel(false);
    setActionNotice(
      `Demo appointment rescheduled to ${newSlot.time} with ${newSlot.doctorName}.`
    );
  };

  const handleConfirmCancel = () => {
    if (!appointment) return;
    const cancelledRecord = cancelDemoAppointment(appointment);
    const nextBooked = bookedSlotKeys.filter((k) => k !== appointment.slotKey);

    persistBookedSlots(nextBooked);
    setAppointment(cancelledRecord);
    setShowCancelConfirm(false);
    setShowReschedulePanel(false);
    setActionNotice(
      "Simulated appointment marked CANCELLED and its demo slot has been released in this session."
    );
  };

  const handleResetDemo = () => {
    player.reset();
    setDiscoveryResult(null);
    setAppointment(null);
    setBookingError(null);
    setActionNotice(null);
    setShowReschedulePanel(false);
    setShowCancelConfirm(false);
    setPhase("idle");
  };

  const handleClearSessionBookings = () => {
    persistBookedSlots([]);
    setActionNotice("Cleared all simulated slot locks for this browser session.");
    if (discoveryResult?.isValid) {
      const refreshed = processHealthcareAppointment(formData, []);
      setDiscoveryResult(refreshed);
    }
  };

  const slotsReadyToSelect =
    phase === "discovery" && player.isComplete && discoveryResult?.isValid === true;
  const bookingComplete = phase === "booking" && player.isComplete && appointment !== null;

  const liveAvailableSlots = useMemo(() => {
    if (!discoveryResult?.availableSlots) return [];
    return discoveryResult.availableSlots.map((slot) => ({
      ...slot,
      isBookedInSession: bookedSlotKeys.includes(slot.slotKey),
    }));
  }, [discoveryResult, bookedSlotKeys]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <AutomationHero
        compact
        label="INTERACTIVE AUTOMATION DEMO"
        heading="SIMPLIFY APPOINTMENTS. SUPPORT YOUR FRONT DESK."
        description="Experience how an automated appointment workflow can organise patient enquiries, check doctor availability, prepare booking confirmations, and manage scheduling requests."
        backHref="/ai-automation"
        backLabel="Back to AI Automation Demo Centre"
      />

      <section className="bg-white border-b border-slate-200 py-3.5">
        <div className="container mx-auto px-6 md:px-10 max-w-7xl space-y-2.5">
          <DemoDisclaimer compact />
          <div className="rounded-xl border border-blue-200 bg-blue-50/80 px-4 py-2 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-[#0B1426]">Administrative Scheduling Demo Only:</strong> Does
              not provide medical diagnosis, treatment advice, prescriptions, or store real patient
              data.
            </span>
            {bookedSlotKeys.length > 0 && (
              <button
                type="button"
                onClick={handleClearSessionBookings}
                className="font-semibold text-primary hover:underline"
              >
                Clear {bookedSlotKeys.length} session slot lock(s)
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-10">
        <div className="container mx-auto px-6 md:px-10 max-w-7xl space-y-6">
          {/* Horizontal Intake Form Bar */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 md:p-6 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary shrink-0">
                  <Stethoscope className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base md:text-lg font-heading font-bold text-[#0B1426]">
                    TRY THE HEALTHCARE AUTOMATION
                  </h2>
                  <p className="text-xs text-slate-500">
                    Use fictional sample details. All doctors and schedules are demonstration data.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                  Presets:
                </span>
                <button
                  type="button"
                  onClick={() =>
                    loadSamplePreset("General Medicine", "Meenakshi Iyer", "Morning")
                  }
                  className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 text-slate-700 hover:text-primary transition-colors"
                >
                  General OPD (Morning)
                </button>
                <button
                  type="button"
                  onClick={() => loadSamplePreset("Cardiology", "Raghavendra Rao", "Evening")}
                  className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 text-slate-700 hover:text-primary transition-colors"
                >
                  Cardiology (Evening)
                </button>
              </div>
            </div>

            <form onSubmit={handleCheckAvailability} noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-start">
                <div>
                  <label
                    htmlFor="hc-patient-name"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Patient Name (Sample) *
                  </label>
                  <input
                    id="hc-patient-name"
                    type="text"
                    value={formData.patientName}
                    onChange={(e) => handleFieldChange("patientName", e.target.value)}
                    placeholder="e.g., Meenakshi Iyer"
                    aria-invalid={Boolean(fieldErrors.patientName)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                  {fieldErrors.patientName && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                      {fieldErrors.patientName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="hc-contact"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Contact Number (Optional)
                  </label>
                  <input
                    id="hc-contact"
                    type="tel"
                    value={formData.contactNumber}
                    onChange={(e) => handleFieldChange("contactNumber", e.target.value)}
                    placeholder="+91 98490 00000"
                    aria-invalid={Boolean(fieldErrors.contactNumber)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                  {fieldErrors.contactNumber && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                      {fieldErrors.contactNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="hc-department"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Department *
                  </label>
                  <select
                    id="hc-department"
                    value={formData.department}
                    onChange={(e) => handleFieldChange("department", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    {HEALTHCARE_DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hc-doctor"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Preferred Doctor (Optional)
                  </label>
                  <select
                    id="hc-doctor"
                    value={formData.preferredDoctor}
                    onChange={(e) => handleFieldChange("preferredDoctor", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="">Any Available {formData.department} Doctor</option>
                    {departmentDoctors.map((doc) => (
                      <option key={doc.id} value={doc.name}>
                        {doc.name} ({doc.consultationDuration})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hc-date"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="hc-date"
                    type="date"
                    min={todayISO}
                    value={formData.preferredDate}
                    onChange={(e) => handleFieldChange("preferredDate", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.preferredDate)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                  {fieldErrors.preferredDate && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                      {fieldErrors.preferredDate}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="hc-time"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Preferred Time *
                  </label>
                  <select
                    id="hc-time"
                    value={formData.preferredTime}
                    onChange={(e) =>
                      handleFieldChange("preferredTime", e.target.value as TimeWindow)
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    {TIME_WINDOWS.map((win) => (
                      <option key={win} value={win}>
                        {win}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 lg:pt-5">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl bg-primary hover:bg-blue-700 text-white font-semibold text-sm transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 h-[42px]"
                  >
                    <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                    <span>CHECK APPOINTMENT AVAILABILITY</span>
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Horizontal Execution & Results Workspace */}
          <div ref={executionRef} className="space-y-5">
            {phase === "idle" ? (
              <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-8 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-primary flex items-center justify-center shrink-0">
                  <CalendarClock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-base font-heading font-bold text-[#0B1426]">
                    Front-Desk Scheduling Simulator Ready
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Submit a sample enquiry above to inspect fictional schedules, test duplicate-slot
                    protection, and simulate rescheduling or cancellation.
                  </p>
                </div>
              </div>
            ) : (
              <>
                <WorkflowVisualizer
                  title="Healthcare Appointment Workflow"
                  subtitle="Local doctor roster + session slot reservation engine"
                  steps={player.steps}
                  activeStepIndex={player.activeIndex}
                  isRunning={player.isRunning}
                  isComplete={player.isComplete}
                  hasFailed={player.hasFailed}
                  onFastForward={player.fastForward}
                  onReset={handleResetDemo}
                />

                {/* Slot Selection Horizontal Grid */}
                {(slotsReadyToSelect || (phase === "booking" && bookingError)) && (
                  <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <h4 className="text-base font-heading font-bold text-[#0B1426]">
                          Select an Available Demonstration Slot
                        </h4>
                        <p className="text-xs text-slate-500">
                          {formData.department} • {formatReadableDate(formData.preferredDate)} •
                          Session-locked slots cannot be double-booked
                        </p>
                      </div>
                    </div>

                    {discoveryResult?.fallbackNotice && (
                      <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
                        {discoveryResult.fallbackNotice}
                      </div>
                    )}

                    {bookingError && (
                      <div
                        role="alert"
                        className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 flex items-start gap-2"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{bookingError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {discoveryResult?.matchedDoctors.map((doc) => {
                        const docSlots = liveAvailableSlots.filter((s) => s.doctorId === doc.id);
                        return (
                          <div
                            key={doc.id}
                            className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                              <div>
                                <h5 className="text-sm font-bold text-[#0B1426]">{doc.name}</h5>
                                <p className="text-xs text-slate-600">
                                  {doc.qualification} • {doc.consultationDuration}
                                </p>
                              </div>
                              <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                                Sample Roster
                              </span>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                              {docSlots.map((slot) => (
                                <button
                                  key={slot.slotKey}
                                  type="button"
                                  disabled={slot.isBookedInSession}
                                  onClick={() => handleBookSlot(slot)}
                                  className={`rounded-lg border px-2.5 py-2 text-left transition-all ${
                                    slot.isBookedInSession
                                      ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
                                      : slot.isPreferredWindow
                                        ? "bg-white border-blue-200 hover:border-primary hover:bg-blue-50 text-[#0B1426]"
                                        : "bg-white border-slate-200 hover:border-primary hover:bg-slate-50 text-slate-700"
                                  }`}
                                >
                                  <div className="flex items-center gap-1 text-xs font-bold">
                                    <Clock className="w-3 h-3 text-primary" aria-hidden="true" />
                                    <span>{slot.time}</span>
                                  </div>
                                  <div className="text-[10px] text-slate-500 mt-0.5 truncate">
                                    {slot.isBookedInSession
                                      ? "Booked"
                                      : slot.isPreferredWindow
                                        ? `${slot.timeWindow} ★`
                                        : slot.timeWindow}
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Horizontal 3-Column Booking Dashboard */}
                {bookingComplete && appointment && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
                      {/* Col 1: Appointment Record + Reschedule / Cancel */}
                      <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                              </div>
                              <div>
                                <h4 className="text-sm font-heading font-bold text-[#0B1426]">
                                  Appointment Record
                                </h4>
                                <p className="text-[11px] text-slate-500">
                                  {appointment.appointmentId}
                                </p>
                              </div>
                            </div>

                            <span
                              className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                                appointment.status === "CANCELLED"
                                  ? "bg-red-50 text-red-700 border-red-200"
                                  : "bg-amber-100 text-amber-900 border-amber-200"
                              }`}
                            >
                              {appointment.status === "CANCELLED"
                                ? "CANCELLED"
                                : "DEMO BOOKING — NOT REAL"}
                            </span>
                          </div>

                          {actionNotice && (
                            <div className="mb-3 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-[11px] font-medium text-blue-900">
                              {actionNotice}
                            </div>
                          )}

                          <dl className="grid grid-cols-2 gap-2 mb-4">
                            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
                              <dt className="text-[10px] font-semibold uppercase text-slate-500">
                                Patient
                              </dt>
                              <dd className="text-xs font-bold text-[#0B1426] mt-0.5">
                                {appointment.patientName}
                              </dd>
                            </div>
                            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
                              <dt className="text-[10px] font-semibold uppercase text-slate-500">
                                Status
                              </dt>
                              <dd
                                className={`text-xs font-bold mt-0.5 ${
                                  appointment.status === "CANCELLED"
                                    ? "text-red-600"
                                    : "text-emerald-700"
                                }`}
                              >
                                {appointment.status}
                              </dd>
                            </div>
                            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
                              <dt className="text-[10px] font-semibold uppercase text-slate-500">
                                Department
                              </dt>
                              <dd className="text-xs font-bold text-[#0B1426] mt-0.5">
                                {appointment.department}
                              </dd>
                            </div>
                            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
                              <dt className="text-[10px] font-semibold uppercase text-slate-500">
                                Doctor
                              </dt>
                              <dd className="text-xs font-bold text-[#0B1426] mt-0.5">
                                {appointment.doctorName}
                              </dd>
                            </div>
                            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5 col-span-2">
                              <dt className="text-[10px] font-semibold uppercase text-slate-500">
                                Date & Time
                              </dt>
                              <dd className="text-xs font-bold text-[#0B1426] mt-0.5">
                                {formatReadableDate(appointment.date)} • {appointment.time}
                              </dd>
                            </div>
                          </dl>
                        </div>

                        {appointment.status !== "CANCELLED" && (
                          <div className="space-y-3 pt-3 border-t border-slate-100">
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setShowReschedulePanel((prev) => !prev);
                                  setShowCancelConfirm(false);
                                }}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-blue-200 bg-blue-50 hover:bg-blue-100 text-primary text-xs font-semibold transition-colors"
                              >
                                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Reschedule</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setShowCancelConfirm((prev) => !prev);
                                  setShowReschedulePanel(false);
                                }}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold transition-colors"
                              >
                                <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Cancel</span>
                              </button>
                            </div>

                            {showReschedulePanel && (
                              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3">
                                <h5 className="text-[11px] font-bold uppercase tracking-wider text-[#0B1426] mb-2">
                                  Choose Alternate Slot
                                </h5>
                                {rescheduleOptions.length === 0 ? (
                                  <p className="text-xs text-slate-600">
                                    No alternate slots open for this date in session.
                                  </p>
                                ) : (
                                  <div className="grid grid-cols-2 gap-1.5 max-h-32 overflow-y-auto">
                                    {rescheduleOptions.slice(0, 6).map((opt) => (
                                      <button
                                        key={opt.slotKey}
                                        type="button"
                                        onClick={() => handleReschedule(opt)}
                                        className="rounded-lg border border-slate-200 bg-white hover:border-primary px-2 py-1.5 text-left"
                                      >
                                        <div className="text-[11px] font-bold text-[#0B1426]">
                                          {opt.time}
                                        </div>
                                        <div className="text-[10px] text-slate-500 truncate">
                                          {opt.doctorName.replace(" (Demo Doctor)", "")}
                                        </div>
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
                            )}

                            {showCancelConfirm && (
                              <div className="rounded-xl border border-red-200 bg-red-50 p-3 space-y-2">
                                <p className="text-[11px] font-semibold text-red-900">
                                  Confirm local cancellation of {appointment.appointmentId}?
                                </p>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => setShowCancelConfirm(false)}
                                    className="px-2.5 py-1 rounded border border-slate-300 bg-white text-[11px] font-semibold text-slate-700"
                                  >
                                    Keep
                                  </button>
                                  <button
                                    type="button"
                                    onClick={handleConfirmCancel}
                                    className="px-2.5 py-1 rounded bg-red-600 hover:bg-red-700 text-[11px] font-semibold text-white"
                                  >
                                    Confirm Cancel
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Col 2: Confirmation Preview */}
                      <MessagePreview
                        title="Appointment Confirmation"
                        channelLabel="Patient Notification Preview"
                        recipientLabel={appointment.contactNumber}
                        statusBadge="CONFIRMATION PREPARED — NOT SENT."
                        message={appointment.confirmationMessage}
                        variant="whatsapp"
                      />

                      {/* Col 3: Reminder Task */}
                      <FollowUpCard
                        title="Pre-Visit Reminder Task"
                        badgeText="REMINDER SIMULATED — NO REAL NOTIFICATION SCHEDULED."
                        fields={[
                          { label: "Patient", value: appointment.patientName },
                          {
                            label: "Channel Preview",
                            value: appointment.reminderSummary.channelPreview,
                          },
                          { label: "Consultation Duration", value: appointment.duration },
                          { label: "Current Status", value: appointment.status },
                        ]}
                        recommendedActionLabel="Simulated Reminder Schedule"
                        recommendedAction={appointment.reminderSummary.scheduledOffset}
                      />
                    </div>

                    <AutomationSummary
                      items={[
                        "Enquiry processed.",
                        "Department identified.",
                        "Doctor matched.",
                        "Available slots checked.",
                        "Demo appointment created.",
                        "Confirmation prepared.",
                        "Reminder prepared.",
                      ]}
                      onReset={handleResetDemo}
                      resetLabel="RUN ANOTHER DEMO"
                      ctaHeading="WANT TO AUTOMATE YOUR CLINIC OR HOSPITAL OPERATIONS?"
                      ctaButtonLabel="BUILD MY AUTOMATION"
                      ctaHref="#automation-enquiry"
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      <AutomationContactSection
        defaultIndustry="Healthcare"
        sourceLabel="AI Automation Demo — Healthcare"
      />

      <Footer />
      <WhatsAppButton />
      <LeadFormModal />
    </main>
  );
}

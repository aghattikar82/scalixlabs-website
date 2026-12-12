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

  // Reschedule & Cancel inline UX state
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

    // Re-read current session bookings to strictly block duplicate booking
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

    // Animate Steps 06–09 while Steps 01–05 remain completed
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

  // Refresh slot reservation flags dynamically against current bookedSlotKeys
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
        label="INTERACTIVE AUTOMATION DEMO"
        heading="SIMPLIFY APPOINTMENTS. SUPPORT YOUR FRONT DESK."
        description="Experience how an automated appointment workflow can organise patient enquiries, check doctor availability, prepare booking confirmations, and manage scheduling requests."
        backHref="/ai-automation"
        backLabel="Back to AI Automation Demo Centre"
      />

      <section className="bg-white border-b border-slate-200 py-5">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl space-y-3">
          <DemoDisclaimer />
          <div className="rounded-xl border border-blue-200 bg-blue-50/80 px-4 py-2.5 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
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

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Column */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white border border-slate-200 p-6 md:p-7 shadow-sm">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
                    <Stethoscope className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-lg font-heading font-bold text-[#0B1426]">
                    TRY THE HEALTHCARE AUTOMATION
                  </h2>
                </div>
                <p className="text-xs text-slate-500 mb-4">
                  Use fictional sample details. All doctors and schedules are demonstration data.
                </p>

                <div className="mb-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                    Quick Sample Inputs
                  </span>
                  <div className="flex flex-wrap gap-2">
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

                <form onSubmit={handleCheckAvailability} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="hc-patient-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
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
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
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
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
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
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                    >
                      Preferred Doctor (Optional — Demo Roster)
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="hc-date"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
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
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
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
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-primary hover:bg-blue-700 text-white font-semibold text-sm transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  >
                    <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                    <span>CHECK APPOINTMENT AVAILABILITY</span>
                  </button>
                </form>
              </div>
            </div>

            {/* Workflow Execution & Scheduling Column */}
            <div ref={executionRef} className="lg:col-span-7 space-y-6">
              {phase === "idle" ? (
                <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-8 md:p-12 text-center">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-primary flex items-center justify-center mx-auto mb-4">
                    <CalendarClock className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-[#0B1426] mb-2">
                    Front-Desk Scheduling Simulator
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Submit a sample appointment enquiry on the left to check fictional doctor
                    schedules, choose an open slot, and test duplicate-slot protection,
                    rescheduling, and cancellation.
                  </p>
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

                  {/* Slot Selection Stage */}
                  {(slotsReadyToSelect || (phase === "booking" && bookingError)) && (
                    <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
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
                        <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
                          {discoveryResult.fallbackNotice}
                        </div>
                      )}

                      {bookingError && (
                        <div
                          role="alert"
                          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700 flex items-start gap-2"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{bookingError}</span>
                        </div>
                      )}

                      <div className="space-y-4">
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
                                    {doc.qualification} • Consultation: {doc.consultationDuration}
                                  </p>
                                </div>
                                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                                  Sample Roster
                                </span>
                              </div>

                              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                                {docSlots.map((slot) => (
                                  <button
                                    key={slot.slotKey}
                                    type="button"
                                    disabled={slot.isBookedInSession}
                                    onClick={() => handleBookSlot(slot)}
                                    className={`rounded-lg border px-3 py-2 text-left transition-all ${
                                      slot.isBookedInSession
                                        ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
                                        : slot.isPreferredWindow
                                          ? "bg-white border-blue-200 hover:border-primary hover:bg-blue-50 text-[#0B1426]"
                                          : "bg-white border-slate-200 hover:border-primary hover:bg-slate-50 text-slate-700"
                                    }`}
                                  >
                                    <div className="flex items-center gap-1.5 text-xs font-bold">
                                      <Clock className="w-3 h-3 text-primary" aria-hidden="true" />
                                      <span>{slot.time}</span>
                                    </div>
                                    <div className="text-[10px] text-slate-500 mt-0.5">
                                      {slot.isBookedInSession
                                        ? "Booked in Session"
                                        : slot.isPreferredWindow
                                          ? `${slot.timeWindow} (Preferred)`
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

                  {/* Confirmed Appointment Details + Reschedule / Cancel */}
                  {bookingComplete && appointment && (
                    <div className="space-y-6">
                      <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <div>
                              <h4 className="text-base font-heading font-bold text-[#0B1426]">
                                Simulated Appointment Record
                              </h4>
                              <p className="text-xs text-slate-500">
                                ID: {appointment.appointmentId}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
                              appointment.status === "CANCELLED"
                                ? "bg-red-50 text-red-700 border-red-200"
                                : "bg-amber-100 text-amber-900 border-amber-200"
                            }`}
                          >
                            {appointment.status === "CANCELLED"
                              ? "CANCELLED (DEMO)"
                              : "DEMO BOOKING — NO REAL APPOINTMENT CREATED."}
                          </span>
                        </div>

                        {actionNotice && (
                          <div className="mb-4 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-medium text-blue-900">
                            {actionNotice}
                          </div>
                        )}

                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                            <dt className="text-[11px] font-semibold uppercase text-slate-500">
                              Appointment ID
                            </dt>
                            <dd className="text-sm font-bold text-[#0B1426] mt-0.5">
                              {appointment.appointmentId}
                            </dd>
                          </div>
                          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                            <dt className="text-[11px] font-semibold uppercase text-slate-500">
                              Status
                            </dt>
                            <dd
                              className={`text-sm font-bold mt-0.5 ${
                                appointment.status === "CANCELLED"
                                  ? "text-red-600"
                                  : "text-emerald-700"
                              }`}
                            >
                              {appointment.status}
                            </dd>
                          </div>
                          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                            <dt className="text-[11px] font-semibold uppercase text-slate-500">
                              Patient Name
                            </dt>
                            <dd className="text-sm font-bold text-[#0B1426] mt-0.5">
                              {appointment.patientName}
                            </dd>
                          </div>
                          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                            <dt className="text-[11px] font-semibold uppercase text-slate-500">
                              Department
                            </dt>
                            <dd className="text-sm font-bold text-[#0B1426] mt-0.5">
                              {appointment.department}
                            </dd>
                          </div>
                          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                            <dt className="text-[11px] font-semibold uppercase text-slate-500">
                              Doctor
                            </dt>
                            <dd className="text-sm font-bold text-[#0B1426] mt-0.5">
                              {appointment.doctorName}
                            </dd>
                          </div>
                          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                            <dt className="text-[11px] font-semibold uppercase text-slate-500">
                              Date & Time
                            </dt>
                            <dd className="text-sm font-bold text-[#0B1426] mt-0.5">
                              {formatReadableDate(appointment.date)} • {appointment.time}
                            </dd>
                          </div>
                        </dl>

                        {/* Reschedule & Cancel Actions */}
                        {appointment.status !== "CANCELLED" && (
                          <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-200">
                            <button
                              type="button"
                              onClick={() => {
                                setShowReschedulePanel((prev) => !prev);
                                setShowCancelConfirm(false);
                              }}
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-primary text-xs font-semibold transition-colors"
                            >
                              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Reschedule Appointment</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setShowCancelConfirm((prev) => !prev);
                                setShowReschedulePanel(false);
                              }}
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold transition-colors"
                            >
                              <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Cancel Appointment</span>
                            </button>
                          </div>
                        )}

                        {/* Reschedule Selector */}
                        {showReschedulePanel && appointment.status !== "CANCELLED" && (
                          <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                            <h5 className="text-xs font-bold uppercase tracking-wider text-[#0B1426] mb-2">
                              Select Another Open Demo Slot ({appointment.department})
                            </h5>
                            {rescheduleOptions.length === 0 ? (
                              <p className="text-xs text-slate-600">
                                No alternate slots open for this date in session.
                              </p>
                            ) : (
                              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                {rescheduleOptions.slice(0, 9).map((opt) => (
                                  <button
                                    key={opt.slotKey}
                                    type="button"
                                    onClick={() => handleReschedule(opt)}
                                    className="rounded-lg border border-slate-200 bg-white hover:border-primary hover:bg-blue-50 px-3 py-2 text-left transition-colors"
                                  >
                                    <div className="text-xs font-bold text-[#0B1426]">
                                      {opt.time}
                                    </div>
                                    <div className="text-[11px] text-slate-500 truncate">
                                      {opt.doctorName.replace(" (Demo Doctor)", "")}
                                    </div>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Cancel Confirmation */}
                        {showCancelConfirm && appointment.status !== "CANCELLED" && (
                          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <p className="text-xs font-semibold text-red-900">
                              Confirm cancellation of simulated appointment{" "}
                              {appointment.appointmentId}? This only updates local demo state.
                            </p>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => setShowCancelConfirm(false)}
                                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700"
                              >
                                Keep Booking
                              </button>
                              <button
                                type="button"
                                onClick={handleConfirmCancel}
                                className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-xs font-semibold text-white"
                              >
                                Confirm Cancellation
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      <MessagePreview
                        title="Appointment Confirmation Message"
                        channelLabel="Patient Notification Preview"
                        recipientLabel={appointment.contactNumber}
                        statusBadge="CONFIRMATION PREPARED — NOT SENT."
                        message={appointment.confirmationMessage}
                        variant="whatsapp"
                      />

                      <FollowUpCard
                        title="Pre-Visit Reminder Task"
                        badgeText="REMINDER SIMULATED — NO REAL NOTIFICATION SCHEDULED."
                        fields={[
                          { label: "Patient", value: appointment.patientName },
                          { label: "Channel Preview", value: appointment.reminderSummary.channelPreview },
                          { label: "Consultation Duration", value: appointment.duration },
                          { label: "Current Status", value: appointment.status },
                        ]}
                        recommendedActionLabel="Simulated Reminder Schedule"
                        recommendedAction={appointment.reminderSummary.scheduledOffset}
                      />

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

import {
  DEMO_DOCTORS,
  DemoDoctor,
  HealthcareDepartment,
  TimeWindow,
} from "./data/doctors";
import { WorkflowStepItem } from "./types";
import { HealthcareFormInput, validateHealthcareForm } from "./validation";

export interface AvailableSlotOption {
  slotKey: string; // `${doctorId}|${date}|${time}`
  doctorId: string;
  doctorName: string;
  qualification: string;
  department: HealthcareDepartment;
  date: string;
  timeWindow: TimeWindow;
  time: string;
  duration: string;
  isPreferredWindow: boolean;
  isBookedInSession: boolean;
}

export interface DemoAppointmentRecord {
  appointmentId: string;
  slotKey: string;
  patientName: string;
  contactNumber: string;
  department: HealthcareDepartment;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  timeWindow: TimeWindow;
  duration: string;
  status: "CONFIRMED (DEMO)" | "RESCHEDULED (DEMO)" | "CANCELLED";
  confirmationMessage: string;
  reminderSummary: {
    scheduledOffset: string;
    channelPreview: string;
    note: string;
  };
  createdAtLocal: string;
}

export interface HealthcareDiscoveryResult {
  isValid: boolean;
  errors: Record<string, string>;
  steps: WorkflowStepItem[];
  matchedDoctors: DemoDoctor[];
  availableSlots: AvailableSlotOption[];
  fallbackNotice?: string;
}

const WEEKDAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

export function getWeekdayLabel(dateISO: string): string {
  const [y, m, d] = dateISO.split("-").map(Number);
  const localDate = new Date(y, m - 1, d);
  return WEEKDAY_NAMES[localDate.getDay()];
}

export function formatReadableDate(dateISO: string): string {
  const [y, m, d] = dateISO.split("-").map(Number);
  const localDate = new Date(y, m - 1, d);
  return localDate.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function findAvailableSlots(
  department: string,
  preferredDoctor: string,
  date: string,
  preferredTime: TimeWindow,
  bookedSlotKeys: string[]
): {
  matchedDoctors: DemoDoctor[];
  slots: AvailableSlotOption[];
  fallbackNotice?: string;
} {
  const dayLabel = getWeekdayLabel(date);
  let departmentDoctors = DEMO_DOCTORS.filter((doc) => doc.department === department);

  let fallbackNotice: string | undefined;
  if (preferredDoctor.trim()) {
    const exactDoc = departmentDoctors.filter((doc) => doc.name === preferredDoctor);
    if (exactDoc.length > 0) {
      if (!exactDoc[0].availableDays.includes(dayLabel)) {
        fallbackNotice = `${exactDoc[0].name} is not scheduled on ${dayLabel} in the sample roster. Showing other available ${department} schedule options.`;
      } else {
        departmentDoctors = exactDoc;
      }
    }
  }

  const activeDoctors = departmentDoctors.filter((doc) => doc.availableDays.includes(dayLabel));
  const doctorsToUse = activeDoctors.length > 0 ? activeDoctors : departmentDoctors;

  const slots: AvailableSlotOption[] = [];
  const allWindows: TimeWindow[] = ["Morning", "Afternoon", "Evening"];
  const orderedWindows: TimeWindow[] = [
    preferredTime,
    ...allWindows.filter((w) => w !== preferredTime),
  ];

  for (const doc of doctorsToUse) {
    for (const win of orderedWindows) {
      const times = doc.slots[win] || [];
      for (const time of times) {
        const slotKey = `${doc.id}|${date}|${time}`;
        slots.push({
          slotKey,
          doctorId: doc.id,
          doctorName: doc.name,
          qualification: doc.qualification,
          department: doc.department,
          date,
          timeWindow: win,
          time,
          duration: doc.consultationDuration,
          isPreferredWindow: win === preferredTime,
          isBookedInSession: bookedSlotKeys.includes(slotKey),
        });
      }
    }
  }

  return {
    matchedDoctors: doctorsToUse,
    slots,
    fallbackNotice,
  };
}

export function prepareHealthcareConfirmation(
  patientName: string,
  doctorName: string,
  department: string,
  dateISO: string,
  time: string
): string {
  return [
    `Hello ${patientName.trim()},`,
    ``,
    `Your demonstration appointment request has been processed.`,
    ``,
    `Doctor: ${doctorName}`,
    `Department: ${department}`,
    `Date: ${formatReadableDate(dateISO)}`,
    `Time: ${time}`,
    ``,
    `Note: This is a simulated scheduling preview. No real hospital booking has been made.`,
    ``,
    `Thank you.`,
  ].join("\n");
}

export function processHealthcareAppointment(
  formData: HealthcareFormInput,
  bookedSlotKeys: string[]
): HealthcareDiscoveryResult {
  const errors = validateHealthcareForm(formData);
  if (Object.keys(errors).length > 0) {
    return {
      isValid: false,
      errors,
      matchedDoctors: [],
      availableSlots: [],
      steps: [
        {
          id: "hc-1",
          stepNumber: "STEP 01",
          title: "PATIENT ENQUIRY RECEIVED",
          description: "Front-desk administrative request received locally.",
          status: "completed",
        },
        {
          id: "hc-2",
          stepNumber: "STEP 02",
          title: "INFORMATION VALIDATION",
          description: "Verifying department, valid future date, and patient name.",
          status: "failed",
          detail: Object.values(errors)[0],
        },
      ],
    };
  }

  const { matchedDoctors, slots, fallbackNotice } = findAvailableSlots(
    formData.department,
    formData.preferredDoctor,
    formData.preferredDate,
    formData.preferredTime,
    bookedSlotKeys
  );

  const openPreferredCount = slots.filter(
    (s) => s.isPreferredWindow && !s.isBookedInSession
  ).length;
  const openTotalCount = slots.filter((s) => !s.isBookedInSession).length;

  const steps: WorkflowStepItem[] = [
    {
      id: "hc-1",
      stepNumber: "STEP 01",
      title: "PATIENT ENQUIRY RECEIVED",
      description: "Administrative appointment enquiry captured in demo workflow.",
      status: "completed",
      highlights: [
        { label: "Patient", value: formData.patientName.trim() },
        { label: "Date", value: formatReadableDate(formData.preferredDate) },
        { label: "Window", value: formData.preferredTime },
      ],
    },
    {
      id: "hc-2",
      stepNumber: "STEP 02",
      title: "INFORMATION VALIDATION",
      description: "Checked mandatory scheduling fields and verified non-past date.",
      status: "completed",
      detail: "Validation passed cleanly.",
    },
    {
      id: "hc-3",
      stepNumber: "STEP 03",
      title: "DEPARTMENT IDENTIFICATION",
      description: `Routed administrative enquiry to the ${formData.department} scheduling queue.`,
      status: "completed",
      badgeLabel: formData.department,
    },
    {
      id: "hc-4",
      stepNumber: "STEP 04",
      title: "DOCTOR AVAILABILITY CHECK",
      description: `Searched local sample roster across ${matchedDoctors.length} ${formData.department} doctor(s).`,
      status: "completed",
      detail: fallbackNotice || `Matched ${matchedDoctors.map((d) => d.name).join(", ")}.`,
    },
    {
      id: "hc-5",
      stepNumber: "STEP 05",
      title: "AVAILABLE SLOT IDENTIFICATION",
      description: "Identified open slots and filtered out any slots already reserved in this browser session.",
      status: "completed",
      detail: `${openPreferredCount} slot(s) open in ${formData.preferredTime} (${openTotalCount} total open options on this date). Select a slot below to continue.`,
    },
  ];

  return {
    isValid: true,
    errors: {},
    steps,
    matchedDoctors,
    availableSlots: slots,
    fallbackNotice,
  };
}

export function createDemoAppointment(
  formData: HealthcareFormInput,
  selectedSlot: AvailableSlotOption,
  bookedSlotKeys: string[]
): {
  success: boolean;
  error?: string;
  appointment?: DemoAppointmentRecord;
  completionSteps: WorkflowStepItem[];
} {
  if (bookedSlotKeys.includes(selectedSlot.slotKey)) {
    return {
      success: false,
      error: "Duplicate booking blocked: this doctor and slot is already reserved in your current browser session. Please choose another available slot.",
      completionSteps: [
        {
          id: "hc-6",
          stepNumber: "STEP 06",
          title: "SLOT REVALIDATION",
          description: "Double-checking slot availability in session state before confirmation.",
          status: "failed",
          detail: "Duplicate booking detected for the same doctor and time slot.",
        },
      ],
    };
  }

  const appointmentId = `APT-DEMO-${Date.now().toString().slice(-5)}`;
  const confirmationMessage = prepareHealthcareConfirmation(
    formData.patientName,
    selectedSlot.doctorName,
    selectedSlot.department,
    selectedSlot.date,
    selectedSlot.time
  );

  const appointment: DemoAppointmentRecord = {
    appointmentId,
    slotKey: selectedSlot.slotKey,
    patientName: formData.patientName.trim(),
    contactNumber: formData.contactNumber.trim() || "Not supplied (Demo Mode)",
    department: selectedSlot.department,
    doctorId: selectedSlot.doctorId,
    doctorName: selectedSlot.doctorName,
    date: selectedSlot.date,
    time: selectedSlot.time,
    timeWindow: selectedSlot.timeWindow,
    duration: selectedSlot.duration,
    status: "CONFIRMED (DEMO)",
    confirmationMessage,
    reminderSummary: {
      scheduledOffset: "Simulated reminder queued for 24 hours & 2 hours prior to appointment",
      channelPreview: formData.contactNumber.trim()
        ? `Target preview: ${formData.contactNumber.trim()}`
        : "WhatsApp / SMS template prepared locally",
      note: "REMINDER SIMULATED — NO REAL NOTIFICATION SCHEDULED.",
    },
    createdAtLocal: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
  };

  const completionSteps: WorkflowStepItem[] = [
    {
      id: "hc-6",
      stepNumber: "STEP 06",
      title: "SLOT REVALIDATION",
      description: "Re-checked local sample roster and active browser session bookings.",
      status: "completed",
      detail: `Slot ${selectedSlot.time} with ${selectedSlot.doctorName} confirmed free in session.`,
    },
    {
      id: "hc-7",
      stepNumber: "STEP 07",
      title: "APPOINTMENT RECORD CREATION",
      description: "Generated local demonstration appointment ID and slot lock.",
      status: "completed",
      badgeLabel: "DEMO BOOKING — NOT REAL",
      detail: `Appointment ID ${appointmentId} recorded in browser memory.`,
    },
    {
      id: "hc-8",
      stepNumber: "STEP 08",
      title: "CONFIRMATION PREPARATION",
      description: "Drafted administrative appointment confirmation message.",
      status: "completed",
      badgeLabel: "CONFIRMATION PREPARED — NOT SENT",
    },
    {
      id: "hc-9",
      stepNumber: "STEP 09",
      title: "REMINDER PREPARATION",
      description: "Prepared pre-visit reminder trigger for front-desk scheduling.",
      status: "completed",
      badgeLabel: "REMINDER SIMULATED",
    },
  ];

  return {
    success: true,
    appointment,
    completionSteps,
  };
}

export function rescheduleDemoAppointment(
  current: DemoAppointmentRecord,
  newSlot: AvailableSlotOption
): DemoAppointmentRecord {
  const confirmationMessage = prepareHealthcareConfirmation(
    current.patientName,
    newSlot.doctorName,
    newSlot.department,
    newSlot.date,
    newSlot.time
  );

  return {
    ...current,
    slotKey: newSlot.slotKey,
    doctorId: newSlot.doctorId,
    doctorName: newSlot.doctorName,
    date: newSlot.date,
    time: newSlot.time,
    timeWindow: newSlot.timeWindow,
    duration: newSlot.duration,
    status: "RESCHEDULED (DEMO)",
    confirmationMessage,
    reminderSummary: {
      ...current.reminderSummary,
      scheduledOffset: `Updated simulated reminder for ${formatReadableDate(newSlot.date)} at ${newSlot.time}`,
    },
  };
}

export function cancelDemoAppointment(current: DemoAppointmentRecord): DemoAppointmentRecord {
  return {
    ...current,
    status: "CANCELLED",
    confirmationMessage: [
      `Hello ${current.patientName},`,
      ``,
      `Your demonstration appointment (${current.appointmentId}) with ${current.doctorName} on ${formatReadableDate(current.date)} at ${current.time} has been marked as CANCELLED in this demo session.`,
      ``,
      `Thank you.`,
    ].join("\n"),
    reminderSummary: {
      ...current.reminderSummary,
      scheduledOffset: "Simulated reminder cancelled locally.",
    },
  };
}

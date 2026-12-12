export type HealthcareDepartment =
  | "General Medicine"
  | "Dermatology"
  | "Orthopaedics"
  | "Cardiology"
  | "Paediatrics"
  | "Dental"
  | "Gynaecology";

export type TimeWindow = "Morning" | "Afternoon" | "Evening";

export interface DemoDoctor {
  id: string;
  name: string;
  department: HealthcareDepartment;
  qualification: string;
  availableDays: string[]; // "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"
  consultationDuration: string;
  slots: Record<TimeWindow, string[]>;
  isDemoData: true;
}

export const HEALTHCARE_DEPARTMENTS: HealthcareDepartment[] = [
  "General Medicine",
  "Dermatology",
  "Orthopaedics",
  "Cardiology",
  "Paediatrics",
  "Dental",
  "Gynaecology",
];

export const DEMO_DOCTORS: DemoDoctor[] = [
  {
    id: "DOC-DEMO-01",
    name: "Dr. Arvind Kulkarni (Demo Doctor)",
    department: "General Medicine",
    qualification: "MBBS, MD — Sample OPD Schedule",
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    consultationDuration: "20 mins",
    slots: {
      Morning: ["09:00 AM", "09:30 AM", "10:15 AM", "11:00 AM"],
      Afternoon: ["01:30 PM", "02:15 PM", "03:00 PM"],
      Evening: ["05:00 PM", "05:45 PM", "06:30 PM"],
    },
    isDemoData: true,
  },
  {
    id: "DOC-DEMO-02",
    name: "Dr. Sneha Iyer (Demo Doctor)",
    department: "General Medicine",
    qualification: "MBBS, DNB — Sample OPD Schedule",
    availableDays: ["Mon", "Tue", "Thu", "Fri", "Sat"],
    consultationDuration: "20 mins",
    slots: {
      Morning: ["09:45 AM", "10:30 AM", "11:30 AM"],
      Afternoon: ["02:00 PM", "02:45 PM", "03:30 PM"],
      Evening: ["05:30 PM", "06:15 PM"],
    },
    isDemoData: true,
  },
  {
    id: "DOC-DEMO-03",
    name: "Dr. Kavya Menon (Demo Doctor)",
    department: "Dermatology",
    qualification: "MBBS, DDVL — Sample OPD Schedule",
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    consultationDuration: "25 mins",
    slots: {
      Morning: ["10:00 AM", "10:45 AM", "11:30 AM"],
      Afternoon: ["01:45 PM", "02:30 PM", "03:15 PM"],
      Evening: ["05:15 PM", "06:00 PM", "06:45 PM"],
    },
    isDemoData: true,
  },
  {
    id: "DOC-DEMO-04",
    name: "Dr. Rajeshwar Rao (Demo Doctor)",
    department: "Orthopaedics",
    qualification: "MBBS, MS (Ortho) — Sample OPD Schedule",
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    consultationDuration: "30 mins",
    slots: {
      Morning: ["09:30 AM", "10:30 AM", "11:30 AM"],
      Afternoon: ["02:00 PM", "03:00 PM"],
      Evening: ["05:00 PM", "06:00 PM"],
    },
    isDemoData: true,
  },
  {
    id: "DOC-DEMO-05",
    name: "Dr. Siddharth Verma (Demo Doctor)",
    department: "Cardiology",
    qualification: "MBBS, DM (Cardiology) — Sample OPD Schedule",
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    consultationDuration: "30 mins",
    slots: {
      Morning: ["09:00 AM", "10:00 AM", "11:00 AM"],
      Afternoon: ["02:00 PM", "03:00 PM", "03:45 PM"],
      Evening: ["05:30 PM", "06:30 PM"],
    },
    isDemoData: true,
  },
  {
    id: "DOC-DEMO-06",
    name: "Dr. Nandini Sharma (Demo Doctor)",
    department: "Paediatrics",
    qualification: "MBBS, MD (Paediatrics) — Sample OPD Schedule",
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    consultationDuration: "20 mins",
    slots: {
      Morning: ["09:15 AM", "10:00 AM", "10:45 AM", "11:30 AM"],
      Afternoon: ["01:30 PM", "02:30 PM"],
      Evening: ["04:45 PM", "05:30 PM", "06:15 PM"],
    },
    isDemoData: true,
  },
  {
    id: "DOC-DEMO-07",
    name: "Dr. Pranav Joshi (Demo Doctor)",
    department: "Dental",
    qualification: "BDS, MDS — Sample Clinic Schedule",
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    consultationDuration: "30 mins",
    slots: {
      Morning: ["10:00 AM", "10:45 AM", "11:30 AM"],
      Afternoon: ["02:00 PM", "02:45 PM", "03:30 PM"],
      Evening: ["05:00 PM", "05:45 PM", "06:30 PM"],
    },
    isDemoData: true,
  },
  {
    id: "DOC-DEMO-08",
    name: "Dr. Deepika Sengupta (Demo Doctor)",
    department: "Gynaecology",
    qualification: "MBBS, MS (OBG) — Sample OPD Schedule",
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    consultationDuration: "25 mins",
    slots: {
      Morning: ["09:30 AM", "10:15 AM", "11:00 AM"],
      Afternoon: ["01:45 PM", "02:30 PM"],
      Evening: ["05:15 PM", "06:00 PM"],
    },
    isDemoData: true,
  },
];

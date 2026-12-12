export interface DemoCourse {
  id: string;
  courseName: string;
  institutionLabel: string;
  destination: "India" | "United Kingdom" | "United States" | "Canada" | "Australia" | "Germany";
  educationLevel: "Undergraduate / Diploma" | "Postgraduate" | "Executive / Working Professional";
  acceptedCurrentLevels: string[];
  subjectArea:
    | "Business Management"
    | "Computer Science"
    | "Engineering"
    | "Healthcare"
    | "Data Science"
    | "Other";
  indicativeFeeLakhs: number;
  indicativeFeeDisplay: string;
  duration: string;
  eligibilityNote: string;
  intakeInfo: string;
  isDemoData: true;
}

export interface DemoCounsellor {
  id: string;
  name: string;
  expertiseAreas: string[];
  destinationExpertise: string[];
  availabilityStatus: "Available Today" | "Available — Next Slot Today";
}

export const DEMO_COURSE_CATALOGUE: DemoCourse[] = [
  {
    id: "CRS-DEMO-01",
    courseName: "Illustrative BBA in Digital Business & Operations",
    institutionLabel: "Illustrative Partner Institute — Bengaluru",
    destination: "India",
    educationLevel: "Undergraduate / Diploma",
    acceptedCurrentLevels: ["12th Grade", "Diploma"],
    subjectArea: "Business Management",
    indicativeFeeLakhs: 4.5,
    indicativeFeeDisplay: "₹4.5 Lakhs / year (Illustrative)",
    duration: "3 Years",
    eligibilityNote: "Illustrative requirement: 10+2 completion with foundational communication assessment.",
    intakeInfo: "July & January Intakes",
    isDemoData: true,
  },
  {
    id: "CRS-DEMO-02",
    courseName: "Illustrative PGDM in Applied Business Analytics",
    institutionLabel: "Illustrative Management School — India",
    destination: "India",
    educationLevel: "Postgraduate",
    acceptedCurrentLevels: ["Bachelor's Degree", "Working Professional"],
    subjectArea: "Business Management",
    indicativeFeeLakhs: 8.5,
    indicativeFeeDisplay: "₹8.5 Lakhs total (Illustrative)",
    duration: "2 Years",
    eligibilityNote: "Illustrative requirement: Bachelor's degree in any discipline with aptitude review.",
    intakeInfo: "June & October Intakes",
    isDemoData: true,
  },
  {
    id: "CRS-DEMO-03",
    courseName: "Illustrative B.Tech in Computer Science & Cloud Systems",
    institutionLabel: "Illustrative Tech Institute — India",
    destination: "India",
    educationLevel: "Undergraduate / Diploma",
    acceptedCurrentLevels: ["12th Grade", "Diploma"],
    subjectArea: "Computer Science",
    indicativeFeeLakhs: 4.8,
    indicativeFeeDisplay: "₹4.8 Lakhs / year (Illustrative)",
    duration: "4 Years",
    eligibilityNote: "Illustrative requirement: 10+2 with Mathematics & Physics foundation.",
    intakeInfo: "August Intake",
    isDemoData: true,
  },
  {
    id: "CRS-DEMO-04",
    courseName: "Illustrative MSc in Applied Data Science",
    institutionLabel: "Illustrative UK University Programme",
    destination: "United Kingdom",
    educationLevel: "Postgraduate",
    acceptedCurrentLevels: ["Bachelor's Degree", "Working Professional"],
    subjectArea: "Data Science",
    indicativeFeeLakhs: 18,
    indicativeFeeDisplay: "₹18 Lakhs indicative tuition (Demo Data)",
    duration: "1 Year",
    eligibilityNote: "Illustrative requirement: Undergraduate degree with quantitative coursework.",
    intakeInfo: "September & January Intakes",
    isDemoData: true,
  },
  {
    id: "CRS-DEMO-05",
    courseName: "Illustrative MSc in Software Engineering & Distributed Systems",
    institutionLabel: "Illustrative German Technical Campus",
    destination: "Germany",
    educationLevel: "Postgraduate",
    acceptedCurrentLevels: ["Bachelor's Degree", "Working Professional"],
    subjectArea: "Computer Science",
    indicativeFeeLakhs: 9.5,
    indicativeFeeDisplay: "₹9.5 Lakhs indicative annual budget (Demo Data)",
    duration: "2 Years",
    eligibilityNote: "Illustrative requirement: Relevant computing degree and academic transcripts.",
    intakeInfo: "October & April Intakes",
    isDemoData: true,
  },
  {
    id: "CRS-DEMO-06",
    courseName: "Illustrative MS in Mechanical & Smart Manufacturing",
    institutionLabel: "Illustrative US Engineering Track",
    destination: "United States",
    educationLevel: "Postgraduate",
    acceptedCurrentLevels: ["Bachelor's Degree", "Working Professional"],
    subjectArea: "Engineering",
    indicativeFeeLakhs: 28,
    indicativeFeeDisplay: "₹28 Lakhs indicative annual tuition (Demo Data)",
    duration: "2 Years",
    eligibilityNote: "Illustrative requirement: Engineering undergraduate degree and academic review.",
    intakeInfo: "Fall (August) & Spring (January)",
    isDemoData: true,
  },
  {
    id: "CRS-DEMO-07",
    courseName: "Illustrative Master of Public Health & Healthcare Admin",
    institutionLabel: "Illustrative Canadian Health Faculty",
    destination: "Canada",
    educationLevel: "Postgraduate",
    acceptedCurrentLevels: ["Bachelor's Degree", "Master's Degree", "Working Professional"],
    subjectArea: "Healthcare",
    indicativeFeeLakhs: 19,
    indicativeFeeDisplay: "₹19 Lakhs indicative tuition (Demo Data)",
    duration: "2 Years",
    eligibilityNote: "Illustrative requirement: Life sciences or healthcare degree background.",
    intakeInfo: "September & May Intakes",
    isDemoData: true,
  },
  {
    id: "CRS-DEMO-08",
    courseName: "Illustrative Bachelor of Engineering (Civil & Infrastructure)",
    institutionLabel: "Illustrative Australian Institute",
    destination: "Australia",
    educationLevel: "Undergraduate / Diploma",
    acceptedCurrentLevels: ["12th Grade", "Diploma"],
    subjectArea: "Engineering",
    indicativeFeeLakhs: 22,
    indicativeFeeDisplay: "₹22 Lakhs indicative annual tuition (Demo Data)",
    duration: "4 Years",
    eligibilityNote: "Illustrative requirement: Senior secondary completion with STEM prerequisites.",
    intakeInfo: "February & July Intakes",
    isDemoData: true,
  },
  {
    id: "CRS-DEMO-09",
    courseName: "Illustrative Executive Certificate in Applied AI & Data Systems",
    institutionLabel: "Illustrative Continuing Education Academy — India",
    destination: "India",
    educationLevel: "Executive / Working Professional",
    acceptedCurrentLevels: ["Working Professional", "Bachelor's Degree", "Master's Degree"],
    subjectArea: "Data Science",
    indicativeFeeLakhs: 3.8,
    indicativeFeeDisplay: "₹3.8 Lakhs total (Illustrative)",
    duration: "9 Months",
    eligibilityNote: "Illustrative requirement: Working experience or technical degree.",
    intakeInfo: "Rolling Quarterly Cohorts",
    isDemoData: true,
  },
  {
    id: "CRS-DEMO-10",
    courseName: "Illustrative Global MBA — Strategy & Growth",
    institutionLabel: "Illustrative UK Business Faculty",
    destination: "United Kingdom",
    educationLevel: "Executive / Working Professional",
    acceptedCurrentLevels: ["Working Professional", "Bachelor's Degree", "Master's Degree"],
    subjectArea: "Business Management",
    indicativeFeeLakhs: 26,
    indicativeFeeDisplay: "₹26 Lakhs indicative tuition (Demo Data)",
    duration: "1 Year",
    eligibilityNote: "Illustrative requirement: Undergraduate degree plus work portfolio.",
    intakeInfo: "September & January Intakes",
    isDemoData: true,
  },
  {
    id: "CRS-DEMO-11",
    courseName: "Illustrative Diploma in Clinical Care & Hospital Coordination",
    institutionLabel: "Illustrative Allied Health Institute — India",
    destination: "India",
    educationLevel: "Undergraduate / Diploma",
    acceptedCurrentLevels: ["12th Grade", "Diploma"],
    subjectArea: "Healthcare",
    indicativeFeeLakhs: 3.2,
    indicativeFeeDisplay: "₹3.2 Lakhs total (Illustrative)",
    duration: "1.5 Years",
    eligibilityNote: "Illustrative requirement: 10+2 completion with biology interest.",
    intakeInfo: "Next Quarter Intake",
    isDemoData: true,
  },
  {
    id: "CRS-DEMO-12",
    courseName: "Illustrative Interdisciplinary Studies & Communication",
    institutionLabel: "Illustrative Liberal Arts Track — Canada",
    destination: "Canada",
    educationLevel: "Undergraduate / Diploma",
    acceptedCurrentLevels: ["12th Grade", "Diploma", "Bachelor's Degree"],
    subjectArea: "Other",
    indicativeFeeLakhs: 15,
    indicativeFeeDisplay: "₹15 Lakhs indicative annual tuition (Demo Data)",
    duration: "2–3 Years",
    eligibilityNote: "Illustrative requirement: Academic transcripts and statement of interest.",
    intakeInfo: "September & January Intakes",
    isDemoData: true,
  },
];

export const DEMO_COUNSELLORS: DemoCounsellor[] = [
  {
    id: "CNS-DEMO-01",
    name: "Priya Krishnan (Demo Counsellor)",
    expertiseAreas: ["Computer Science", "Data Science", "Engineering"],
    destinationExpertise: ["United Kingdom", "Germany", "United States"],
    availabilityStatus: "Available Today",
  },
  {
    id: "CNS-DEMO-02",
    name: "Arjun Malhotra (Demo Counsellor)",
    expertiseAreas: ["Business Management", "Data Science", "Other"],
    destinationExpertise: ["India", "Open to suggestions"],
    availabilityStatus: "Available Today",
  },
  {
    id: "CNS-DEMO-03",
    name: "Sana Mirza (Demo Counsellor)",
    expertiseAreas: ["Healthcare", "Business Management", "Other"],
    destinationExpertise: ["Canada", "Australia", "United Kingdom"],
    availabilityStatus: "Available — Next Slot Today",
  },
  {
    id: "CNS-DEMO-04",
    name: "Karthik Subramanian (Demo Counsellor)",
    expertiseAreas: ["Engineering", "Computer Science", "Healthcare"],
    destinationExpertise: ["India", "Germany", "Australia"],
    availabilityStatus: "Available Today",
  },
];

export interface ValidationErrors {
  [field: string]: string;
}

export function getTodayLocalISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function validateRequiredName(name: string, label: string): string | null {
  const cleaned = name.trim();
  if (!cleaned) {
    return `${label} is required to run the demonstration.`;
  }
  if (cleaned.length < 2) {
    return `${label} must be at least 2 characters.`;
  }
  if (!/^[a-zA-Z\s.'-]+$/.test(cleaned)) {
    return `Please enter a valid ${label.toLowerCase()} using letters and standard punctuation.`;
  }
  return null;
}

export function validatePhoneOptional(phone: string): string | null {
  const trimmed = phone.trim();
  if (!trimmed) return null;
  const normalized = trimmed.replace(/[\s()-]/g, "");
  if (!/^\+?\d{10,15}$/.test(normalized)) {
    return "Please enter a valid 10 to 15 digit mobile number, or leave it blank for demo testing.";
  }
  return null;
}

export function validateEmailOptional(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return "Please enter a valid email address, or leave it blank.";
  }
  return null;
}

export interface RealEstateFormInput {
  customerName: string;
  mobileNumber: string;
  email: string;
  budget: string;
  preferredLocation: string;
  propertyType: string;
  buyingTimeline: string;
}

export function validateRealEstateForm(input: RealEstateFormInput): ValidationErrors {
  const errors: ValidationErrors = {};
  const nameErr = validateRequiredName(input.customerName, "Customer name");
  if (nameErr) errors.customerName = nameErr;

  const phoneErr = validatePhoneOptional(input.mobileNumber);
  if (phoneErr) errors.mobileNumber = phoneErr;

  const emailErr = validateEmailOptional(input.email);
  if (emailErr) errors.email = emailErr;

  if (!input.budget) errors.budget = "Please select a budget range.";
  if (!input.preferredLocation) errors.preferredLocation = "Please select a preferred location.";
  if (!input.propertyType) errors.propertyType = "Please select a property type.";
  if (!input.buyingTimeline) errors.buyingTimeline = "Please select a buying timeline.";

  return errors;
}

export interface HealthcareFormInput {
  patientName: string;
  contactNumber: string;
  department: string;
  preferredDoctor: string;
  preferredDate: string;
  preferredTime: "Morning" | "Afternoon" | "Evening";
}

export function validateHealthcareForm(input: HealthcareFormInput): ValidationErrors {
  const errors: ValidationErrors = {};
  const nameErr = validateRequiredName(input.patientName, "Patient name");
  if (nameErr) errors.patientName = nameErr;

  const phoneErr = validatePhoneOptional(input.contactNumber);
  if (phoneErr) errors.contactNumber = phoneErr;

  if (!input.department) errors.department = "Please select a medical department.";

  if (!input.preferredDate) {
    errors.preferredDate = "Please choose a preferred appointment date.";
  } else {
    const today = getTodayLocalISO();
    if (input.preferredDate < today) {
      errors.preferredDate = "Past dates cannot be selected. Please choose today or an upcoming date.";
    }
  }

  if (!input.preferredTime) errors.preferredTime = "Please choose a preferred time window.";

  return errors;
}

export interface EducationFormInput {
  studentName: string;
  contactNumber: string;
  educationLevel: string;
  interestedCourse: string;
  preferredDestination: string;
  budget: string;
  preferredIntake: string;
}

export function validateEducationForm(input: EducationFormInput): ValidationErrors {
  const errors: ValidationErrors = {};
  const nameErr = validateRequiredName(input.studentName, "Student name");
  if (nameErr) errors.studentName = nameErr;

  const phoneErr = validatePhoneOptional(input.contactNumber);
  if (phoneErr) errors.contactNumber = phoneErr;

  if (!input.educationLevel) errors.educationLevel = "Please select your current education level.";
  if (!input.interestedCourse) errors.interestedCourse = "Please select an interested course area.";
  if (!input.preferredDestination) errors.preferredDestination = "Please select a study destination.";
  if (!input.budget) errors.budget = "Please select an indicative budget range.";
  if (!input.preferredIntake) errors.preferredIntake = "Please select a preferred intake.";

  return errors;
}

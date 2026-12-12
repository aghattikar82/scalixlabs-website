import type { Metadata } from "next";
import HealthcareDemo from "@/components/automation/HealthcareDemo";

export const metadata: Metadata = {
  title: {
    absolute: "AI Healthcare Appointment Assistant Demo | Scalix Labs",
  },
  description:
    "Interactive front-desk scheduling demonstration for clinics and hospitals covering department routing, slot discovery, duplicate prevention, rescheduling, and cancellation.",
  alternates: {
    canonical: "https://www.scalixlabs.in/ai-automation/healthcare-ai",
  },
};

export default function HealthcareAIDemoPage() {
  return <HealthcareDemo />;
}

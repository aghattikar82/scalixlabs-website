import type { Metadata } from "next";
import EducationDemo from "@/components/automation/EducationDemo";

export const metadata: Metadata = {
  title: {
    absolute: "AI Education Admissions Assistant Demo | Scalix Labs",
  },
  description:
    "Interactive student enquiry automation demonstration covering requirement extraction, illustrative course matching, enquiry scoring, counsellor assignment, and follow-up workflows.",
  alternates: {
    canonical: "https://www.scalixlabs.in/ai-automation/education-ai",
  },
};

export default function EducationAIDemoPage() {
  return <EducationDemo />;
}

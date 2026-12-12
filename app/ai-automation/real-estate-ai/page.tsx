import type { Metadata } from "next";
import RealEstateDemo from "@/components/automation/RealEstateDemo";

export const metadata: Metadata = {
  title: {
    absolute: "AI Real Estate Lead Conversion Demo | Scalix Labs",
  },
  description:
    "Interactive AI workflow demonstration for real estate lead qualification, budget-aware property matching, lead scoring, sales agent assignment, and follow-up preparation.",
  alternates: {
    canonical: "https://www.scalixlabs.in/ai-automation/real-estate-ai",
  },
};

export default function RealEstateAIDemoPage() {
  return <RealEstateDemo />;
}

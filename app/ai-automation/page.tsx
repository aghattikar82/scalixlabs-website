import type { Metadata } from "next";
import AutomationLanding from "@/components/automation/AutomationLanding";

export const metadata: Metadata = {
  title: {
    absolute: "AI Automation Solutions | Scalix Labs",
  },
  description:
    "Discover how Scalix Labs helps businesses automate enquiries, appointments, lead management, and daily operations through intelligent automation solutions.",
  alternates: {
    canonical: "https://www.scalixlabs.in/ai-automation",
  },
  openGraph: {
    title: "AI Automation Solutions | Scalix Labs",
    description:
      "Explore interactive AI workflow demonstrations for Real Estate, Healthcare, and Education by Scalix Labs.",
    url: "https://www.scalixlabs.in/ai-automation",
    type: "website",
  },
};

export default function AIAutomationPage() {
  return <AutomationLanding />;
}

import type { Metadata } from "next";
import SLNHomesClientPage from "./SLNHomesClientPage";

export const metadata: Metadata = {
    title: "SLN Homes Case Study | Co-Living & Accommodation Web Platform",
    description:
        "Discover how Scalix Labs designed and engineered a high-converting web platform for SLN Homes in HSR Layout, Bengaluru, increasing room bookings and direct inquiries by 240%.",
    alternates: {
        canonical: "https://www.scalixlabs.in/work/sln-homes",
    },
    openGraph: {
        title: "SLN Homes Case Study | Scalix Labs",
        description:
            "How Scalix Labs built a mobile-first co-living & 1 BHK rental platform in Bengaluru delivering +240% inbound inquiries.",
        url: "https://www.scalixlabs.in/work/sln-homes",
        type: "article",
    },
};

export default function SLNHomesCaseStudyPage() {
    return <SLNHomesClientPage />;
}

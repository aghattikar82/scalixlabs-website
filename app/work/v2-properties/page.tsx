import type { Metadata } from "next";
import V2PropertiesClientPage from "./V2PropertiesClientPage";

export const metadata: Metadata = {
    title: "V2 Properties Case Study | Luxury Real Estate Platform",
    description:
        "Explore how Scalix Labs engineered an upscale digital real estate platform for V2 Properties, showcasing premium luxury apartments, villas, and commercial spaces with qualified buyer advisory funnels.",
    alternates: {
        canonical: "https://www.scalixlabs.in/work/v2-properties",
    },
    openGraph: {
        title: "V2 Properties Case Study | Scalix Labs",
        description:
            "How Scalix Labs architected a luxury real estate discovery and buyer advisory platform for V2 Properties.",
        url: "https://www.scalixlabs.in/work/v2-properties",
        type: "article",
    },
};

export default function V2PropertiesCaseStudyPage() {
    return <V2PropertiesClientPage />;
}

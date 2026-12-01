import type { Metadata } from "next";
import YuktaverseClientPage from "./YuktaverseClientPage";

export const metadata: Metadata = {
    title: "YUKTA VERSE Case Study | Website Design & Development",
    description:
        "Explore how Scalix Labs designed and developed the YUKTA VERSE digital learning platform from the ground up with Next.js, creating a modern, responsive and conversion-ready website that drove a 150% growth surge.",
    alternates: {
        canonical: "https://www.scalixlabs.in/work/yuktaverse",
    },
    openGraph: {
        title: "YUKTA VERSE Case Study | Scalix Labs",
        description:
            "How Scalix Labs built the YUKTA VERSE AI & Tech learning platform from scratch, driving a 150% increase in learner inquiries.",
        url: "https://www.scalixlabs.in/work/yuktaverse",
        type: "article",
    },
};

export default function YuktaverseCaseStudyPage() {
    return <YuktaverseClientPage />;
}

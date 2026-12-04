import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { ensureSeededData } from "@/lib/seed";
import { DEFAULT_JOBS } from "@/lib/defaults";
import CareersClientPage, { JobItem } from "@/components/careers/CareersClientPage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Careers at Scalix Labs | Join Our Engineering & Growth Team",
    description:
        "Explore open roles in Next.js web engineering, AI workflow automation, performance marketing, and UI/UX design at Scalix Labs.",
    alternates: {
        canonical: "https://www.scalixlabs.in/careers"
    },
    openGraph: {
        title: "Careers | Scalix Labs",
        description:
            "Join Scalix Labs to build high-converting websites, AI automation systems, and growth infrastructure across Real Estate, Healthcare, and Education.",
        url: "https://www.scalixlabs.in/careers",
        type: "website"
    }
};

export default async function CareersPage() {
    let jobs: JobItem[] = [];

    try {
        await ensureSeededData();
        const dbJobs = await prisma.jobOpening.findMany({
            where: { isActive: true },
            orderBy: { createdAt: "desc" }
        });
        jobs = dbJobs.map((j) => ({
            id: j.id,
            title: j.title,
            slug: j.slug,
            department: j.department,
            location: j.location,
            type: j.type,
            experience: j.experience,
            summary: j.summary,
            responsibilities: j.responsibilities,
            requirements: j.requirements
        }));
    } catch {
        jobs = DEFAULT_JOBS.map((j, idx) => ({
            ...j,
            id: `default-job-${idx}`
        }));
    }

    return <CareersClientPage jobs={jobs} />;
}

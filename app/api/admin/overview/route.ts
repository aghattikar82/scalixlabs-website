import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { ensureSeededData } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET() {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        await ensureSeededData();

        const [leads, jobs, applications, blogs] = await Promise.all([
            prisma.lead.findMany({ orderBy: { createdAt: "desc" } }),
            prisma.jobOpening.findMany({ orderBy: { createdAt: "desc" } }),
            prisma.jobApplication.findMany({ orderBy: { createdAt: "desc" } }),
            prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } })
        ]);

        const notificationConfig = {
            emailConfigured: Boolean(process.env.EMAIL_USER && process.env.EMAIL_APP_PASSWORD),
            notifyEmail: process.env.NOTIFY_EMAIL || "contact.scalixlabs@gmail.com",
            webhookConfigured: Boolean(process.env.NOTIFY_WEBHOOK_URL)
        };

        return NextResponse.json(
            { leads, jobs, applications, blogs, notificationConfig },
            { status: 200 }
        );
    } catch (err) {
        console.error("Failed to fetch admin overview:", err);
        return NextResponse.json({ error: "Database unavailable" }, { status: 500 });
    }
}

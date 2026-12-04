import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendAdminNotification } from "@/lib/notifications";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const name = String(body.name || "").trim();
        const email = String(body.email || "").trim();
        const phone = String(body.phone || "").trim();
        const jobTitle = String(body.jobTitle || "General Application").trim();
        const experience = body.experience ? String(body.experience).trim() : null;
        const portfolioUrl = body.portfolioUrl ? String(body.portfolioUrl).trim() : null;
        const linkedinUrl = body.linkedinUrl ? String(body.linkedinUrl).trim() : null;
        const coverNote = body.coverNote ? String(body.coverNote).trim() : null;

        if (!name || !email || !phone) {
            return NextResponse.json(
                { success: false, error: "Name, email, and phone are required." },
                { status: 400 }
            );
        }

        let applicationId = "fallback-application-id";
        let crmLeadId: string | null = null;

        try {
            // 1. Save in Careers Applicant Tracking (JobApplication)
            const application = await prisma.jobApplication.create({
                data: {
                    jobId: body.jobId || null,
                    jobTitle,
                    name,
                    email,
                    phone,
                    experience,
                    portfolioUrl,
                    linkedinUrl,
                    coverNote,
                    status: "New"
                }
            });
            applicationId = application.id;

            // 2. Also save into CRM Lead table so all website submissions appear in CRM
            const crmLead = await prisma.lead.create({
                data: {
                    source: `Careers - ${jobTitle}`,
                    name,
                    email,
                    phone,
                    website: portfolioUrl || linkedinUrl || null,
                    industry: "Careers / Hiring",
                    goal: `Applied for: ${jobTitle}${experience ? ` (${experience})` : ""}`,
                    description: coverNote,
                    status: "New",
                    priority: "Medium",
                    notes: linkedinUrl && portfolioUrl ? `LinkedIn: ${linkedinUrl}` : null
                }
            });
            crmLeadId = crmLead.id;
        } catch (dbErr) {
            console.warn("Could not save job application / CRM entry to DB:", dbErr);
        }

        // 3. Notify Admin (Email + optional Webhook)
        await sendAdminNotification({
            event: "new_application",
            subject: `New Career Application (${jobTitle}): ${name}`,
            source: "Careers Page (/careers)",
            name,
            email,
            phone,
            fields: body
        });

        return NextResponse.json({ success: true, applicationId, crmLeadId }, { status: 200 });
    } catch (err) {
        console.error("Career application error:", err);
        return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
    }
}

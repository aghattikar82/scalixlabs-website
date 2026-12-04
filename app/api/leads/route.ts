import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendAdminNotification } from "@/lib/notifications";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        let leadId = "fallback-id";
        let leadName = String(body.Name || body.name || "Unknown Lead").trim();
        const leadEmail = String(body.Email || body.email || "").trim();
        const leadPhone = body.Phone || body.phone ? String(body.Phone || body.phone).trim() : null;
        const leadCompany =
            body.Company || body.company || body.Organization || body.Institution
                ? String(body.Company || body.company || body.Organization || body.Institution).trim()
                : null;
        const leadSource = String(body.Source || "Website Form").trim();
        const city = body.City ? String(body.City).trim() : null;

        const baseGoal = body.goal ? String(body.goal).trim() : "";
        const computedGoal =
            baseGoal ||
            [body.ProjectType, body.HealthcareSpecialty, body.InstitutionType, city ? `City: ${city}` : ""]
                .filter(Boolean)
                .join(" | ") ||
            null;

        const rawDesc = body.description || body.Requirements || "";
        const computedDesc =
            [rawDesc ? String(rawDesc).trim() : "", city && !computedGoal?.includes(city) ? `City: ${city}` : ""]
                .filter(Boolean)
                .join("\n") || null;

        // 1. Save Lead directly to CRM Database via Prisma
        try {
            const lead = await prisma.lead.create({
                data: {
                    source: leadSource,
                    name: leadName,
                    email: leadEmail,
                    phone: leadPhone,
                    company: leadCompany,
                    website: body.Website || body.website || body.CurrentWebsite || null,
                    industry: body.Industry || body.industry || null,
                    revenue: body.revenue || null,
                    runningAds: body.runningAds || null,
                    adBudget: body.Budget || body.adBudget || null,
                    goal: computedGoal,
                    timeline: body.timeline || null,
                    description: computedDesc,
                    marketingSpend: body.marketingSpend || null,
                    expectedRevenueGoal: body.expectedRevenueGoal || null,
                    teamSize: body.teamSize || null,
                    status: "New",
                    priority: "Medium"
                }
            });
            leadId = lead.id;
            leadName = lead.name;
        } catch (dbError) {
            console.warn("Could not save lead to database:", dbError);
        }

        // 2. Notify Admin (Email + optional Webhook)
        await sendAdminNotification({
            event: "new_lead",
            subject: `New CRM Lead (${leadSource}): ${leadName}`,
            source: leadSource,
            name: leadName,
            email: leadEmail,
            phone: leadPhone,
            fields: body
        });

        return NextResponse.json({ success: true, leadId }, { status: 200 });
    } catch (error) {
        console.error("Lead capture failed:", error);
        return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
    }
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function POST(req: Request) {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const lead = await prisma.lead.create({
            data: {
                source: body.source || "Manual CRM Entry",
                name: String(body.name || "").trim(),
                email: String(body.email || "").trim(),
                phone: body.phone ? String(body.phone).trim() : null,
                company: body.company ? String(body.company).trim() : null,
                website: body.website ? String(body.website).trim() : null,
                industry: body.industry ? String(body.industry).trim() : null,
                goal: body.goal ? String(body.goal).trim() : null,
                description: body.description ? String(body.description).trim() : null,
                status: body.status || "New",
                priority: body.priority || "Medium",
                notes: body.notes ? String(body.notes).trim() : null,
                followUpDate: body.followUpDate ? String(body.followUpDate).trim() : null
            }
        });
        return NextResponse.json({ lead }, { status: 201 });
    } catch (err) {
        console.error("Admin create lead error:", err);
        return NextResponse.json({ error: "Failed to create lead" }, { status: 500 });
    }
}

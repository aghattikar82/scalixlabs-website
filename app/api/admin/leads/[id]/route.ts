import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const lead = await prisma.lead.update({
            where: { id: params.id },
            data: {
                ...(body.status !== undefined && { status: String(body.status) }),
                ...(body.priority !== undefined && { priority: String(body.priority) }),
                ...(body.notes !== undefined && { notes: body.notes === null ? null : String(body.notes) }),
                ...(body.followUpDate !== undefined && {
                    followUpDate: body.followUpDate === null ? null : String(body.followUpDate)
                }),
                ...(body.industry !== undefined && { industry: body.industry ? String(body.industry) : null }),
                ...(body.company !== undefined && { company: body.company ? String(body.company) : null })
            }
        });
        return NextResponse.json({ lead }, { status: 200 });
    } catch (err) {
        console.error("Admin update lead error:", err);
        return NextResponse.json({ error: "Failed to update lead" }, { status: 500 });
    }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        await prisma.lead.delete({ where: { id: params.id } });
        return NextResponse.json({ success: true }, { status: 200 });
    } catch (err) {
        console.error("Admin delete lead error:", err);
        return NextResponse.json({ error: "Failed to delete lead" }, { status: 500 });
    }
}

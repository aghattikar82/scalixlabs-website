import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const job = await prisma.jobOpening.update({
            where: { id: params.id },
            data: {
                ...(body.title !== undefined && { title: String(body.title) }),
                ...(body.department !== undefined && { department: String(body.department) }),
                ...(body.location !== undefined && { location: String(body.location) }),
                ...(body.type !== undefined && { type: String(body.type) }),
                ...(body.experience !== undefined && { experience: String(body.experience) }),
                ...(body.summary !== undefined && { summary: String(body.summary) }),
                ...(body.responsibilities !== undefined && { responsibilities: String(body.responsibilities) }),
                ...(body.requirements !== undefined && { requirements: String(body.requirements) }),
                ...(body.isActive !== undefined && { isActive: Boolean(body.isActive) })
            }
        });
        return NextResponse.json({ job }, { status: 200 });
    } catch (err) {
        console.error("Admin update job error:", err);
        return NextResponse.json({ error: "Failed to update job opening" }, { status: 500 });
    }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        await prisma.jobOpening.delete({ where: { id: params.id } });
        return NextResponse.json({ success: true }, { status: 200 });
    } catch (err) {
        console.error("Admin delete job error:", err);
        return NextResponse.json({ error: "Failed to delete job opening" }, { status: 500 });
    }
}

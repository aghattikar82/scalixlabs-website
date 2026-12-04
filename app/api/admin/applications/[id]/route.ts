import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const application = await prisma.jobApplication.update({
            where: { id: params.id },
            data: {
                ...(body.status !== undefined && { status: String(body.status) }),
                ...(body.notes !== undefined && { notes: body.notes === null ? null : String(body.notes) })
            }
        });
        return NextResponse.json({ application }, { status: 200 });
    } catch (err) {
        console.error("Admin update application error:", err);
        return NextResponse.json({ error: "Failed to update application" }, { status: 500 });
    }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        await prisma.jobApplication.delete({ where: { id: params.id } });
        return NextResponse.json({ success: true }, { status: 200 });
    } catch (err) {
        console.error("Admin delete application error:", err);
        return NextResponse.json({ error: "Failed to delete application" }, { status: 500 });
    }
}

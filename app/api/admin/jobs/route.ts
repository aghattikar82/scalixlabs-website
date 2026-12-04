import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/adminAuth";

function toSlug(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export async function POST(req: Request) {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const title = String(body.title || "").trim();
        const baseSlug = toSlug(body.slug ? String(body.slug) : title) || `role-${Date.now()}`;
        const existing = await prisma.jobOpening.findUnique({ where: { slug: baseSlug } });
        const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

        const job = await prisma.jobOpening.create({
            data: {
                title,
                slug,
                department: String(body.department || "Engineering"),
                location: String(body.location || "Bengaluru / Hybrid"),
                type: String(body.type || "Full-Time"),
                experience: String(body.experience || "1–3 Years"),
                summary: String(body.summary || ""),
                responsibilities: String(body.responsibilities || ""),
                requirements: String(body.requirements || ""),
                isActive: body.isActive !== false
            }
        });
        return NextResponse.json({ job }, { status: 201 });
    } catch (err) {
        console.error("Admin create job error:", err);
        return NextResponse.json({ error: "Failed to create job opening" }, { status: 500 });
    }
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const post = await prisma.blogPost.update({
            where: { id: params.id },
            data: {
                ...(body.title !== undefined && { title: String(body.title) }),
                ...(body.category !== undefined && { category: String(body.category) }),
                ...(body.excerpt !== undefined && { excerpt: String(body.excerpt) }),
                ...(body.content !== undefined && { content: String(body.content) }),
                ...(body.author !== undefined && { author: String(body.author) }),
                ...(body.readTime !== undefined && { readTime: String(body.readTime) }),
                ...(body.coverImage !== undefined && {
                    coverImage: body.coverImage ? String(body.coverImage) : null
                }),
                ...(body.isPublished !== undefined && { isPublished: Boolean(body.isPublished) }),
                ...(body.seoTitle !== undefined && {
                    seoTitle: body.seoTitle ? String(body.seoTitle) : null
                }),
                ...(body.seoDescription !== undefined && {
                    seoDescription: body.seoDescription ? String(body.seoDescription) : null
                })
            }
        });
        return NextResponse.json({ post }, { status: 200 });
    } catch (err) {
        console.error("Admin update blog error:", err);
        return NextResponse.json({ error: "Failed to update blog post" }, { status: 500 });
    }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        await prisma.blogPost.delete({ where: { id: params.id } });
        return NextResponse.json({ success: true }, { status: 200 });
    } catch (err) {
        console.error("Admin delete blog error:", err);
        return NextResponse.json({ error: "Failed to delete blog post" }, { status: 500 });
    }
}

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
        const baseSlug = toSlug(body.slug ? String(body.slug) : title) || `post-${Date.now()}`;
        const existing = await prisma.blogPost.findUnique({ where: { slug: baseSlug } });
        const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

        const post = await prisma.blogPost.create({
            data: {
                title,
                slug,
                category: String(body.category || "Growth & Tech"),
                excerpt: String(body.excerpt || ""),
                content: String(body.content || ""),
                author: String(body.author || "Scalix Labs Team"),
                readTime: String(body.readTime || "5 min read"),
                coverImage: body.coverImage ? String(body.coverImage).trim() : null,
                isPublished: body.isPublished !== false,
                seoTitle: body.seoTitle ? String(body.seoTitle).trim() : null,
                seoDescription: body.seoDescription ? String(body.seoDescription).trim() : null
            }
        });
        return NextResponse.json({ post }, { status: 201 });
    } catch (err) {
        console.error("Admin create blog error:", err);
        return NextResponse.json({ error: "Failed to create blog post" }, { status: 500 });
    }
}

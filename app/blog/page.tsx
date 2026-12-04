import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ensureSeededData } from "@/lib/seed";
import { DEFAULT_BLOGS } from "@/lib/defaults";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadFormModal from "@/components/LeadFormModal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Insights & Blog | Web Engineering, AI Automation & Digital Growth",
    description:
        "Practical insights from Scalix Labs on process-based AI automation for SMBs, real estate & healthcare lead generation, Next.js engineering, and SEO/GEO/AIO growth.",
    alternates: {
        canonical: "https://www.scalixlabs.in/blog"
    },
    openGraph: {
        title: "Insights & Blog | Scalix Labs",
        description:
            "Guides and blueprints on AI automation, conversion-focused web development, and SEO/GEO visibility.",
        url: "https://www.scalixlabs.in/blog",
        type: "website"
    }
};

export default async function BlogIndexPage() {
    let posts: Array<{
        id: string;
        title: string;
        slug: string;
        category: string;
        excerpt: string;
        author: string;
        readTime: string;
        coverImage: string | null;
        createdAt: Date;
    }> = [];

    try {
        await ensureSeededData();
        posts = await prisma.blogPost.findMany({
            where: { isPublished: true },
            orderBy: { createdAt: "desc" },
            select: {
                id: true,
                title: true,
                slug: true,
                category: true,
                excerpt: true,
                author: true,
                readTime: true,
                coverImage: true,
                createdAt: true
            }
        });
    } catch {
        posts = DEFAULT_BLOGS.map((p, idx) => ({
            id: `default-blog-${idx}`,
            title: p.title,
            slug: p.slug,
            category: p.category,
            excerpt: p.excerpt,
            author: p.author,
            readTime: p.readTime,
            coverImage: p.coverImage || null,
            createdAt: new Date()
        }));
    }

    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white relative">
            <Navbar />

            <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 border-b border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-1/3 w-[440px] h-[440px] bg-primary/15 blur-[150px] rounded-full pointer-events-none" />
                <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary/30 mb-7">
                        <BookOpen className="w-4 h-4 text-growth" />
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-200">
                            Scalix Labs Insights
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-white mb-6">
                        Growth, Engineering &amp;{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-400 to-growth">
                            AI Playbooks.
                        </span>
                    </h1>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
                        Actionable frameworks on conversion websites, SMB process automation, and search &amp; AI visibility across modern industries.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-[#070D1B]">
                <div className="container mx-auto px-6 md:px-12 max-w-7xl">
                    {posts.length === 0 ? (
                        <div className="text-center py-16 glass-card rounded-3xl">
                            <p className="text-gray-400">New articles are being published soon.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                            {posts.map((post) => (
                                <Link
                                    key={post.id}
                                    href={`/blog/${post.slug}`}
                                    className="rounded-3xl bg-white/[0.025] border border-white/10 hover:border-primary/40 overflow-hidden flex flex-col justify-between transition-all group"
                                >
                                    <div>
                                        {post.coverImage && (
                                            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10">
                                                <Image
                                                    src={post.coverImage}
                                                    alt={post.title}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 33vw"
                                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                            </div>
                                        )}
                                        <div className="p-7">
                                            <div className="flex items-center justify-between gap-2 mb-4">
                                                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-blue-300 border border-primary/30">
                                                    {post.category}
                                                </span>
                                                <span className="text-xs text-gray-500 inline-flex items-center gap-1">
                                                    <Clock className="w-3.5 h-3.5" />
                                                    {post.readTime}
                                                </span>
                                            </div>
                                            <h2 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-blue-300 transition-colors leading-snug">
                                                {post.title}
                                            </h2>
                                            <p className="text-sm text-gray-400 leading-relaxed line-clamp-3">
                                                {post.excerpt}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="px-7 pb-7 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-primary">
                                        <span>Read Article</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <Footer />
            <WhatsAppButton />
            <LeadFormModal />
        </main>
    );
}

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, User } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ensureSeededData } from "@/lib/seed";
import { DEFAULT_BLOGS } from "@/lib/defaults";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadFormModal from "@/components/LeadFormModal";

export const dynamic = "force-dynamic";

async function getBlogPost(slug: string) {
    try {
        await ensureSeededData();
        const post = await prisma.blogPost.findUnique({ where: { slug } });
        if (post && post.isPublished) return post;
    } catch {
        // Fallback below
    }

    const fallback = DEFAULT_BLOGS.find((p) => p.slug === slug);
    if (!fallback) return null;
    return {
        ...fallback,
        id: `default-${slug}`,
        createdAt: new Date(),
        updatedAt: new Date()
    };
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const post = await getBlogPost(params.slug);
    if (!post) {
        return { title: "Article Not Found" };
    }

    const title = post.seoTitle || post.title;
    const description = post.seoDescription || post.excerpt;

    return {
        title,
        description,
        alternates: {
            canonical: `https://www.scalixlabs.in/blog/${post.slug}`
        },
        openGraph: {
            title,
            description,
            url: `https://www.scalixlabs.in/blog/${post.slug}`,
            type: "article",
            ...(post.coverImage ? { images: [{ url: post.coverImage }] } : {})
        }
    };
}

export default async function BlogDetailPage({ params }: { params: { slug: string } }) {
    const post = await getBlogPost(params.slug);
    if (!post) notFound();

    const blocks = post.content.split(/\n\n+/).filter(Boolean);

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.excerpt,
        author: {
            "@type": "Organization",
            name: post.author
        },
        publisher: {
            "@type": "Organization",
            name: "Scalix Labs",
            url: "https://www.scalixlabs.in"
        },
        url: `https://www.scalixlabs.in/blog/${post.slug}`,
        ...(post.coverImage ? { image: `https://www.scalixlabs.in${post.coverImage}` } : {})
    };

    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white relative">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <Navbar />

            <article className="pt-32 pb-24">
                <div className="container mx-auto px-6 md:px-12 max-w-4xl">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors glass-card px-4 py-2 rounded-full border border-white/5 mb-8"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to All Insights
                    </Link>

                    <div className="flex flex-wrap items-center gap-3 mb-5">
                        <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-primary/15 text-blue-300 border border-primary/30">
                            {post.category}
                        </span>
                        <span className="text-xs text-gray-400 inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            {post.readTime}
                        </span>
                        <span className="text-xs text-gray-400 inline-flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5" />
                            {post.author}
                        </span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white leading-tight mb-6">
                        {post.title}
                    </h1>

                    <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-10">
                        {post.excerpt}
                    </p>

                    {post.coverImage && (
                        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-white/10 mb-12 shadow-2xl">
                            <Image
                                src={post.coverImage}
                                alt={post.title}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 896px"
                                className="object-cover"
                            />
                        </div>
                    )}

                    <div className="space-y-6 text-gray-300 leading-relaxed text-base sm:text-lg">
                        {blocks.map((block, idx) => {
                            if (block.startsWith("## ")) {
                                return (
                                    <h2
                                        key={idx}
                                        className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4"
                                    >
                                        {block.replace(/^##\s+/, "")}
                                    </h2>
                                );
                            }
                            if (block.startsWith("### ")) {
                                return (
                                    <h3
                                        key={idx}
                                        className="text-xl font-heading font-bold text-white pt-2"
                                    >
                                        {block.replace(/^###\s+/, "")}
                                    </h3>
                                );
                            }
                            return (
                                <p key={idx} className="whitespace-pre-line">
                                    {block}
                                </p>
                            );
                        })}
                    </div>

                    <div className="mt-16 rounded-3xl bg-[#070D1B] border border-primary/25 p-8 sm:p-10 text-center">
                        <h2 className="text-2xl font-heading font-bold text-white mb-3">
                            Want to Apply These Strategies to Your Business?
                        </h2>
                        <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mb-6">
                            Talk with Scalix Labs about custom website development, process-driven AI automation, or industry growth systems.
                        </p>
                        <Link
                            href="/#contact"
                            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-primary hover:bg-primary/90 text-white font-semibold text-sm transition-all"
                        >
                            Book a Free Strategy Call
                        </Link>
                    </div>
                </div>
            </article>

            <Footer />
            <WhatsAppButton />
            <LeadFormModal />
        </main>
    );
}

import { prisma } from "@/lib/prisma";
import { DEFAULT_BLOGS, DEFAULT_JOBS } from "@/lib/defaults";

export async function ensureSeededData() {
    try {
        const [jobCount, blogCount] = await Promise.all([
            prisma.jobOpening.count(),
            prisma.blogPost.count()
        ]);

        if (jobCount === 0) {
            for (const job of DEFAULT_JOBS) {
                await prisma.jobOpening.upsert({
                    where: { slug: job.slug },
                    update: {},
                    create: job
                });
            }
        }

        if (blogCount === 0) {
            for (const post of DEFAULT_BLOGS) {
                await prisma.blogPost.upsert({
                    where: { slug: post.slug },
                    update: {},
                    create: post
                });
            }
        }
    } catch (err) {
        console.warn("Database seed check skipped (graceful fallback):", err);
    }
}

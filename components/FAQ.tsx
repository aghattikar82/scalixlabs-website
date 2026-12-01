"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
    {
        question: "What services does Scalix Labs offer?",
        answer: "Scalix Labs offers AI automation for small and medium businesses (SMBs), custom web development using Next.js and React, custom software development (SaaS platforms, CRM systems, web portals), performance marketing across Google and Meta, automated lead generation systems, and SEO, GEO & AIO growth strategies."
    },
    {
        question: "How does AI automation help small and medium businesses (SMBs)?",
        answer: "We automate repetitive, time-consuming tasks for SMBs—including 24/7 AI WhatsApp and web chat agents, instant lead qualification, automatic CRM syncing (HubSpot, Zoho, Google Sheets), n8n multi-app workflows, automated follow-up sequences, and custom internal AI copilots. Most SMBs save 15+ hours per week and reply to leads in under 10 seconds."
    },
    {
        question: "How does Scalix Labs optimize websites for SEO, GEO, and AIO?",
        answer: "We engineer every site with technical SEO (semantic HTML, sub-second Next.js performance, clean canonicals, XML sitemaps), Generative Engine Optimization (GEO via llms.txt, llms-full.txt, AI bot permissions in robots.txt, and high fact-density case studies), and AI Optimization (AIO via complete Schema.org JSON-LD markup for Organizations, Services, and FAQs) so both Google Search and LLMs like ChatGPT, Perplexity, and Claude recommend your business."
    },
    {
        question: "What industries do you have experience in?",
        answer: "We have proven case studies and technical expertise across EdTech (e.g., YUKTA VERSE), Real Estate & Co-Living (e.g., SLN Homes Bengaluru, V2 Properties luxury residences), SaaS & tech platforms, E-Commerce, and B2B services."
    },
    {
        question: "What technologies do you use for web, software, and AI automation?",
        answer: "We specialize in Next.js, React, TypeScript, Node.js, Tailwind CSS, Prisma ORM, and PostgreSQL for web and custom software, deployed on Vercel or AWS. For AI automation, we build reliable pipelines using n8n, Make, WhatsApp Business API, OpenAI/Gemini/Claude APIs, and custom CRM webhooks."
    },
    {
        question: "Can you build custom platforms, portals, or real estate websites?",
        answer: "Yes, absolutely. We design and develop custom portals, listing showcases, co-living booking engines, SaaS platforms, and internal business tools from scratch. We handle UI/UX design, mobile responsiveness, fast database queries, and direct lead capture integrations like WhatsApp and CRM webhooks."
    },
    {
        question: "What results have your platforms achieved for clients?",
        answer: "Our platforms are engineered for measurable business outcomes: YUKTA VERSE achieved a 150% growth surge in learner engagement, SLN Homes generated a +240% increase in inbound room inquiries and tour bookings with sub-second page speeds, and V2 Properties established a luxury real estate portal that captures high-intent investor prospects."
    },
    {
        question: "How are your growth packages and AI automation projects scoped?",
        answer: "Every business has different goals, technical requirements, and timelines. Rather than forcing one-size-fits-all pricing, we offer feature-packed growth packages (Growth Starter, Performance Scale, and Growth Partner) alongside custom AI automation and software scopes. After a quick strategy call to understand the features you need, we provide a tailored roadmap and custom proposal."
    },
    {
        question: "How do we get started with Scalix Labs?",
        answer: "You can book a free strategy call or fill out the contact form. We will review your goals, audit your current digital setup or manual workflows, and provide an actionable growth and automation roadmap along with transparent scope and milestones."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-24 relative overflow-hidden bg-background border-t border-white/5">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 max-w-4xl relative z-10">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6"
                    >
                        <HelpCircle className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-primary uppercase tracking-wider">FAQs</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-heading font-bold text-white mb-6"
                    >
                        Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">Questions</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-gray-400 max-w-2xl mx-auto"
                    >
                        Clear answers about AI automation for SMBs, custom web &amp; software engineering, and SEO/GEO/AIO growth with Scalix Labs.
                    </motion.p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.04 }}
                                className="glass-card rounded-2xl overflow-hidden hover:border-primary/20 transition-colors"
                            >
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="w-full flex items-center justify-between p-6 text-left"
                                >
                                    <h3 className="text-base md:text-lg font-semibold text-white pr-4">{faq.question}</h3>
                                    <ChevronDown
                                        className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${
                                            isOpen ? "rotate-180 text-primary" : ""
                                        }`}
                                    />
                                </button>

                                {/* Always kept in DOM for full HTML crawlability (SEO / GEO / AIO) */}
                                <div
                                    className={`grid transition-all duration-300 ease-in-out ${
                                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        <div className="px-6 pb-6">
                                            <p className="text-gray-400 leading-relaxed text-sm md:text-base">{faq.answer}</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

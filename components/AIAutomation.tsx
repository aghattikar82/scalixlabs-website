"use client";

import { motion } from "framer-motion";
import {
    Bot,
    Workflow,
    MessageSquareText,
    DatabaseZap,
    Clock,
    FileSpreadsheet,
    ArrowRight,
    CheckCircle2,
    Sparkles
} from "lucide-react";

const automationSolutions = [
    {
        icon: MessageSquareText,
        title: "24/7 AI WhatsApp & Web Chat Agents",
        description:
            "Reply to every customer inquiry in seconds—even after hours. Our AI agents answer FAQs, qualify buyer intent, share brochures, and book strategy calls automatically.",
        tag: "Instant Lead Response",
        color: "text-emerald-400",
        bg: "bg-emerald-500/10"
    },
    {
        icon: DatabaseZap,
        title: "Zero-Touch Lead Capture & CRM Sync",
        description:
            "Automatically route leads from Meta Ads, Google Ads, and your website straight into Google Sheets, HubSpot, Zoho, or custom CRMs with instant team notifications.",
        tag: "Zero Manual Entry",
        color: "text-blue-400",
        bg: "bg-blue-500/10"
    },
    {
        icon: Workflow,
        title: "n8n & Multi-App Workflow Pipelines",
        description:
            "Connect WhatsApp, Gmail, calendars, payment gateways, and project trackers into reliable end-to-end automations that eliminate repetitive daily busywork.",
        tag: "End-to-End Pipelines",
        color: "text-purple-400",
        bg: "bg-purple-500/10"
    },
    {
        icon: Clock,
        title: "Smart Follow-Up & Lead Revival",
        description:
            "Never lose a warm lead again. Automated WhatsApp and email nurture sequences follow up politely at the right intervals until prospects book or convert.",
        tag: "Higher Conversions",
        color: "text-cyan-400",
        bg: "bg-cyan-500/10"
    },
    {
        icon: FileSpreadsheet,
        title: "Automated Proposals, Invoices & KPI Reports",
        description:
            "Generate custom quotes, send payment reminders, and deliver automated daily or weekly revenue and lead dashboards directly to founders on WhatsApp or Slack.",
        tag: "Save 15+ Hrs/Week",
        color: "text-amber-400",
        bg: "bg-amber-500/10"
    },
    {
        icon: Bot,
        title: "Custom AI Copilots for Your Team",
        description:
            "Private AI assistants trained on your company SOPs, product catalog, and service guidelines so your sales and support staff resolve queries 3x faster.",
        tag: "Tailored to Your Data",
        color: "text-pink-400",
        bg: "bg-pink-500/10"
    }
];

const smbComparisons = [
    {
        area: "Lead Response Speed",
        manual: "Hours or next day — high drop-off",
        automated: "Under 10 seconds, 24/7/365"
    },
    {
        area: "CRM & Sheet Updates",
        manual: "Manual copy-paste prone to errors",
        automated: "100% real-time automated sync"
    },
    {
        area: "Prospect Follow-Ups",
        manual: "Inconsistent after 1–2 calls",
        automated: "Automated multi-step WhatsApp & email nurture"
    },
    {
        area: "Team Productivity",
        manual: "Staff stuck on repetitive admin tasks",
        automated: "15+ hours saved weekly per team"
    }
];

export default function AIAutomation() {
    return (
        <section
            id="ai-automation"
            aria-label="AI Automation for Small and Medium Businesses"
            className="py-24 relative overflow-hidden bg-[#050B18] border-t border-white/5"
        >
            {/* Ambient Glows */}
            <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none" />
            <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/10 blur-[140px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                {/* Header with Answer-First GEO/AIO Copy */}
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6 border border-cyan-400/20"
                    >
                        <Sparkles className="w-4 h-4 text-cyan-400" />
                        <span className="text-sm font-medium text-cyan-400 uppercase tracking-wider">
                            AI Automation for Small &amp; Medium Businesses
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight"
                    >
                        Automate Busywork. Convert Leads{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-primary to-growth">
                            24/7 with AI.
                        </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-300 leading-relaxed"
                    >
                        Scalix Labs builds practical, ROI-focused AI automation systems for small and medium businesses (SMBs). From AI WhatsApp agents and automated CRM syncing to custom n8n workflows, we help lean teams operate with enterprise speed—without adding headcount.
                    </motion.p>
                </div>

                {/* 6 Solution Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {automationSolutions.map((item, idx) => (
                        <motion.article
                            key={idx}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.08 }}
                            className="glass-card rounded-2xl p-8 border border-white/10 hover:border-cyan-400/30 transition-all duration-300 flex flex-col justify-between group"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                        <item.icon className={`w-6 h-6 ${item.color}`} />
                                    </div>
                                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/5 text-gray-300 border border-white/10">
                                        {item.tag}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Structured Comparison Block (High Fact-Density for Visitors & AI Answer Engines) */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-3xl bg-white/[0.02] border border-white/10 p-8 md:p-10 mb-12"
                >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
                        <div>
                            <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">
                                Why Growing SMBs Switch to AI Automation
                            </h3>
                            <p className="text-gray-400 text-sm md:text-base">
                                Built with reliable tools including n8n, WhatsApp Business API, OpenAI/Gemini models, and custom webhooks.
                            </p>
                        </div>
                        <button
                            onClick={() =>
                                window.dispatchEvent(
                                    new CustomEvent("open-lead-form", {
                                        detail: "AI Automation for SMBs - Free Workflow Audit"
                                    })
                                )
                            }
                            className="shrink-0 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-sm transition-all shadow-[0_0_25px_rgba(37,99,235,0.4)] hover:scale-[1.02]"
                        >
                            Get a Free Automation Audit
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {smbComparisons.map((row, idx) => (
                            <div
                                key={idx}
                                className="p-5 rounded-2xl bg-[#0B1426] border border-white/5 flex flex-col justify-between"
                            >
                                <span className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 block">
                                    {row.area}
                                </span>
                                <div className="space-y-3">
                                    <div>
                                        <span className="text-[11px] text-gray-500 block">Before:</span>
                                        <span className="text-xs text-gray-400">{row.manual}</span>
                                    </div>
                                    <div className="pt-2 border-t border-white/5">
                                        <span className="text-[11px] text-growth font-semibold flex items-center gap-1 mb-0.5">
                                            <CheckCircle2 className="w-3.5 h-3.5" /> With Scalix Labs:
                                        </span>
                                        <span className="text-sm font-semibold text-white">{row.automated}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

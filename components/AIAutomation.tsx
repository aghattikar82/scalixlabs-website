"use client";

import { motion } from "framer-motion";
import {
    Bot,
    Workflow,
    Clock,
    PiggyBank,
    SearchCheck,
    ArrowRight,
    Sparkles,
    Repeat
} from "lucide-react";

const processSteps = [
    {
        icon: SearchCheck,
        step: "Step 01",
        title: "Understand Your Process",
        description:
            "We start by mapping how your business operates day to day—where leads come in, how inquiries are handled, and which repetitive tasks consume your team's time.",
        color: "text-cyan-400",
        bg: "bg-cyan-500/10"
    },
    {
        icon: Workflow,
        step: "Step 02",
        title: "Tailored AI Automation",
        description:
            "Based on your exact workflow, we build custom AI automations around the way your team already works—removing manual steps without forcing you to change everything.",
        color: "text-primary",
        bg: "bg-primary/10"
    },
    {
        icon: PiggyBank,
        step: "Step 03",
        title: "Save Time & Money",
        description:
            "Repetitive work runs reliably in the background, reducing operational costs, cutting manual errors, and freeing your team to focus on customers and revenue.",
        color: "text-growth",
        bg: "bg-emerald-500/10"
    }
];

const benefits = [
    {
        icon: Repeat,
        title: "Eliminate Repetitive Work",
        description:
            "Whether it is handling routine inquiries, moving data between tools, or sending regular updates, we automate the repetitive tasks slowing your team down."
    },
    {
        icon: Clock,
        title: "Reclaim Your Team's Time",
        description:
            "Stop spending productive hours on manual follow-ups and admin busywork so your staff can focus on closing deals and serving clients."
    },
    {
        icon: Bot,
        title: "Built Around Your Business",
        description:
            "Every small and medium business runs differently. We design AI automation strictly around your process, goals, and budget."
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
                {/* Header */}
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
                        Automate Repetitive Work.{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-primary to-growth">
                            Save Time &amp; Money.
                        </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-300 leading-relaxed"
                    >
                        Based on your unique business process, Scalix Labs helps small and medium businesses automate repetitive daily tasks—saving your team valuable time and reducing operational costs without adding extra staff.
                    </motion.p>
                </div>

                {/* 3-Step Process Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {processSteps.map((item, idx) => (
                        <motion.article
                            key={idx}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass-card rounded-2xl p-8 border border-white/10 hover:border-cyan-400/30 transition-all duration-300 flex flex-col justify-between group"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                        <item.icon className={`w-6 h-6 ${item.color}`} />
                                    </div>
                                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-gray-300 border border-white/10">
                                        {item.step}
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

                {/* Benefits & CTA Panel */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-3xl bg-white/[0.02] border border-white/10 p-8 md:p-10"
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 pb-8 border-b border-white/10">
                        {benefits.map((benefit, idx) => (
                            <div key={idx} className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                                    <benefit.icon className="w-5 h-5 text-cyan-400" />
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-white mb-1.5">{benefit.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{benefit.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div>
                            <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-1">
                                Want to know what you can automate in your business?
                            </h3>
                            <p className="text-gray-400 text-sm md:text-base">
                                Share your current workflow with us and we&apos;ll show you where AI automation can save time and money.
                            </p>
                        </div>
                        <button
                            onClick={() =>
                                window.dispatchEvent(
                                    new CustomEvent("open-lead-form", {
                                        detail: "AI Automation for SMBs - Process Audit"
                                    })
                                )
                            }
                            className="shrink-0 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-sm transition-all shadow-[0_0_25px_rgba(37,99,235,0.4)] hover:scale-[1.02]"
                        >
                            Discuss Your Process
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

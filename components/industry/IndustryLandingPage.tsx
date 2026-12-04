"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    ArrowUpRight,
    ChevronDown,
    CheckCircle2,
    Building2,
    HeartPulse,
    GraduationCap,
    Globe,
    Layers,
    Megaphone,
    Target,
    Search,
    Database,
    MessageSquare,
    BarChart3,
    Compass,
    Code2,
    Sparkles,
    Users,
    ShieldCheck,
    TrendingUp,
    CalendarCheck,
    Bell,
    Stethoscope,
    UserCheck
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadFormModal from "@/components/LeadFormModal";
import IndustryEnquiryForm, { IndustryEnquiryFormProps } from "./IndustryEnquiryForm";

export type IndustryIconName =
    | "building"
    | "heart"
    | "graduation"
    | "globe"
    | "layers"
    | "megaphone"
    | "target"
    | "search"
    | "database"
    | "message"
    | "chart"
    | "compass"
    | "code"
    | "sparkles"
    | "users"
    | "shield"
    | "trending"
    | "calendar"
    | "bell"
    | "stethoscope"
    | "usercheck";

const iconMap = {
    building: Building2,
    heart: HeartPulse,
    graduation: GraduationCap,
    globe: Globe,
    layers: Layers,
    megaphone: Megaphone,
    target: Target,
    search: Search,
    database: Database,
    message: MessageSquare,
    chart: BarChart3,
    compass: Compass,
    code: Code2,
    sparkles: Sparkles,
    users: Users,
    shield: ShieldCheck,
    trending: TrendingUp,
    calendar: CalendarCheck,
    bell: Bell,
    stethoscope: Stethoscope,
    usercheck: UserCheck
};

export interface SolutionItem {
    title: string;
    description: string;
    icon: IndustryIconName;
}

export interface ApproachStage {
    name: string;
    description: string;
}

export interface BenefitItem {
    title: string;
    description: string;
}

export interface FAQItem {
    question: string;
    answer: string;
}

export interface RelatedWorkItem {
    name: string;
    category: string;
    summary: string;
    href: string;
}

export interface IndustryLandingConfig {
    slug: string;
    industryBadge: string;
    heroHeadline: string;
    heroSubheadline: string;
    heroDescription: string;
    primaryCtaText: string;
    secondaryCtaText: string;
    heroImage: string;
    heroImageAlt: string;
    heroImageCaption: string;
    challengesEyebrow: string;
    challengesHeadline: string;
    challengesIntro: string;
    challenges: string[];
    solutionsEyebrow: string;
    solutionsHeadline: string;
    solutionsIntro: string;
    solutions: SolutionItem[];
    benefitsHeadline: string;
    benefits: BenefitItem[];
    approachEyebrow: string;
    approachHeadline: string;
    approachStages: ApproachStage[];
    relatedWork?: RelatedWorkItem[];
    faqs: FAQItem[];
    ctaHeadline: string;
    ctaDescription: string;
    ctaHighlights: string[];
    enquiryForm: IndustryEnquiryFormProps;
}

export default function IndustryLandingPage({ config }: { config: IndustryLandingConfig }) {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white relative">
            <Navbar />

            {/* 1. EDITORIAL HERO SECTION */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden border-b border-white/5">
                <div className="absolute top-0 left-1/4 w-[520px] h-[520px] bg-primary/15 blur-[150px] rounded-full pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-[420px] h-[420px] bg-growth/10 blur-[140px] rounded-full pointer-events-none" />

                <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
                        {/* Editorial Left Column */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="lg:col-span-7"
                        >
                            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card border border-primary/30 mb-7">
                                <span className="w-2 h-2 rounded-full bg-growth animate-pulse" />
                                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-200">
                                    {config.industryBadge}
                                </span>
                            </div>

                            <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-heading font-extrabold tracking-tight text-white leading-[1.08] mb-6">
                                {config.heroHeadline}
                            </h1>

                            <p className="text-xl sm:text-2xl font-heading font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-300 to-emerald-300 mb-5 leading-snug">
                                {config.heroSubheadline}
                            </p>

                            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mb-9">
                                {config.heroDescription}
                            </p>

                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                                <button
                                    type="button"
                                    onClick={() => scrollToSection("enquiry")}
                                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-white font-semibold text-sm transition-all hover:scale-[1.02] shadow-[0_0_30px_rgba(37,99,235,0.4)]"
                                >
                                    <span>{config.primaryCtaText}</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>

                                <button
                                    type="button"
                                    onClick={() => scrollToSection("solutions")}
                                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/15 hover:border-white/30 text-white font-semibold text-sm transition-all"
                                >
                                    <span>{config.secondaryCtaText}</span>
                                </button>
                            </div>
                        </motion.div>

                        {/* Editorial Photography Right Column */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, delay: 0.15 }}
                            className="lg:col-span-5"
                        >
                            <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#070D1B] shadow-2xl">
                                <div className="relative aspect-[16/10] sm:aspect-[16/10] lg:aspect-[16/11] w-full">
                                    <Image
                                        src={config.heroImage}
                                        alt={config.heroImageAlt}
                                        fill
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 42vw"
                                        className="object-cover object-center"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#070D1B] via-[#070D1B]/25 to-transparent" />
                                </div>

                                <div className="p-6 border-t border-white/10 bg-[#070D1B]/95 backdrop-blur-md">
                                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-1.5">
                                        Scalix Labs Practice
                                    </p>
                                    <p className="text-sm text-gray-300 leading-relaxed">
                                        {config.heroImageCaption}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 2. THE CHALLENGES (STICKY EDITORIAL SPLIT) */}
            <section className="py-24 relative bg-[#070D1B] border-b border-white/5">
                <div className="container mx-auto px-6 md:px-12 max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                        <div className="lg:col-span-5 lg:sticky lg:top-28">
                            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary mb-4">
                                {config.challengesEyebrow}
                            </span>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white leading-tight mb-5">
                                {config.challengesHeadline}
                            </h2>
                            <p className="text-gray-400 text-base leading-relaxed">
                                {config.challengesIntro}
                            </p>
                        </div>

                        <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
                            {config.challenges.map((challenge, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className="py-6 sm:py-7 flex items-start gap-5 group"
                                >
                                    <span className="font-heading text-sm font-bold text-primary/80 tabular-nums pt-1 shrink-0">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <p className="text-base sm:text-lg text-gray-200 font-medium leading-relaxed group-hover:text-white transition-colors">
                                        {challenge}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. OUR SOLUTIONS */}
            <section id="solutions" className="py-24 relative overflow-hidden bg-background border-b border-white/5">
                <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/10 blur-[150px] rounded-full pointer-events-none" />

                <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
                    <div className="max-w-3xl mb-16">
                        <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-growth mb-4">
                            {config.solutionsEyebrow}
                        </span>
                        <h2 className="text-3xl md:text-5xl font-heading font-bold text-white leading-tight mb-5">
                            {config.solutionsHeadline}
                        </h2>
                        <p className="text-lg text-gray-400 leading-relaxed">
                            {config.solutionsIntro}
                        </p>
                    </div>

                    <div className={`grid grid-cols-1 md:grid-cols-2 ${config.solutions.length % 3 === 0 && config.solutions.length % 4 !== 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"} gap-5`}>
                        {config.solutions.map((solution, index) => {
                            const IconComponent = iconMap[solution.icon] || Globe;
                            return (
                                <motion.article
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className="rounded-2xl bg-white/[0.025] border border-white/10 hover:border-primary/40 p-7 flex flex-col justify-between transition-all duration-300 group"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-6">
                                            <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center group-hover:bg-primary/25 transition-colors">
                                                <IconComponent className="w-5 h-5 text-blue-300" />
                                            </div>
                                            <span className="text-xs font-heading font-bold text-gray-500 tabular-nums">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                        </div>

                                        <h3 className="text-lg font-heading font-bold text-white mb-2.5 group-hover:text-blue-300 transition-colors">
                                            {solution.title}
                                        </h3>
                                        <p className="text-sm text-gray-400 leading-relaxed">
                                            {solution.description}
                                        </p>
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>

                    {/* Industry Benefits Band */}
                    <div className="mt-14 rounded-3xl bg-[#070D1B] border border-white/10 p-8 md:p-12">
                        <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-8">
                            {config.benefitsHeadline}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {config.benefits.map((benefit, idx) => (
                                <div key={idx} className="space-y-2.5 border-l-2 border-primary/40 pl-5">
                                    <h4 className="text-base font-bold text-white">{benefit.title}</h4>
                                    <p className="text-sm text-gray-400 leading-relaxed">{benefit.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. OUR APPROACH */}
            <section className="py-24 relative bg-[#050A15] border-b border-white/5">
                <div className="container mx-auto px-6 md:px-12 max-w-7xl">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-cyan-400 mb-4">
                            {config.approachEyebrow}
                        </span>
                        <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
                            {config.approachHeadline}
                        </h2>
                        <p className="text-gray-400 text-base md:text-lg">
                            A structured execution methodology built to connect visibility, lead capture, and sales follow-through.
                        </p>
                    </div>

                    <div className={`grid grid-cols-1 sm:grid-cols-2 ${config.approachStages.length === 5 ? "lg:grid-cols-5" : config.approachStages.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-6"} gap-4`}>
                        {config.approachStages.map((stage, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.07 }}
                                className="relative rounded-2xl bg-white/[0.025] border border-white/10 p-6 flex flex-col justify-between hover:border-cyan-400/40 transition-colors"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-xs font-bold uppercase tracking-widest text-primary">
                                            0{idx + 1}
                                        </span>
                                        {idx < config.approachStages.length - 1 && (
                                            <ArrowRight className="w-4 h-4 text-gray-600 hidden lg:block" />
                                        )}
                                    </div>
                                    <h3 className="text-lg font-heading font-bold text-white mb-2">
                                        {stage.name}
                                    </h3>
                                    <p className="text-xs text-gray-400 leading-relaxed">
                                        {stage.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* OPTIONAL RELATED WORK */}
            {config.relatedWork && config.relatedWork.length > 0 && (
                <section className="py-20 bg-background border-b border-white/5">
                    <div className="container mx-auto px-6 md:px-12 max-w-7xl">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-[0.18em] text-growth block mb-2">
                                    Proven Experience
                                </span>
                                <h2 className="text-2xl md:text-3xl font-heading font-bold text-white">
                                    Related Scalix Labs Case Studies
                                </h2>
                            </div>
                            <Link
                                href="/#work"
                                className="text-sm font-medium text-blue-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
                            >
                                View all case studies <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {config.relatedWork.map((work, idx) => (
                                <Link
                                    key={idx}
                                    href={work.href}
                                    className="rounded-2xl bg-white/[0.02] border border-white/10 hover:border-primary/40 p-7 flex items-start justify-between gap-4 transition-all group"
                                >
                                    <div>
                                        <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 block mb-2">
                                            {work.category}
                                        </span>
                                        <h3 className="text-xl font-heading font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                                            {work.name}
                                        </h3>
                                        <p className="text-sm text-gray-400 leading-relaxed">
                                            {work.summary}
                                        </p>
                                    </div>
                                    <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-white shrink-0 transition-colors mt-1" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 5. INDUSTRY FAQs */}
            <section className="py-24 bg-[#070D1B] border-b border-white/5">
                <div className="container mx-auto px-6 md:px-12 max-w-4xl">
                    <div className="text-center mb-14">
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary block mb-3">
                            Common Questions
                        </span>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {config.faqs.map((faq, index) => {
                            const isOpen = openFaq === index;
                            return (
                                <div
                                    key={index}
                                    className="rounded-2xl bg-white/[0.025] border border-white/10 overflow-hidden hover:border-primary/25 transition-colors"
                                >
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() => setOpenFaq(isOpen ? null : index)}
                                        className="w-full flex items-center justify-between p-6 text-left"
                                    >
                                        <h3 className="text-base md:text-lg font-semibold text-white pr-4">
                                            {faq.question}
                                        </h3>
                                        <ChevronDown
                                            className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${
                                                isOpen ? "rotate-180 text-primary" : ""
                                            }`}
                                        />
                                    </button>
                                    <div
                                        className={`grid transition-all duration-300 ease-in-out ${
                                            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            <div className="px-6 pb-6">
                                                <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 6. DEDICATED CTA & ENQUIRY FORM */}
            <section id="enquiry" className="py-24 relative overflow-hidden bg-background">
                <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />

                <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
                        <div className="lg:col-span-5 lg:pt-4">
                            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-growth mb-4">
                                Get Started
                            </span>
                            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white leading-tight mb-6">
                                {config.ctaHeadline}
                            </h2>
                            <p className="text-lg text-gray-300 leading-relaxed mb-8">
                                {config.ctaDescription}
                            </p>

                            <ul className="space-y-4 mb-8">
                                {config.ctaHighlights.map((highlight, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-growth shrink-0 mt-0.5" />
                                        <span className="text-sm sm:text-base text-gray-300">{highlight}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="p-5 rounded-2xl bg-white/[0.025] border border-white/10">
                                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                                    Scalix Labs Consultancy
                                </p>
                                <p className="text-sm text-gray-300">
                                    Prefer a quick conversation? Reach us directly via{" "}
                                    <a
                                        href="https://wa.me/917386102312?text=Hi%20Scalix%20Labs%2C%20I%20would%20like%20to%20discuss%20growth%20solutions."
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-growth hover:underline font-medium"
                                    >
                                        WhatsApp
                                    </a>{" "}
                                    or submit the form.
                                </p>
                            </div>
                        </div>

                        <div className="lg:col-span-7">
                            <IndustryEnquiryForm {...config.enquiryForm} />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
            <WhatsAppButton />
            <LeadFormModal />
        </main>
    );
}

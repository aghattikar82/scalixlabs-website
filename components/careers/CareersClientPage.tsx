"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Briefcase,
    MapPin,
    Clock,
    ArrowRight,
    CheckCircle2,
    AlertCircle,
    ChevronDown,
    Cpu,
    Rocket,
    Users,
    Sparkles
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadFormModal from "@/components/LeadFormModal";

export interface JobItem {
    id: string;
    title: string;
    slug: string;
    department: string;
    location: string;
    type: string;
    experience: string;
    summary: string;
    responsibilities: string;
    requirements: string;
}

const culturePillars = [
    {
        icon: Cpu,
        title: "Modern Engineering & Applied AI",
        description:
            "Work directly with Next.js, TypeScript, cloud databases, and practical AI workflow systems that solve real operational bottlenecks."
    },
    {
        icon: Rocket,
        title: "Direct Business Ownership",
        description:
            "No layers of bureaucracy. Every feature, campaign, and automation you ship directly drives client outcomes."
    },
    {
        icon: Users,
        title: "Multi-Industry Exposure",
        description:
            "Build solutions across Real Estate, Healthcare, Education, and fast-moving small and medium businesses."
    },
    {
        icon: Sparkles,
        title: "Outcome-First Culture",
        description:
            "Flexible hybrid & remote collaboration built around clean execution, rapid learning, and measurable craftsmanship."
    }
];

export default function CareersClientPage({ jobs }: { jobs: JobItem[] }) {
    const departments = ["All", ...Array.from(new Set(jobs.map((j) => j.department)))];
    const [selectedDepartment, setSelectedDepartment] = useState("All");
    const [expandedJobId, setExpandedJobId] = useState<string | null>(jobs[0]?.id || null);

    const [formData, setFormData] = useState({
        jobId: jobs[0]?.id || "",
        jobTitle: jobs[0]?.title || "General Application",
        name: "",
        email: "",
        phone: "",
        experience: "",
        linkedinUrl: "",
        portfolioUrl: "",
        coverNote: ""
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const filteredJobs =
        selectedDepartment === "All"
            ? jobs
            : jobs.filter((j) => j.department === selectedDepartment);

    const handleSelectRoleToApply = (job: JobItem) => {
        setFormData((prev) => ({
            ...prev,
            jobId: job.id,
            jobTitle: job.title
        }));
        setIsSuccess(false);
        const el = document.getElementById("apply");
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    const handleRoleDropdownChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const val = e.target.value;
        const matched = jobs.find((j) => j.title === val);
        setFormData((prev) => ({
            ...prev,
            jobId: matched ? matched.id : "",
            jobTitle: val
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage(null);

        try {
            const res = await fetch("/api/careers/apply", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (!res.ok) {
                const errJson = await res.json().catch(() => ({}));
                throw new Error(errJson.error || "Failed to submit application.");
            }

            setIsSuccess(true);
            setFormData({
                jobId: jobs[0]?.id || "",
                jobTitle: jobs[0]?.title || "General Application",
                name: "",
                email: "",
                phone: "",
                experience: "",
                linkedinUrl: "",
                portfolioUrl: "",
                coverNote: ""
            });
        } catch (err) {
            setErrorMessage(
                err instanceof Error ? err.message : "Something went wrong. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white relative">
            <Navbar />

            {/* HERO */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden border-b border-white/5">
                <div className="absolute top-0 left-1/4 w-[480px] h-[480px] bg-primary/15 blur-[150px] rounded-full pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-[380px] h-[380px] bg-growth/10 blur-[140px] rounded-full pointer-events-none" />

                <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary/30 mb-7"
                    >
                        <Briefcase className="w-4 h-4 text-growth" />
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-200">
                            Careers at Scalix Labs
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-white leading-[1.1] mb-6"
                    >
                        Build Digital Systems That{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-400 to-growth">
                            Scale Real Businesses.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed"
                    >
                        Join a focused team of engineers, growth strategists, designers, and automation specialists shipping high-impact web platforms and AI workflows across India.
                    </motion.p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button
                            type="button"
                            onClick={() => {
                                const el = document.getElementById("openings");
                                if (el) el.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-white font-semibold text-sm transition-all shadow-[0_0_25px_rgba(37,99,235,0.4)] inline-flex items-center gap-2"
                        >
                            <span>View Open Positions ({jobs.length})</span>
                            <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                const el = document.getElementById("apply");
                                if (el) el.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="px-8 py-4 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/15 text-white font-semibold text-sm transition-all"
                        >
                            Submit General Application
                        </button>
                    </div>
                </div>
            </section>

            {/* CULTURE PILLARS */}
            <section className="py-20 bg-[#070D1B] border-b border-white/5">
                <div className="container mx-auto px-6 md:px-12 max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {culturePillars.map((pillar, idx) => (
                            <div
                                key={idx}
                                className="rounded-2xl bg-white/[0.025] border border-white/10 p-7 hover:border-primary/30 transition-colors"
                            >
                                <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center mb-5">
                                    <pillar.icon className="w-5 h-5 text-blue-300" />
                                </div>
                                <h2 className="text-lg font-heading font-bold text-white mb-2">
                                    {pillar.title}
                                </h2>
                                <p className="text-sm text-gray-400 leading-relaxed">
                                    {pillar.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* OPEN POSITIONS */}
            <section id="openings" className="py-24 bg-background border-b border-white/5">
                <div className="container mx-auto px-6 md:px-12 max-w-5xl">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary block mb-3">
                                Open Roles
                            </span>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
                                Current Opportunities
                            </h2>
                        </div>

                        {departments.length > 2 && (
                        <div className="flex flex-wrap gap-2">
                            {departments.map((dept) => (
                                <button
                                    key={dept}
                                    type="button"
                                    onClick={() => setSelectedDepartment(dept)}
                                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                                        selectedDepartment === dept
                                            ? "bg-primary text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]"
                                            : "bg-white/[0.04] text-gray-300 border border-white/10 hover:border-white/25"
                                    }`}
                                >
                                    {dept}
                                </button>
                            ))}
                        </div>
                        )}
                    </div>

                    <div className="space-y-4">
                        {filteredJobs.map((job) => {
                            const isExpanded = expandedJobId === job.id;
                            const respList = job.responsibilities.split("\n").filter(Boolean);
                            const reqList = job.requirements.split("\n").filter(Boolean);

                            return (
                                <div
                                    key={job.id}
                                    className="rounded-2xl bg-white/[0.025] border border-white/10 overflow-hidden hover:border-primary/30 transition-colors"
                                >
                                    <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2 mb-2.5">
                                                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/15 text-blue-300 border border-primary/30">
                                                    {job.department}
                                                </span>
                                                <span className="text-xs text-gray-400 inline-flex items-center gap-1">
                                                    <MapPin className="w-3.5 h-3.5 text-gray-500" />
                                                    {job.location}
                                                </span>
                                                <span className="text-xs text-gray-400 inline-flex items-center gap-1">
                                                    <Clock className="w-3.5 h-3.5 text-gray-500" />
                                                    {job.type} • {job.experience}
                                                </span>
                                            </div>
                                            <h3 className="text-xl font-heading font-bold text-white mb-1.5">
                                                {job.title}
                                            </h3>
                                            <p className="text-sm text-gray-400 leading-relaxed max-w-2xl">
                                                {job.summary}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-3 shrink-0">
                                            <button
                                                type="button"
                                                aria-expanded={isExpanded}
                                                onClick={() =>
                                                    setExpandedJobId(isExpanded ? null : job.id)
                                                }
                                                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-gray-200 inline-flex items-center gap-1.5 transition-colors"
                                            >
                                                <span>Details</span>
                                                <ChevronDown
                                                    className={`w-4 h-4 transition-transform ${
                                                        isExpanded ? "rotate-180" : ""
                                                    }`}
                                                />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleSelectRoleToApply(job)}
                                                className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-xs font-semibold transition-all inline-flex items-center gap-1.5"
                                            >
                                                <span>Apply Now</span>
                                                <ArrowRight className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>

                                    <div
                                        className={`grid transition-all duration-300 ease-in-out ${
                                            isExpanded
                                                ? "grid-rows-[1fr] opacity-100"
                                                : "grid-rows-[0fr] opacity-0"
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            <div className="px-6 sm:px-7 pb-7 pt-4 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#070D1B]/60">
                                                <div>
                                                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                                                        Key Responsibilities
                                                    </h4>
                                                    <ul className="space-y-2">
                                                        {respList.map((item, idx) => (
                                                            <li
                                                                key={idx}
                                                                className="text-sm text-gray-300 flex items-start gap-2"
                                                            >
                                                                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                                                <span>{item}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                                <div>
                                                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                                                        What We Look For
                                                    </h4>
                                                    <ul className="space-y-2">
                                                        {reqList.map((item, idx) => (
                                                            <li
                                                                key={idx}
                                                                className="text-sm text-gray-300 flex items-start gap-2"
                                                            >
                                                                <span className="w-1.5 h-1.5 rounded-full bg-growth mt-2 shrink-0" />
                                                                <span>{item}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* APPLICATION FORM */}
            <section id="apply" className="py-24 bg-[#070D1B]">
                <div className="container mx-auto px-6 md:px-12 max-w-4xl">
                    <div className="text-center mb-12">
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-growth block mb-3">
                            Apply Now
                        </span>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-3">
                            Submit Your Application
                        </h2>
                        <p className="text-gray-400 text-base max-w-xl mx-auto">
                            Share your background and links to work you are proud of. Our team reviews every application directly.
                        </p>
                    </div>

                    {isSuccess ? (
                        <div className="rounded-3xl bg-[#0B1426] border border-emerald-500/30 p-10 md:p-12 text-center shadow-2xl">
                            <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6">
                                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                            </div>
                            <h3 className="text-2xl font-heading font-bold text-white mb-3">
                                Application Received
                            </h3>
                            <p className="text-gray-300 text-sm md:text-base max-w-md mx-auto mb-8">
                                Thank you for applying to Scalix Labs. Our hiring team will review your profile and reach out if there is a strong match.
                            </p>
                            <button
                                type="button"
                                onClick={() => setIsSuccess(false)}
                                className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium text-white transition-colors"
                            >
                                Apply for Another Role
                            </button>
                        </div>
                    ) : (
                        <form
                            onSubmit={handleSubmit}
                            className="rounded-3xl bg-[#0B1426] border border-white/10 p-7 sm:p-10 shadow-2xl space-y-5 relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-cyan-400 to-growth" />

                            {errorMessage && (
                                <div
                                    role="alert"
                                    className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm"
                                >
                                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                                    <span>{errorMessage}</span>
                                </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="space-y-1.5">
                                    <label htmlFor="career-role" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        Role Applying For <span className="text-primary">*</span>
                                    </label>
                                    <select
                                        id="career-role"
                                        value={formData.jobTitle}
                                        onChange={handleRoleDropdownChange}
                                        className="w-full glass-input bg-white/[0.03] text-white px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60 appearance-none"
                                    >
                                        {jobs.map((job) => (
                                            <option key={job.id} value={job.title} className="bg-[#0B1426] text-white">
                                                {job.title}
                                            </option>
                                        ))}
                                        <option value="General Application" className="bg-[#0B1426] text-white">
                                            General Application (Other Role)
                                        </option>
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label htmlFor="career-exp" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        Years of Experience <span className="text-primary">*</span>
                                    </label>
                                    <input
                                        id="career-exp"
                                        type="text"
                                        required
                                        value={formData.experience}
                                        onChange={(e) =>
                                            setFormData((p) => ({ ...p, experience: e.target.value }))
                                        }
                                        placeholder="e.g., 2 years / Fresher"
                                        className="w-full glass-input bg-white/[0.03] text-white placeholder:text-gray-500 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="space-y-1.5">
                                    <label htmlFor="career-name" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        Full Name <span className="text-primary">*</span>
                                    </label>
                                    <input
                                        id="career-name"
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                                        placeholder="Your full name"
                                        className="w-full glass-input bg-white/[0.03] text-white placeholder:text-gray-500 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label htmlFor="career-email" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        Email <span className="text-primary">*</span>
                                    </label>
                                    <input
                                        id="career-email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                                        placeholder="you@example.com"
                                        className="w-full glass-input bg-white/[0.03] text-white placeholder:text-gray-500 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="space-y-1.5">
                                    <label htmlFor="career-phone" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        Phone <span className="text-primary">*</span>
                                    </label>
                                    <input
                                        id="career-phone"
                                        type="tel"
                                        required
                                        value={formData.phone}
                                        onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                                        placeholder="+91 98765 43210"
                                        className="w-full glass-input bg-white/[0.03] text-white placeholder:text-gray-500 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label htmlFor="career-linkedin" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        LinkedIn Profile URL
                                    </label>
                                    <input
                                        id="career-linkedin"
                                        type="url"
                                        value={formData.linkedinUrl}
                                        onChange={(e) =>
                                            setFormData((p) => ({ ...p, linkedinUrl: e.target.value }))
                                        }
                                        placeholder="https://linkedin.com/in/..."
                                        className="w-full glass-input bg-white/[0.03] text-white placeholder:text-gray-500 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="career-portfolio" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                                    Resume / Portfolio / GitHub Link <span className="text-primary">*</span>
                                </label>
                                <input
                                    id="career-portfolio"
                                    type="url"
                                    required
                                    value={formData.portfolioUrl}
                                    onChange={(e) =>
                                        setFormData((p) => ({ ...p, portfolioUrl: e.target.value }))
                                    }
                                    placeholder="Google Drive resume link, GitHub, or Portfolio URL"
                                    className="w-full glass-input bg-white/[0.03] text-white placeholder:text-gray-500 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="career-note" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                                    Why Scalix Labs &amp; Key Work Highlights <span className="text-primary">*</span>
                                </label>
                                <textarea
                                    id="career-note"
                                    rows={4}
                                    required
                                    value={formData.coverNote}
                                    onChange={(e) =>
                                        setFormData((p) => ({ ...p, coverNote: e.target.value }))
                                    }
                                    placeholder="Tell us about projects you've built or growth results you've driven..."
                                    className="w-full glass-input bg-white/[0.03] text-white placeholder:text-gray-500 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60 resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-4 px-6 rounded-xl bg-primary hover:bg-primary/90 disabled:opacity-50 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(37,99,235,0.35)]"
                            >
                                <span>{isSubmitting ? "Submitting Application..." : "Submit Application"}</span>
                                {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                            </button>
                        </form>
                    )}
                </div>
            </section>

            <Footer />
            <WhatsAppButton />
            <LeadFormModal />
        </main>
    );
}

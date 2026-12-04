"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export interface EnquiryFieldOption {
    label: string;
    value: string;
}

export interface IndustryEnquiryFormProps {
    industryName: string;
    sourceLabel: string;
    submitButtonText: string;
    organizationLabel?: string;
    organizationPlaceholder?: string;
    showDesignationField?: boolean;
    designationLabel?: string;
    designationPlaceholder?: string;
    typeFieldLabel: string;
    typeFieldKey: string;
    typeOptions: EnquiryFieldOption[];
    emailLabel?: string;
    websiteLabel?: string;
    requirementsPlaceholder?: string;
}

export default function IndustryEnquiryForm({
    industryName,
    sourceLabel,
    submitButtonText,
    organizationLabel = "Company",
    organizationPlaceholder = "Your company or organization name",
    showDesignationField = false,
    designationLabel = "Designation",
    designationPlaceholder = "e.g., Founder, Director, Practice Manager",
    typeFieldLabel,
    typeFieldKey,
    typeOptions,
    emailLabel = "Business Email",
    websiteLabel = "Current Website",
    requirementsPlaceholder = "Tell us about your current project, goals, and timeline..."
}: IndustryEnquiryFormProps) {
    const [formData, setFormData] = useState({
        name: "",
        company: "",
        designation: "",
        email: "",
        phone: "",
        city: "",
        typeValue: "",
        website: "",
        requirements: ""
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage(null);

        try {
            const payload: Record<string, string> = {
                Source: sourceLabel,
                Industry: industryName,
                Name: formData.name.trim(),
                [organizationLabel]: formData.company.trim(),
                Company: formData.company.trim(),
                Email: formData.email.trim(),
                Phone: formData.phone.trim(),
                City: formData.city.trim(),
                [typeFieldKey]: formData.typeValue,
                Website: formData.website.trim() || "Not provided",
                Requirements: formData.requirements.trim(),
                goal: `${typeFieldLabel}: ${formData.typeValue} | City: ${formData.city.trim()}${
                    showDesignationField && formData.designation.trim()
                        ? ` | ${designationLabel}: ${formData.designation.trim()}`
                        : ""
                }`,
                description: formData.requirements.trim()
            };

            if (showDesignationField && formData.designation.trim()) {
                payload[designationLabel] = formData.designation.trim();
            }

            const res = await fetch("/api/leads", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                throw new Error("Unable to submit your enquiry. Please try again.");
            }

            setIsSuccess(true);
            setFormData({
                name: "",
                company: "",
                designation: "",
                email: "",
                phone: "",
                city: "",
                typeValue: "",
                website: "",
                requirements: ""
            });
        } catch (err) {
            setErrorMessage(
                err instanceof Error
                    ? err.message
                    : "Something went wrong. Please try again or contact us via WhatsApp."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="rounded-3xl bg-[#0B1426] border border-emerald-500/30 p-10 md:p-12 text-center shadow-2xl">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-white mb-3">
                    Consultation Request Received
                </h3>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-md mx-auto mb-8">
                    Thank you for reaching out. Our {industryName.toLowerCase()} growth team will review your details and connect with you within 24 hours.
                </p>
                <button
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium text-white transition-colors"
                >
                    Submit Another Enquiry
                </button>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-3xl bg-[#0B1426]/90 backdrop-blur-xl border border-white/10 p-7 sm:p-10 shadow-2xl relative overflow-hidden space-y-5"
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
                    <label htmlFor="ind-name" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Name <span className="text-primary">*</span>
                    </label>
                    <input
                        id="ind-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Full name"
                        className="w-full glass-input bg-white/[0.03] text-white placeholder:text-gray-500 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-all"
                    />
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="ind-company" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                        {organizationLabel} <span className="text-primary">*</span>
                    </label>
                    <input
                        id="ind-company"
                        name="company"
                        type="text"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        placeholder={organizationPlaceholder}
                        className="w-full glass-input bg-white/[0.03] text-white placeholder:text-gray-500 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-all"
                    />
                </div>
            </div>

            {showDesignationField && (
                <div className="space-y-1.5">
                    <label htmlFor="ind-designation" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                        {designationLabel} <span className="text-primary">*</span>
                    </label>
                    <input
                        id="ind-designation"
                        name="designation"
                        type="text"
                        required
                        value={formData.designation}
                        onChange={handleChange}
                        placeholder={designationPlaceholder}
                        className="w-full glass-input bg-white/[0.03] text-white placeholder:text-gray-500 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-all"
                    />
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                    <label htmlFor="ind-email" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                        {emailLabel} <span className="text-primary">*</span>
                    </label>
                    <input
                        id="ind-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className="w-full glass-input bg-white/[0.03] text-white placeholder:text-gray-500 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-all"
                    />
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="ind-phone" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Phone <span className="text-primary">*</span>
                    </label>
                    <input
                        id="ind-phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full glass-input bg-white/[0.03] text-white placeholder:text-gray-500 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-all"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                    <label htmlFor="ind-city" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                        City <span className="text-primary">*</span>
                    </label>
                    <input
                        id="ind-city"
                        name="city"
                        type="text"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="e.g., Bengaluru, Mumbai, Hyderabad"
                        className="w-full glass-input bg-white/[0.03] text-white placeholder:text-gray-500 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-all"
                    />
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="ind-type" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                        {typeFieldLabel} <span className="text-primary">*</span>
                    </label>
                    <select
                        id="ind-type"
                        name="typeValue"
                        required
                        value={formData.typeValue}
                        onChange={handleChange}
                        className="w-full glass-input bg-white/[0.03] text-white px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-all appearance-none"
                    >
                        <option value="" disabled className="bg-[#0B1426] text-gray-400">
                            Select {typeFieldLabel}
                        </option>
                        {typeOptions.map((opt) => (
                            <option key={opt.value} value={opt.value} className="bg-[#0B1426] text-white">
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="space-y-1.5">
                <label htmlFor="ind-website" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {websiteLabel} <span className="text-gray-500 font-normal">(Optional)</span>
                </label>
                <input
                    id="ind-website"
                    name="website"
                    type="text"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="https://yourwebsite.com"
                    className="w-full glass-input bg-white/[0.03] text-white placeholder:text-gray-500 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-all"
                />
            </div>

            <div className="space-y-1.5">
                <label htmlFor="ind-requirements" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Requirements <span className="text-primary">*</span>
                </label>
                <textarea
                    id="ind-requirements"
                    name="requirements"
                    required
                    rows={4}
                    value={formData.requirements}
                    onChange={handleChange}
                    placeholder={requirementsPlaceholder}
                    className="w-full glass-input bg-white/[0.03] text-white placeholder:text-gray-500 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-all resize-none"
                />
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-xl bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(37,99,235,0.35)] hover:shadow-[0_0_35px_rgba(37,99,235,0.55)]"
            >
                <span>{isSubmitting ? "Submitting..." : submitButtonText}</span>
                {!isSubmitting && <ArrowRight className="w-4 h-4" />}
            </button>

            <p className="text-center text-xs text-gray-500">
                Confidential consultation. Our team responds within 24 hours.
            </p>
        </form>
    );
}

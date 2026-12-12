"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";

interface AutomationContactSectionProps {
  heading?: string;
  description?: string;
  ctaLabel?: string;
  defaultIndustry?: string;
  sourceLabel?: string;
}

export default function AutomationContactSection({
  heading = "READY TO AUTOMATE YOUR BUSINESS?",
  description = "Every business has different challenges. Scalix Labs can help you design automation around your existing processes, tools, customers, and team.",
  ctaLabel = "LET'S DISCUSS YOUR AUTOMATION",
  defaultIndustry = "Real Estate",
  sourceLabel = "AI Automation Demo Centre Enquiry",
}: AutomationContactSectionProps) {
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState(defaultIndustry);
  const [workEmail, setWorkEmail] = useState("");
  const [processGoal, setProcessGoal] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !businessName.trim() || !workEmail.trim() || !processGoal.trim()) {
      setErrorMsg("Please fill out all required fields before submitting.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          Source: sourceLabel,
          Name: name.trim(),
          Company: businessName.trim(),
          Industry: industry,
          Email: workEmail.trim(),
          goal: processGoal.trim(),
        }),
      });

      if (!res.ok) throw new Error("Failed to send enquiry");
      setSubmitted(true);
      setName("");
      setBusinessName("");
      setWorkEmail("");
      setProcessGoal("");
    } catch {
      setErrorMsg(
        "We could not submit the form right now. Please try again or reach us via WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="automation-enquiry"
      className="bg-[#0B1426] text-white py-20 border-t border-slate-800"
    >
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-emerald-400 mb-3">
              Custom Automation Consulting
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white leading-tight mb-5">
              {heading}
            </h2>
            <p className="text-base text-slate-300 leading-relaxed mb-8">{description}</p>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href="https://wa.me/917386102312?text=Hi%20Scalix%20Labs%2C%20I%20explored%20your%20AI%20Automation%20Demo%20Centre%20and%20would%20like%20to%20discuss%20automation%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-emerald-300 text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat with Scalix Labs on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white text-slate-900 p-6 md:p-8 shadow-xl">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-[#0B1426]">
                    Enquiry Received
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you for contacting Scalix Labs. Our team will review your workflow
                    requirements and follow up via email.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-sm font-semibold text-primary hover:underline"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-business"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Business Name *
                      </label>
                      <input
                        id="contact-business"
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Company or institution name"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-industry"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Industry *
                      </label>
                      <select
                        id="contact-industry"
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      >
                        <option value="Real Estate">Real Estate</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Education">Education</option>
                        <option value="B2B Services">B2B Services</option>
                        <option value="E-Commerce / Retail">E-Commerce / Retail</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-process"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                    >
                      What process would you like to automate? *
                    </label>
                    <textarea
                      id="contact-process"
                      required
                      rows={3}
                      value={processGoal}
                      onChange={(e) => setProcessGoal(e.target.value)}
                      placeholder="e.g., lead qualification, appointment scheduling, student enquiries, follow-up workflows..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-sm font-medium text-red-600">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-primary hover:bg-blue-700 disabled:opacity-50 text-white font-semibold text-sm transition-colors"
                  >
                    <span>{isSubmitting ? "Submitting..." : ctaLabel}</span>
                    {!isSubmitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

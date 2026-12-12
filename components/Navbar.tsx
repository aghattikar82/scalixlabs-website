"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
    { name: "Services", href: "/#services" },
    { name: "Our Work", href: "/#work" },
    { name: "Blog", href: "/blog" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/#contact" },
];

const automationLinks = [
    { name: "AI Automation Demo Centre", href: "/ai-automation" },
    { name: "Real Estate AI Demo", href: "/ai-automation/real-estate-ai" },
    { name: "Healthcare AI Demo", href: "/ai-automation/healthcare-ai" },
    { name: "Education AI Demo", href: "/ai-automation/education-ai" },
    { name: "SMB Process Automation", href: "/#ai-automation" },
];

const industryLinks = [
    { name: "Real Estate Growth", href: "/real-estate-growth" },
    { name: "Healthcare Growth", href: "/healthcare-growth" },
    { name: "Education Growth", href: "/education-growth" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [industriesOpen, setIndustriesOpen] = useState(false);
    const [automationOpen, setAutomationOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const automationRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setIndustriesOpen(false);
            }
            if (automationRef.current && !automationRef.current.contains(e.target as Node)) {
                setAutomationOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-background/85 backdrop-blur-md border-b border-white/5 py-4" : "bg-background/70 backdrop-blur-sm py-5"
                }`}
        >
            <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
                <Link href="/" className="text-2xl font-heading font-bold tracking-tight text-white flex items-center gap-2 shrink-0">
                    <div className="w-8 h-8 rounded-lg bg-primary shadow-[0_0_15px_rgba(37,99,235,0.5)] flex items-center justify-center">
                        <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                    </div>
                    Scalix<span className="text-gray-400">Labs</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center gap-6">
                    <div className="flex items-center gap-5 glass-card px-5 py-3 rounded-full">
                        <Link
                            href={navLinks[0].href}
                            className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group whitespace-nowrap"
                        >
                            {navLinks[0].name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-growth transition-all group-hover:w-full" />
                        </Link>

                        {/* AI Automation Dropdown */}
                        <div
                            ref={automationRef}
                            className="relative"
                            onMouseEnter={() => setAutomationOpen(true)}
                            onMouseLeave={() => setAutomationOpen(false)}
                        >
                            <button
                                type="button"
                                aria-expanded={automationOpen}
                                aria-haspopup="true"
                                onClick={() => setAutomationOpen((prev) => !prev)}
                                className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-white transition-colors whitespace-nowrap"
                            >
                                <span>AI Automation</span>
                                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${automationOpen ? "rotate-180" : ""}`} />
                            </button>

                            {automationOpen && (
                                <div className="absolute top-full left-0 pt-3 w-64 z-50">
                                    <div className="rounded-2xl bg-[#0B1426]/95 backdrop-blur-xl border border-white/10 shadow-2xl p-2 space-y-1">
                                        {automationLinks.map((item) => (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() => setAutomationOpen(false)}
                                                className="block px-3.5 py-2.5 rounded-xl text-sm text-gray-300 hover:text-white hover:bg-white/[0.06] transition-colors"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Industries Dropdown */}
                        <div
                            ref={dropdownRef}
                            className="relative"
                            onMouseEnter={() => setIndustriesOpen(true)}
                            onMouseLeave={() => setIndustriesOpen(false)}
                        >
                            <button
                                type="button"
                                aria-expanded={industriesOpen}
                                aria-haspopup="true"
                                onClick={() => setIndustriesOpen((prev) => !prev)}
                                className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-white transition-colors whitespace-nowrap"
                            >
                                <span>Industries</span>
                                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${industriesOpen ? "rotate-180" : ""}`} />
                            </button>

                            {industriesOpen && (
                                <div className="absolute top-full left-0 pt-3 w-56 z-50">
                                    <div className="rounded-2xl bg-[#0B1426]/95 backdrop-blur-xl border border-white/10 shadow-2xl p-2 space-y-1">
                                        {industryLinks.map((item) => (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() => setIndustriesOpen(false)}
                                                className="block px-3.5 py-2.5 rounded-xl text-sm text-gray-300 hover:text-white hover:bg-white/[0.06] transition-colors"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {navLinks.slice(1).map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group whitespace-nowrap"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-growth transition-all group-hover:w-full" />
                            </Link>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={() => window.dispatchEvent(new CustomEvent("open-lead-form", { detail: "Navbar" }))}
                        className="px-6 py-3 bg-primary hover:bg-primary/90 text-white text-sm font-semibold rounded-full transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] whitespace-nowrap"
                    >
                        Free Consultation
                    </button>
                </div>

                {/* Mobile & Tablet Nav Toggle */}
                <button
                    type="button"
                    aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={isOpen}
                    className="lg:hidden text-gray-300 hover:text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="lg:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-white/10 py-5 px-6 flex flex-col gap-3.5 shadow-xl max-h-[85vh] overflow-y-auto"
                >
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-base font-medium text-gray-200 hover:text-white py-1"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}

                    <div className="pt-2 border-t border-white/10">
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-2">
                            AI Automation Demos
                        </span>
                        <div className="flex flex-col gap-2 pl-2">
                            {automationLinks.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-sm font-medium text-blue-300 hover:text-white py-1"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="pt-2 border-t border-white/10">
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-2">
                            Industries
                        </span>
                        <div className="flex flex-col gap-2 pl-2">
                            {industryLinks.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-sm font-medium text-blue-300 hover:text-white py-1"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => {
                            setIsOpen(false);
                            window.dispatchEvent(new CustomEvent("open-lead-form", { detail: "Navbar (Mobile)" }));
                        }}
                        className="px-6 py-3 bg-primary text-center hover:bg-primary/90 text-white font-semibold rounded-lg mt-2 shadow-[0_0_15px_rgba(37,99,235,0.4)]"
                    >
                        Free Consultation
                    </button>
                </motion.div>
            )}
        </motion.nav>
    );
}

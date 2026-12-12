"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";

const automationLinks = [
    { name: "AI Automation Demo Centre", href: "/ai-automation" },
    { name: "Real Estate AI Demo", href: "/ai-automation/real-estate-ai" },
    { name: "Healthcare AI Demo", href: "/ai-automation/healthcare-ai" },
    { name: "Education AI Demo", href: "/ai-automation/education-ai" },
    { name: "SMB Process Automation", href: "/services#ai-automation" },
];

const industryLinks = [
    { name: "Real Estate Growth", href: "/real-estate-growth" },
    { name: "Healthcare Growth", href: "/healthcare-growth" },
    { name: "Education Growth", href: "/education-growth" },
];

export default function Navbar() {
    const pathname = usePathname();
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

    const isActive = (href: string) =>
        pathname === href || (href !== "/" && pathname?.startsWith(href + "/"));

    const linkClass = (href: string) =>
        `text-xs xl:text-sm font-medium transition-colors whitespace-nowrap relative py-1 ${
            isActive(href) ? "text-white font-semibold" : "text-gray-300 hover:text-white"
        }`;

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${
                isScrolled
                    ? "bg-background/95 backdrop-blur-md border-b border-white/10 py-3.5"
                    : "bg-background/85 backdrop-blur-sm border-b border-white/5 py-4"
            }`}
        >
            <div className="container mx-auto px-5 md:px-10 max-w-7xl flex items-center justify-between gap-4">
                <Link
                    href="/"
                    className="text-xl xl:text-2xl font-heading font-bold tracking-tight text-white flex items-center gap-2 shrink-0"
                >
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                        <div className="w-2.5 h-2.5 bg-white rounded-full" />
                    </div>
                    <span>
                        Scalix<span className="text-gray-400">Labs</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center gap-4">
                    <div className="flex items-center gap-3.5 xl:gap-5 px-4 xl:px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03]">
                        <Link href="/services" className={linkClass("/services")}>
                            Services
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
                                className={`flex items-center gap-1 whitespace-nowrap text-xs xl:text-sm font-medium transition-colors ${
                                    isActive("/ai-automation")
                                        ? "text-white font-semibold"
                                        : "text-gray-300 hover:text-white"
                                }`}
                            >
                                <span>AI Automation</span>
                                <ChevronDown
                                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                        automationOpen ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {automationOpen && (
                                <div className="absolute top-full left-0 pt-3 w-64 z-50">
                                    <div className="rounded-xl bg-[#0B1426] border border-white/15 shadow-2xl p-2 space-y-1">
                                        {automationLinks.map((item) => (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() => setAutomationOpen(false)}
                                                className="block px-3.5 py-2 rounded-lg text-xs xl:text-sm text-gray-300 hover:text-white hover:bg-white/[0.07] transition-colors"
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
                                className="flex items-center gap-1 text-xs xl:text-sm font-medium text-gray-300 hover:text-white transition-colors whitespace-nowrap"
                            >
                                <span>Industries</span>
                                <ChevronDown
                                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                        industriesOpen ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {industriesOpen && (
                                <div className="absolute top-full left-0 pt-3 w-56 z-50">
                                    <div className="rounded-xl bg-[#0B1426] border border-white/15 shadow-2xl p-2 space-y-1">
                                        {industryLinks.map((item) => (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() => setIndustriesOpen(false)}
                                                className="block px-3.5 py-2 rounded-lg text-xs xl:text-sm text-gray-300 hover:text-white hover:bg-white/[0.07] transition-colors"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <Link href="/work" className={linkClass("/work")}>
                            Work
                        </Link>
                        <Link href="/packages" className={linkClass("/packages")}>
                            Packages
                        </Link>
                        <Link href="/about" className={linkClass("/about")}>
                            About
                        </Link>
                        <Link href="/blog" className={linkClass("/blog")}>
                            Blog
                        </Link>
                        <Link href="/careers" className={linkClass("/careers")}>
                            Careers
                        </Link>
                        <Link href="/contact" className={linkClass("/contact")}>
                            Contact
                        </Link>
                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            window.dispatchEvent(
                                new CustomEvent("open-lead-form", { detail: "Navbar" })
                            )
                        }
                        className="px-4 xl:px-5 py-2.5 bg-primary hover:bg-blue-700 text-white text-xs xl:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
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
                <div className="lg:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-white/10 py-5 px-6 flex flex-col gap-3 shadow-xl max-h-[85vh] overflow-y-auto">
                    <div className="grid grid-cols-2 gap-2">
                        <Link href="/" onClick={() => setIsOpen(false)} className="text-sm font-medium text-gray-200 hover:text-white py-1.5">
                            Home
                        </Link>
                        <Link href="/services" onClick={() => setIsOpen(false)} className="text-sm font-medium text-gray-200 hover:text-white py-1.5">
                            Services
                        </Link>
                        <Link href="/work" onClick={() => setIsOpen(false)} className="text-sm font-medium text-gray-200 hover:text-white py-1.5">
                            Our Work
                        </Link>
                        <Link href="/packages" onClick={() => setIsOpen(false)} className="text-sm font-medium text-gray-200 hover:text-white py-1.5">
                            Packages
                        </Link>
                        <Link href="/about" onClick={() => setIsOpen(false)} className="text-sm font-medium text-gray-200 hover:text-white py-1.5">
                            About &amp; FAQs
                        </Link>
                        <Link href="/blog" onClick={() => setIsOpen(false)} className="text-sm font-medium text-gray-200 hover:text-white py-1.5">
                            Blog
                        </Link>
                        <Link href="/careers" onClick={() => setIsOpen(false)} className="text-sm font-medium text-gray-200 hover:text-white py-1.5">
                            Careers
                        </Link>
                        <Link href="/contact" onClick={() => setIsOpen(false)} className="text-sm font-medium text-gray-200 hover:text-white py-1.5">
                            Contact
                        </Link>
                    </div>

                    <div className="pt-2 border-t border-white/10">
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-2">
                            AI Automation Demos
                        </span>
                        <div className="flex flex-col gap-1.5 pl-2">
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
                        <div className="flex flex-col gap-1.5 pl-2">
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
                            window.dispatchEvent(
                                new CustomEvent("open-lead-form", { detail: "Navbar (Mobile)" })
                            );
                        }}
                        className="px-6 py-3 bg-primary text-center hover:bg-blue-700 text-white font-semibold rounded-lg mt-2"
                    >
                        Free Consultation
                    </button>
                </div>
            )}
        </nav>
    );
}

"use client";

import Link from "next/link";
import { Twitter, Linkedin, Instagram, Youtube, Facebook, BookOpen, Hash } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-white/5 bg-[#080d1a] pt-20 pb-10 relative overflow-hidden">
            {/* Subtle background glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 mb-16">
                    <div className="sm:col-span-2 lg:col-span-2">
                        <Link href="/" className="text-2xl font-heading font-bold tracking-tight text-white flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-lg bg-primary shadow-[0_0_15px_rgba(37,99,235,0.5)] flex items-center justify-center">
                                <div className="w-3 h-3 bg-white rounded-full" />
                            </div>
                            Scalix<span className="text-gray-400">Labs</span>
                        </Link>
                        <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
                            We build conversion-focused websites, custom software, and AI automation systems for small and medium businesses engineered to rank, automate, and scale.
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                            {/* 1. LinkedIn */}
                            <Link href="https://www.linkedin.com/company/scalixlabs/" target="_blank" rel="noopener noreferrer" aria-label="Scalix Labs on LinkedIn" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-[#0A66C2] hover:bg-white/5 hover:border-[#0A66C2]/50 transition-all hover:scale-110" title="LinkedIn">
                                <Linkedin className="w-5 h-5" />
                            </Link>
                            {/* 2. YouTube */}
                            <Link href="https://www.youtube.com/@Scalix_Labs" target="_blank" rel="noopener noreferrer" aria-label="Scalix Labs on YouTube" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-[#FF0000] hover:bg-white/5 hover:border-[#FF0000]/50 transition-all hover:scale-110" title="YouTube">
                                <Youtube className="w-5 h-5" />
                            </Link>
                            {/* 3. X (Twitter) */}
                            <Link href="https://x.com/scalixlabs" target="_blank" rel="noopener noreferrer" aria-label="Scalix Labs on X" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 hover:border-gray-500/50 transition-all hover:scale-110" title="X (Twitter)">
                                <Twitter className="w-5 h-5" />
                            </Link>
                            {/* 4. Medium */}
                            <Link href="https://medium.com/@a.scalixlabs" target="_blank" rel="noopener noreferrer" aria-label="Scalix Labs on Medium" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 hover:border-white/50 transition-all hover:scale-110" title="Medium">
                                <BookOpen className="w-5 h-5" />
                            </Link>
                            {/* 5. Instagram */}
                            <Link href="https://www.instagram.com/scalix_labs/" target="_blank" rel="noopener noreferrer" aria-label="Scalix Labs on Instagram" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-[#E1306C] hover:bg-white/5 hover:border-[#E1306C]/50 transition-all hover:scale-110" title="Instagram">
                                <Instagram className="w-5 h-5" />
                            </Link>
                            {/* 6. Facebook */}
                            <Link href="https://www.facebook.com/ScalixLabs" target="_blank" rel="noopener noreferrer" aria-label="Scalix Labs on Facebook" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-[#1877F2] hover:bg-white/5 hover:border-[#1877F2]/50 transition-all hover:scale-110" title="Facebook">
                                <Facebook className="w-5 h-5" />
                            </Link>
                            {/* 7. Threads */}
                            <Link href="https://www.threads.com/@scalix_labs" target="_blank" rel="noopener noreferrer" aria-label="Scalix Labs on Threads" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 hover:border-gray-500/50 transition-all hover:scale-110" title="Threads">
                                <Hash className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Services</h4>
                        <ul className="space-y-4">
                            <li><Link href="/ai-automation" className="text-gray-400 hover:text-white transition-colors">AI Automation Demo Centre</Link></li>
                            <li><Link href="/#ai-automation" className="text-gray-400 hover:text-white transition-colors">AI Automation (SMBs)</Link></li>
                            <li><Link href="/#services" className="text-gray-400 hover:text-white transition-colors">Web Development</Link></li>
                            <li><Link href="/#services" className="text-gray-400 hover:text-white transition-colors">Custom Software</Link></li>
                            <li><Link href="/#services" className="text-gray-400 hover:text-white transition-colors">SEO, GEO &amp; AIO Growth</Link></li>
                            <li><Link href="/#services" className="text-gray-400 hover:text-white transition-colors">Performance Marketing</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Industries</h4>
                        <ul className="space-y-4">
                            <li><Link href="/real-estate-growth" className="text-gray-400 hover:text-white transition-colors">Real Estate Growth</Link></li>
                            <li><Link href="/healthcare-growth" className="text-gray-400 hover:text-white transition-colors">Healthcare Growth</Link></li>
                            <li><Link href="/education-growth" className="text-gray-400 hover:text-white transition-colors">Education Growth</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Company</h4>
                        <ul className="space-y-4">
                            <li><Link href="/#about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/#work" className="text-gray-400 hover:text-white transition-colors">Selected Work</Link></li>
                            <li><Link href="/blog" className="text-gray-400 hover:text-white transition-colors">Blog &amp; Insights</Link></li>
                            <li><Link href="/careers" className="text-gray-400 hover:text-white transition-colors">Careers</Link></li>
                            <li><Link href="/#packages" className="text-gray-400 hover:text-white transition-colors">Packages</Link></li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => window.dispatchEvent(new CustomEvent("open-lead-form", { detail: "Footer" }))}
                                    className="text-gray-400 hover:text-white transition-colors text-left"
                                >
                                    Book Strategy Call
                                </button>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Legal</h4>
                        <ul className="space-y-4">
                            <li><Link href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms-of-service" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link href="/admin" className="text-gray-400 hover:text-white transition-colors">Admin Portal</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Scalix Labs. All rights reserved.
                    </p>
                    <div className="mt-4 md:mt-0 flex items-center gap-2 text-sm text-gray-500">
                        <span>Designed for Scale</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-growth animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                    </div>
                </div>
            </div>
        </footer>
    );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    LayoutDashboard,
    Users,
    FileText,
    Briefcase,
    Settings,
    LogOut,
    Search,
    Plus,
    Download,
    Trash2,
    ExternalLink,
    MessageCircle,
    Mail,
    X,
    CheckCircle2,
    Lock,
    Eye,
    Edit3,
    RefreshCw,
    Bell
} from "lucide-react";

interface LeadRecord {
    id: string;
    source: string;
    name: string;
    email: string;
    phone: string | null;
    company: string | null;
    website: string | null;
    industry: string | null;
    goal: string | null;
    description: string | null;
    status: string;
    priority: string;
    notes: string | null;
    followUpDate: string | null;
    createdAt: string;
}

interface JobRecord {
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
    isActive: boolean;
    createdAt: string;
}

interface ApplicationRecord {
    id: string;
    jobId: string | null;
    jobTitle: string;
    name: string;
    email: string;
    phone: string;
    experience: string | null;
    portfolioUrl: string | null;
    linkedinUrl: string | null;
    coverNote: string | null;
    status: string;
    notes: string | null;
    createdAt: string;
}

interface BlogRecord {
    id: string;
    title: string;
    slug: string;
    category: string;
    excerpt: string;
    content: string;
    author: string;
    readTime: string;
    coverImage: string | null;
    isPublished: boolean;
    seoTitle: string | null;
    seoDescription: string | null;
    createdAt: string;
}

type AdminTab = "overview" | "crm" | "blog" | "careers" | "tools";

const LEAD_STATUSES = ["New", "Contacted", "Qualified", "Proposal Sent", "Won", "Lost"];
const PRIORITIES = ["Low", "Medium", "High"];
const APP_STATUSES = ["New", "Shortlisted", "Interview", "Hired", "Rejected"];

const statusBadgeStyle: Record<string, string> = {
    New: "bg-blue-500/15 text-blue-300 border-blue-500/30",
    Contacted: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
    Qualified: "bg-purple-500/15 text-purple-300 border-purple-500/30",
    "Proposal Sent": "bg-amber-500/15 text-amber-300 border-amber-500/30",
    Won: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    Lost: "bg-red-500/15 text-red-300 border-red-500/30",
    Shortlisted: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
    Interview: "bg-purple-500/15 text-purple-300 border-purple-500/30",
    Hired: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    Rejected: "bg-red-500/15 text-red-300 border-red-500/30"
};

function sanitizeWhatsAppPhone(phone: string | null): string {
    if (!phone) return "";
    const digits = phone.replace(/[^\d]/g, "");
    if (digits.length === 10) return `91${digits}`;
    return digits;
}

function downloadCsv(filename: string, headers: string[], rows: string[][]) {
    const escapeCell = (val: string) => `"${String(val || "").replace(/"/g, '""')}"`;
    const csv = [headers.map(escapeCell).join(","), ...rows.map((r) => r.map(escapeCell).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

export default function AdminDashboard() {
    const [checkingAuth, setCheckingAuth] = useState(true);
    const [authenticated, setAuthenticated] = useState(false);
    const [passwordInput, setPasswordInput] = useState("");
    const [authError, setAuthError] = useState<string | null>(null);
    const [loggingIn, setLoggingIn] = useState(false);

    const [activeTab, setActiveTab] = useState<AdminTab>("overview");
    const [loadingData, setLoadingData] = useState(false);
    const [toast, setToast] = useState<string | null>(null);

    const [leads, setLeads] = useState<LeadRecord[]>([]);
    const [jobs, setJobs] = useState<JobRecord[]>([]);
    const [applications, setApplications] = useState<ApplicationRecord[]>([]);
    const [blogs, setBlogs] = useState<BlogRecord[]>([]);

    // CRM state
    const [leadSearch, setLeadSearch] = useState("");
    const [leadStatusFilter, setLeadStatusFilter] = useState("All");
    const [leadPriorityFilter, setLeadPriorityFilter] = useState("All");
    const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(null);
    const [showNewLeadModal, setShowNewLeadModal] = useState(false);
    const [newLeadForm, setNewLeadForm] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        industry: "",
        source: "Manual CRM Entry",
        status: "New",
        priority: "Medium",
        notes: ""
    });

    // Blog modal state
    const [editingBlog, setEditingBlog] = useState<Partial<BlogRecord> | null>(null);

    // Job modal state
    const [editingJob, setEditingJob] = useState<Partial<JobRecord> | null>(null);

    // Application drawer state
    const [selectedApp, setSelectedApp] = useState<ApplicationRecord | null>(null);
    const [notifOpen, setNotifOpen] = useState(false);
    const [notificationConfig, setNotificationConfig] = useState<{
        emailConfigured: boolean;
        notifyEmail: string;
        webhookConfigured: boolean;
    }>({ emailConfigured: false, notifyEmail: "contact.scalixlabs@gmail.com", webhookConfigured: false });

    const showToast = (msg: string) => {
        setToast(msg);
        setTimeout(() => setToast(null), 3500);
    };

    const loadOverview = async () => {
        setLoadingData(true);
        try {
            const res = await fetch("/api/admin/overview");
            if (res.status === 401) {
                setAuthenticated(false);
                return;
            }
            const data = await res.json();
            setLeads(data.leads || []);
            setJobs(data.jobs || []);
            setApplications(data.applications || []);
            setBlogs(data.blogs || []);
            if (data.notificationConfig) setNotificationConfig(data.notificationConfig);
        } catch (err) {
            console.error("Failed to fetch admin data:", err);
        } finally {
            setLoadingData(false);
        }
    };

    useEffect(() => {
        (async () => {
            try {
                const res = await fetch("/api/admin/auth");
                const data = await res.json();
                setAuthenticated(Boolean(data.authenticated));
                if (data.authenticated) {
                    await loadOverview();
                }
            } finally {
                setCheckingAuth(false);
            }
        })();
    }, []);

    useEffect(() => {
        if (!authenticated) return;
        const interval = setInterval(() => {
            loadOverview();
        }, 30000);
        return () => clearInterval(interval);
    }, [authenticated]);

    const newLeadsList = useMemo(() => leads.filter((l) => l.status === "New"), [leads]);
    const newAppsList = useMemo(() => applications.filter((a) => a.status === "New"), [applications]);
    const totalNewNotifications = newLeadsList.length + newAppsList.length;

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoggingIn(true);
        setAuthError(null);
        try {
            const res = await fetch("/api/admin/auth", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ password: passwordInput })
            });
            if (!res.ok) {
                const d = await res.json().catch(() => ({}));
                throw new Error(d.error || "Invalid passcode");
            }
            setAuthenticated(true);
            setPasswordInput("");
            await loadOverview();
        } catch (err) {
            setAuthError(err instanceof Error ? err.message : "Login failed");
        } finally {
            setLoggingIn(false);
        }
    };

    const handleLogout = async () => {
        await fetch("/api/admin/auth", { method: "DELETE" });
        setAuthenticated(false);
    };

    const filteredLeads = useMemo(() => {
        const q = leadSearch.toLowerCase().trim();
        return leads.filter((l) => {
            const matchesStatus = leadStatusFilter === "All" || l.status === leadStatusFilter;
            const matchesPriority = leadPriorityFilter === "All" || l.priority === leadPriorityFilter;
            const matchesSearch =
                !q ||
                l.name.toLowerCase().includes(q) ||
                l.email.toLowerCase().includes(q) ||
                (l.company || "").toLowerCase().includes(q) ||
                (l.industry || "").toLowerCase().includes(q) ||
                l.source.toLowerCase().includes(q) ||
                (l.goal || "").toLowerCase().includes(q);
            return matchesStatus && matchesPriority && matchesSearch;
        });
    }, [leads, leadSearch, leadStatusFilter, leadPriorityFilter]);

    const statusCounts = useMemo(() => {
        const counts: Record<string, number> = {};
        LEAD_STATUSES.forEach((s) => (counts[s] = 0));
        leads.forEach((l) => {
            counts[l.status] = (counts[l.status] || 0) + 1;
        });
        return counts;
    }, [leads]);

    const sourceBreakdown = useMemo(() => {
        const map: Record<string, number> = {};
        leads.forEach((l) => {
            const key = l.industry || l.source || "Website";
            map[key] = (map[key] || 0) + 1;
        });
        return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 6);
    }, [leads]);

    // CRM actions
    const handleSaveLead = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedLead) return;
        const res = await fetch(`/api/admin/leads/${selectedLead.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                status: selectedLead.status,
                priority: selectedLead.priority,
                notes: selectedLead.notes,
                followUpDate: selectedLead.followUpDate
            })
        });
        if (res.ok) {
            const { lead } = await res.json();
            setLeads((prev) => prev.map((l) => (l.id === lead.id ? lead : l)));
            setSelectedLead(lead);
            showToast("Lead updated in CRM");
        }
    };

    const handleCreateLead = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await fetch("/api/admin/leads", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newLeadForm)
        });
        if (res.ok) {
            const { lead } = await res.json();
            setLeads((prev) => [lead, ...prev]);
            setShowNewLeadModal(false);
            setNewLeadForm({
                name: "",
                email: "",
                phone: "",
                company: "",
                industry: "",
                source: "Manual CRM Entry",
                status: "New",
                priority: "Medium",
                notes: ""
            });
            showToast("New lead added to CRM");
        }
    };

    const handleDeleteLead = async (id: string) => {
        if (!confirm("Delete this lead permanently?")) return;
        const res = await fetch(`/api/admin/leads/${id}`, { method: "DELETE" });
        if (res.ok) {
            setLeads((prev) => prev.filter((l) => l.id !== id));
            setSelectedLead(null);
            showToast("Lead removed");
        }
    };

    // Blog actions
    const handleSaveBlog = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingBlog) return;
        const isEdit = Boolean(editingBlog.id);
        const res = await fetch(
            isEdit ? `/api/admin/blogs/${editingBlog.id}` : "/api/admin/blogs",
            {
                method: isEdit ? "PATCH" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(editingBlog)
            }
        );
        if (res.ok) {
            const { post } = await res.json();
            if (isEdit) {
                setBlogs((prev) => prev.map((b) => (b.id === post.id ? post : b)));
                showToast("Blog article updated");
            } else {
                setBlogs((prev) => [post, ...prev]);
                showToast("Blog article published");
            }
            setEditingBlog(null);
        }
    };

    const handleToggleBlogPublished = async (post: BlogRecord) => {
        const res = await fetch(`/api/admin/blogs/${post.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ isPublished: !post.isPublished })
        });
        if (res.ok) {
            const { post: updated } = await res.json();
            setBlogs((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
            showToast(updated.isPublished ? "Article published" : "Moved to draft");
        }
    };

    const handleDeleteBlog = async (id: string) => {
        if (!confirm("Delete this blog article?")) return;
        const res = await fetch(`/api/admin/blogs/${id}`, { method: "DELETE" });
        if (res.ok) {
            setBlogs((prev) => prev.filter((b) => b.id !== id));
            showToast("Blog article deleted");
        }
    };

    // Job actions
    const handleSaveJob = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingJob) return;
        const isEdit = Boolean(editingJob.id);
        const res = await fetch(
            isEdit ? `/api/admin/jobs/${editingJob.id}` : "/api/admin/jobs",
            {
                method: isEdit ? "PATCH" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(editingJob)
            }
        );
        if (res.ok) {
            const { job } = await res.json();
            if (isEdit) {
                setJobs((prev) => prev.map((j) => (j.id === job.id ? job : j)));
                showToast("Job opening updated");
            } else {
                setJobs((prev) => [job, ...prev]);
                showToast("Job opening added");
            }
            setEditingJob(null);
        }
    };

    const handleToggleJobActive = async (job: JobRecord) => {
        const res = await fetch(`/api/admin/jobs/${job.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ isActive: !job.isActive })
        });
        if (res.ok) {
            const { job: updated } = await res.json();
            setJobs((prev) => prev.map((j) => (j.id === updated.id ? updated : j)));
            showToast(updated.isActive ? "Role activated" : "Role paused");
        }
    };

    const handleDeleteJob = async (id: string) => {
        if (!confirm("Delete this job opening?")) return;
        const res = await fetch(`/api/admin/jobs/${id}`, { method: "DELETE" });
        if (res.ok) {
            setJobs((prev) => prev.filter((j) => j.id !== id));
            showToast("Job opening deleted");
        }
    };

    // Application actions
    const handleSaveApplication = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedApp) return;
        const res = await fetch(`/api/admin/applications/${selectedApp.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                status: selectedApp.status,
                notes: selectedApp.notes
            })
        });
        if (res.ok) {
            const { application } = await res.json();
            setApplications((prev) => prev.map((a) => (a.id === application.id ? application : a)));
            setSelectedApp(application);
            showToast("Candidate status updated");
        }
    };

    const handleDeleteApplication = async (id: string) => {
        if (!confirm("Delete this application?")) return;
        const res = await fetch(`/api/admin/applications/${id}`, { method: "DELETE" });
        if (res.ok) {
            setApplications((prev) => prev.filter((a) => a.id !== id));
            setSelectedApp(null);
            showToast("Application deleted");
        }
    };

    if (checkingAuth) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center text-gray-400">
                Loading Scalix Labs Workspace...
            </div>
        );
    }

    if (!authenticated) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center px-6 relative overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/15 blur-[140px] rounded-full pointer-events-none" />
                <div className="w-full max-w-md rounded-3xl bg-[#070D1B] border border-white/10 p-8 sm:p-10 shadow-2xl relative z-10">
                    <div className="flex items-center gap-2.5 mb-8">
                        <div className="w-9 h-9 rounded-xl bg-primary shadow-[0_0_15px_rgba(37,99,235,0.5)] flex items-center justify-center">
                            <Lock className="w-4 h-4 text-white" />
                        </div>
                        <div>
                            <h1 className="text-xl font-heading font-bold text-white">
                                Scalix Labs Admin
                            </h1>
                            <p className="text-xs text-gray-400">CRM, Blog CMS &amp; Careers Portal</p>
                        </div>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">
                        {authError && (
                            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
                                {authError}
                            </div>
                        )}
                        <div className="space-y-1.5">
                            <label htmlFor="admin-passcode" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Admin Passcode
                            </label>
                            <input
                                id="admin-passcode"
                                type="password"
                                required
                                value={passwordInput}
                                onChange={(e) => setPasswordInput(e.target.value)}
                                placeholder="Enter admin passcode"
                                className="w-full glass-input bg-white/[0.03] text-white px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-primary/60"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loggingIn}
                            className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-sm transition-all shadow-[0_0_20px_rgba(37,99,235,0.35)]"
                        >
                            {loggingIn ? "Verifying..." : "Sign In to Admin Panel"}
                        </button>
                    </form>

                    <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between text-xs text-gray-500">
                        <Link href="/" className="hover:text-white transition-colors">
                            ← Back to Website
                        </Link>
                        <span>Configure via ADMIN_PASSWORD</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050A15] text-white flex flex-col lg:flex-row">
            {/* Toast */}
            {toast && (
                <div className="fixed bottom-6 right-6 z-[120] px-5 py-3 rounded-xl bg-emerald-600 text-white text-sm font-semibold shadow-2xl flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{toast}</span>
                </div>
            )}

            {/* Sidebar */}
            <aside className="w-full lg:w-64 shrink-0 bg-[#080F20] border-b lg:border-b-0 lg:border-r border-white/10 p-5 flex flex-col justify-between">
                <div>
                    <div className="flex items-center justify-between lg:mb-8">
                        <Link href="/" className="flex items-center gap-2 text-lg font-heading font-bold">
                            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                                <div className="w-2.5 h-2.5 bg-white rounded-full" />
                            </div>
                            <span>
                                Scalix<span className="text-gray-400">Admin</span>
                            </span>
                        </Link>
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="lg:hidden text-xs text-gray-400 hover:text-white flex items-center gap-1"
                        >
                            <LogOut className="w-4 h-4" /> Logout
                        </button>
                    </div>

                    <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pt-4 lg:pt-0">
                        {[
                            { id: "overview" as AdminTab, label: "Overview", icon: LayoutDashboard },
                            { id: "crm" as AdminTab, label: `CRM Leads (${leads.length})`, icon: Users },
                            { id: "blog" as AdminTab, label: `Blog CMS (${blogs.length})`, icon: FileText },
                            {
                                id: "careers" as AdminTab,
                                label: `Careers (${applications.length})`,
                                icon: Briefcase
                            },
                            { id: "tools" as AdminTab, label: "SEO & Settings", icon: Settings }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                                    activeTab === tab.id
                                        ? "bg-primary text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]"
                                        : "text-gray-400 hover:text-white hover:bg-white/[0.04]"
                                }`}
                            >
                                <tab.icon className="w-4 h-4 shrink-0" />
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="hidden lg:flex flex-col gap-2 pt-6 border-t border-white/10">
                    <Link
                        href="/"
                        className="px-4 py-2.5 rounded-xl text-xs font-medium text-gray-400 hover:text-white hover:bg-white/[0.04] flex items-center justify-between"
                    >
                        <span>View Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="px-4 py-2.5 rounded-xl text-xs font-medium text-red-400 hover:bg-red-500/10 flex items-center gap-2 text-left"
                    >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 md:p-10 max-w-7xl w-full mx-auto overflow-x-hidden">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-heading font-bold text-white capitalize">
                            {activeTab === "crm"
                                ? "CRM Lead Pipeline"
                                : activeTab === "blog"
                                ? "Blog & Insights CMS"
                                : activeTab === "careers"
                                ? "Careers & Applicant Tracking"
                                : activeTab === "tools"
                                ? "SEO, GEO & System Shortcuts"
                                : "Executive Overview"}
                        </h1>
                        <p className="text-xs sm:text-sm text-gray-400">
                            Manage enquiries, publish SEO/GEO blog articles, and review candidate applications.
                        </p>
                    </div>
                    <div className="flex items-center gap-3 relative">
                        <div className="relative">
                            <button
                                type="button"
                                aria-label="View notifications"
                                onClick={() => setNotifOpen((prev) => !prev)}
                                className="relative p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-gray-200 transition-colors"
                            >
                                <Bell className="w-4 h-4" />
                                {totalNewNotifications > 0 && (
                                    <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-growth text-[11px] font-bold text-white flex items-center justify-center shadow-lg">
                                        {totalNewNotifications}
                                    </span>
                                )}
                            </button>

                            {notifOpen && (
                                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-[#080F20] border border-white/15 shadow-2xl p-4 z-50">
                                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                                        <span className="text-xs font-bold uppercase tracking-wider text-white">
                                            New Alerts ({totalNewNotifications})
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => setNotifOpen(false)}
                                            className="text-gray-400 hover:text-white"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                    {totalNewNotifications === 0 ? (
                                        <p className="text-xs text-gray-400 py-4 text-center">
                                            All website leads and applications have been reviewed.
                                        </p>
                                    ) : (
                                        <div className="space-y-2 max-h-72 overflow-y-auto">
                                            {newLeadsList.slice(0, 6).map((lead) => (
                                                <button
                                                    key={lead.id}
                                                    type="button"
                                                    onClick={() => {
                                                        setNotifOpen(false);
                                                        setActiveTab("crm");
                                                        setSelectedLead(lead);
                                                    }}
                                                    className="w-full text-left p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 transition-colors"
                                                >
                                                    <div className="flex items-center justify-between gap-2 mb-1">
                                                        <span className="text-xs font-semibold text-blue-300 truncate">
                                                            Lead • {lead.source}
                                                        </span>
                                                        <span className="w-2 h-2 rounded-full bg-growth shrink-0" />
                                                    </div>
                                                    <p className="text-sm font-semibold text-white">{lead.name}</p>
                                                    <p className="text-xs text-gray-400 truncate">{lead.email}</p>
                                                </button>
                                            ))}
                                            {newAppsList.slice(0, 4).map((app) => (
                                                <button
                                                    key={app.id}
                                                    type="button"
                                                    onClick={() => {
                                                        setNotifOpen(false);
                                                        setActiveTab("careers");
                                                        setSelectedApp(app);
                                                    }}
                                                    className="w-full text-left p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 transition-colors"
                                                >
                                                    <div className="flex items-center justify-between gap-2 mb-1">
                                                        <span className="text-xs font-semibold text-emerald-300 truncate">
                                                            Career • {app.jobTitle}
                                                        </span>
                                                        <span className="w-2 h-2 rounded-full bg-growth shrink-0" />
                                                    </div>
                                                    <p className="text-sm font-semibold text-white">{app.name}</p>
                                                    <p className="text-xs text-gray-400 truncate">{app.email}</p>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        <button
                            type="button"
                            onClick={loadOverview}
                            disabled={loadingData}
                            className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-semibold text-gray-200 inline-flex items-center gap-2"
                        >
                            <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? "animate-spin" : ""}`} />
                            <span>Refresh</span>
                        </button>
                    </div>
                </div>

                {/* OVERVIEW TAB */}
                {activeTab === "overview" && (
                    <div className="space-y-8">
                        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                            {[
                                { label: "Total Leads", value: leads.length, accent: "text-blue-400" },
                                {
                                    label: "Qualified / Won",
                                    value: (statusCounts["Qualified"] || 0) + (statusCounts["Won"] || 0),
                                    accent: "text-emerald-400"
                                },
                                {
                                    label: "Active Roles",
                                    value: jobs.filter((j) => j.isActive).length,
                                    accent: "text-cyan-400"
                                },
                                { label: "Applications", value: applications.length, accent: "text-purple-400" },
                                {
                                    label: "Published Blogs",
                                    value: blogs.filter((b) => b.isPublished).length,
                                    accent: "text-amber-400"
                                }
                            ].map((kpi, i) => (
                                <div
                                    key={i}
                                    className="rounded-2xl bg-[#0B1426] border border-white/10 p-5"
                                >
                                    <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">
                                        {kpi.label}
                                    </p>
                                    <p className={`text-3xl font-heading font-bold ${kpi.accent}`}>
                                        {kpi.value}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Pipeline Stages */}
                            <div className="rounded-2xl bg-[#0B1426] border border-white/10 p-6">
                                <h2 className="text-base font-heading font-bold text-white mb-5">
                                    CRM Pipeline Stages
                                </h2>
                                <div className="space-y-3">
                                    {LEAD_STATUSES.map((status) => {
                                        const count = statusCounts[status] || 0;
                                        const pct = leads.length ? Math.round((count / leads.length) * 100) : 0;
                                        return (
                                            <div key={status} className="space-y-1.5">
                                                <div className="flex justify-between text-xs">
                                                    <span className="text-gray-300 font-medium">{status}</span>
                                                    <span className="text-gray-400">
                                                        {count} ({pct}%)
                                                    </span>
                                                </div>
                                                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                                                    <div
                                                        className="h-full bg-primary rounded-full"
                                                        style={{ width: `${pct}%` }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Sources / Industries */}
                            <div className="rounded-2xl bg-[#0B1426] border border-white/10 p-6">
                                <h2 className="text-base font-heading font-bold text-white mb-5">
                                    Top Lead Sources &amp; Industries
                                </h2>
                                {sourceBreakdown.length === 0 ? (
                                    <p className="text-sm text-gray-500">No leads captured yet.</p>
                                ) : (
                                    <div className="space-y-3">
                                        {sourceBreakdown.map(([source, count]) => (
                                            <div
                                                key={source}
                                                className="flex items-center justify-between p-3 rounded-xl bg-white/[0.025] border border-white/5"
                                            >
                                                <span className="text-sm text-gray-200 truncate pr-4">
                                                    {source}
                                                </span>
                                                <span className="px-3 py-1 rounded-full bg-primary/15 text-blue-300 text-xs font-bold">
                                                    {count}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* CRM TAB */}
                {activeTab === "crm" && (
                    <div className="space-y-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex flex-wrap items-center gap-3 flex-1">
                                <div className="relative flex-1 min-w-[220px]">
                                    <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="text"
                                        value={leadSearch}
                                        onChange={(e) => setLeadSearch(e.target.value)}
                                        placeholder="Search name, email, company, source..."
                                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0B1426] border border-white/10 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-primary/60"
                                    />
                                </div>
                                <select
                                    value={leadStatusFilter}
                                    onChange={(e) => setLeadStatusFilter(e.target.value)}
                                    className="px-3.5 py-2.5 rounded-xl bg-[#0B1426] border border-white/10 text-sm text-white"
                                >
                                    <option value="All">All Statuses</option>
                                    {LEAD_STATUSES.map((s) => (
                                        <option key={s} value={s}>
                                            {s}
                                        </option>
                                    ))}
                                </select>
                                <select
                                    value={leadPriorityFilter}
                                    onChange={(e) => setLeadPriorityFilter(e.target.value)}
                                    className="px-3.5 py-2.5 rounded-xl bg-[#0B1426] border border-white/10 text-sm text-white"
                                >
                                    <option value="All">All Priorities</option>
                                    {PRIORITIES.map((p) => (
                                        <option key={p} value={p}>
                                            {p}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() =>
                                        downloadCsv(
                                            "scalix-crm-leads.csv",
                                            [
                                                "Name",
                                                "Email",
                                                "Phone",
                                                "Company",
                                                "Industry",
                                                "Source",
                                                "Status",
                                                "Priority",
                                                "Goal",
                                                "Notes",
                                                "Created"
                                            ],
                                            filteredLeads.map((l) => [
                                                l.name,
                                                l.email,
                                                l.phone || "",
                                                l.company || "",
                                                l.industry || "",
                                                l.source,
                                                l.status,
                                                l.priority,
                                                l.goal || "",
                                                l.notes || "",
                                                l.createdAt
                                            ])
                                        )
                                    }
                                    className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-semibold text-gray-200 inline-flex items-center gap-2"
                                >
                                    <Download className="w-4 h-4" /> Export CSV
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowNewLeadModal(true)}
                                    className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                                >
                                    <Plus className="w-4 h-4" /> Add Lead
                                </button>
                            </div>
                        </div>

                        <div className="rounded-2xl bg-[#0B1426] border border-white/10 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-gray-400 bg-white/[0.02]">
                                            <th className="py-3.5 px-5">Lead</th>
                                            <th className="py-3.5 px-4">Company / Industry</th>
                                            <th className="py-3.5 px-4">Source</th>
                                            <th className="py-3.5 px-4">Status</th>
                                            <th className="py-3.5 px-4">Priority</th>
                                            <th className="py-3.5 px-5 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5 text-sm">
                                        {filteredLeads.length === 0 ? (
                                            <tr>
                                                <td colSpan={6} className="py-12 text-center text-gray-500">
                                                    No leads match your current filter.
                                                </td>
                                            </tr>
                                        ) : (
                                            filteredLeads.map((lead) => (
                                                <tr
                                                    key={lead.id}
                                                    className="hover:bg-white/[0.02] transition-colors"
                                                >
                                                    <td className="py-4 px-5">
                                                        <p className="font-semibold text-white">{lead.name}</p>
                                                        <p className="text-xs text-gray-400">{lead.email}</p>
                                                        {lead.phone && (
                                                            <p className="text-xs text-gray-500">{lead.phone}</p>
                                                        )}
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <p className="text-gray-200">{lead.company || "—"}</p>
                                                        <p className="text-xs text-gray-500">
                                                            {lead.industry || "General"}
                                                        </p>
                                                    </td>
                                                    <td className="py-4 px-4 text-xs text-gray-300">
                                                        {lead.source}
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <span
                                                            className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                                                                statusBadgeStyle[lead.status] ||
                                                                "bg-white/10 text-gray-300 border-white/15"
                                                            }`}
                                                        >
                                                            {lead.status}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4 text-xs text-gray-300">
                                                        {lead.priority}
                                                    </td>
                                                    <td className="py-4 px-5 text-right">
                                                        <button
                                                            type="button"
                                                            onClick={() => setSelectedLead(lead)}
                                                            className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-primary/20 border border-white/10 text-xs font-semibold text-white transition-colors"
                                                        >
                                                            Manage
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {/* BLOG CMS TAB */}
                {activeTab === "blog" && (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <p className="text-sm text-gray-400">
                                Published articles automatically appear on{" "}
                                <Link href="/blog" target="_blank" className="text-blue-300 hover:underline">
                                    /blog
                                </Link>{" "}
                                with Article schema &amp; SEO metadata.
                            </p>
                            <button
                                type="button"
                                onClick={() =>
                                    setEditingBlog({
                                        title: "",
                                        slug: "",
                                        category: "AI Automation",
                                        excerpt: "",
                                        content: "",
                                        author: "Scalix Labs Team",
                                        readTime: "4 min read",
                                        coverImage: "/images/education-growth.jpg",
                                        isPublished: true,
                                        seoTitle: "",
                                        seoDescription: ""
                                    })
                                }
                                className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-xs font-semibold inline-flex items-center gap-2"
                            >
                                <Plus className="w-4 h-4" /> New Blog Post
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {blogs.map((post) => (
                                <div
                                    key={post.id}
                                    className="rounded-2xl bg-[#0B1426] border border-white/10 p-6 flex flex-col justify-between gap-4"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-3">
                                            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/15 text-blue-300 border border-primary/30">
                                                {post.category}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => handleToggleBlogPublished(post)}
                                                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                                                    post.isPublished
                                                        ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                                                        : "bg-gray-500/15 text-gray-300 border-gray-500/30"
                                                }`}
                                            >
                                                {post.isPublished ? "Published" : "Draft"}
                                            </button>
                                        </div>
                                        <h3 className="text-lg font-heading font-bold text-white mb-2">
                                            {post.title}
                                        </h3>
                                        <p className="text-xs text-gray-400 line-clamp-2 mb-2">
                                            {post.excerpt}
                                        </p>
                                        <p className="text-[11px] font-mono text-gray-500">
                                            /blog/{post.slug} • {post.readTime}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                        <Link
                                            href={`/blog/${post.slug}`}
                                            target="_blank"
                                            className="text-xs text-blue-300 hover:underline inline-flex items-center gap-1"
                                        >
                                            <Eye className="w-3.5 h-3.5" /> View
                                        </Link>
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => setEditingBlog(post)}
                                                className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium inline-flex items-center gap-1"
                                            >
                                                <Edit3 className="w-3.5 h-3.5" /> Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDeleteBlog(post.id)}
                                                aria-label="Delete blog post"
                                                className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* CAREERS & ATS TAB */}
                {activeTab === "careers" && (
                    <div className="space-y-10">
                        {/* Job Openings */}
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-heading font-bold text-white">
                                    Open Positions ({jobs.length})
                                </h2>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setEditingJob({
                                            title: "",
                                            department: "Engineering",
                                            location: "Bengaluru / Hybrid",
                                            type: "Full-Time",
                                            experience: "1–3 Years",
                                            summary: "",
                                            responsibilities: "",
                                            requirements: "",
                                            isActive: true
                                        })
                                    }
                                    className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                                >
                                    <Plus className="w-4 h-4" /> Add Job Opening
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {jobs.map((job) => (
                                    <div
                                        key={job.id}
                                        className="rounded-2xl bg-[#0B1426] border border-white/10 p-5 flex flex-col justify-between gap-4"
                                    >
                                        <div>
                                            <div className="flex items-center justify-between gap-2 mb-2">
                                                <span className="text-xs font-semibold text-blue-300">
                                                    {job.department} • {job.location}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleToggleJobActive(job)}
                                                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                                                        job.isActive
                                                            ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                                                            : "bg-gray-500/15 text-gray-300 border-gray-500/30"
                                                    }`}
                                                >
                                                    {job.isActive ? "Active" : "Paused"}
                                                </button>
                                            </div>
                                            <h3 className="text-base font-bold text-white mb-1">
                                                {job.title}
                                            </h3>
                                            <p className="text-xs text-gray-400 line-clamp-2">
                                                {job.summary}
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/5">
                                            <button
                                                type="button"
                                                onClick={() => setEditingJob(job)}
                                                className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDeleteJob(job.id)}
                                                aria-label="Delete job opening"
                                                className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Candidate Applications */}
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-heading font-bold text-white">
                                    Candidate Applications ({applications.length})
                                </h2>
                                <button
                                    type="button"
                                    onClick={() =>
                                        downloadCsv(
                                            "scalix-job-applications.csv",
                                            [
                                                "Name",
                                                "Role",
                                                "Email",
                                                "Phone",
                                                "Experience",
                                                "Portfolio",
                                                "LinkedIn",
                                                "Status",
                                                "Applied"
                                            ],
                                            applications.map((a) => [
                                                a.name,
                                                a.jobTitle,
                                                a.email,
                                                a.phone,
                                                a.experience || "",
                                                a.portfolioUrl || "",
                                                a.linkedinUrl || "",
                                                a.status,
                                                a.createdAt
                                            ])
                                        )
                                    }
                                    className="px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-semibold text-gray-200 inline-flex items-center gap-1.5"
                                >
                                    <Download className="w-3.5 h-3.5" /> Export Candidates
                                </button>
                            </div>

                            <div className="rounded-2xl bg-[#0B1426] border border-white/10 overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-gray-400 bg-white/[0.02]">
                                                <th className="py-3.5 px-5">Candidate</th>
                                                <th className="py-3.5 px-4">Role</th>
                                                <th className="py-3.5 px-4">Experience</th>
                                                <th className="py-3.5 px-4">Status</th>
                                                <th className="py-3.5 px-5 text-right">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5 text-sm">
                                            {applications.length === 0 ? (
                                                <tr>
                                                    <td colSpan={5} className="py-10 text-center text-gray-500">
                                                        No job applications submitted yet.
                                                    </td>
                                                </tr>
                                            ) : (
                                                applications.map((app) => (
                                                    <tr key={app.id} className="hover:bg-white/[0.02]">
                                                        <td className="py-4 px-5">
                                                            <p className="font-semibold text-white">{app.name}</p>
                                                            <p className="text-xs text-gray-400">{app.email}</p>
                                                        </td>
                                                        <td className="py-4 px-4 text-gray-200">{app.jobTitle}</td>
                                                        <td className="py-4 px-4 text-xs text-gray-400">
                                                            {app.experience || "—"}
                                                        </td>
                                                        <td className="py-4 px-4">
                                                            <span
                                                                className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                                                                    statusBadgeStyle[app.status] ||
                                                                    "bg-white/10 text-gray-300 border-white/15"
                                                                }`}
                                                            >
                                                                {app.status}
                                                            </span>
                                                        </td>
                                                        <td className="py-4 px-5 text-right">
                                                            <button
                                                                type="button"
                                                                onClick={() => setSelectedApp(app)}
                                                                className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-primary/20 border border-white/10 text-xs font-semibold"
                                                            >
                                                                Review
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* TOOLS & SETTINGS TAB */}
                {activeTab === "tools" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-2xl bg-[#0B1426] border border-white/10 p-6 space-y-4">
                            <h2 className="text-lg font-heading font-bold text-white">
                                Live Routes &amp; SEO/GEO/AIO Files
                            </h2>
                            <div className="space-y-2.5 text-sm">
                                {[
                                    { label: "Real Estate Growth", href: "/real-estate-growth" },
                                    { label: "Healthcare Growth", href: "/healthcare-growth" },
                                    { label: "Education Growth", href: "/education-growth" },
                                    { label: "Careers Page", href: "/careers" },
                                    { label: "Blog & Insights", href: "/blog" },
                                    { label: "XML Sitemap", href: "/sitemap.xml" },
                                    { label: "AI Discovery (llms.txt)", href: "/llms.txt" },
                                    { label: "AI Discovery Full (llms-full.txt)", href: "/llms-full.txt" },
                                    { label: "Robots Directives (robots.txt)", href: "/robots.txt" }
                                ].map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        target="_blank"
                                        className="flex items-center justify-between p-3 rounded-xl bg-white/[0.025] border border-white/5 hover:border-primary/40 transition-colors"
                                    >
                                        <span className="text-gray-200">{item.label}</span>
                                        <ExternalLink className="w-4 h-4 text-gray-500" />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-2xl bg-[#0B1426] border border-white/10 p-6 space-y-4">
                            <h2 className="text-lg font-heading font-bold text-white">
                                Production Configuration Checklist
                            </h2>
                            <ul className="space-y-3 text-sm text-gray-300 leading-relaxed">
                                <li className="p-3.5 rounded-xl bg-white/[0.025] border border-white/5">
                                    <strong className="text-white block mb-1">1. Admin Passcode (ADMIN_PASSWORD)</strong>
                                    Set <code className="text-cyan-300">ADMIN_PASSWORD</code> and{" "}
                                    <code className="text-cyan-300">ADMIN_SESSION_SECRET</code> in your Vercel / server environment variables to customize your login passcode.
                                </li>
                                <li className="p-3.5 rounded-xl bg-white/[0.025] border border-white/5">
                                    <strong className="text-white block mb-1">2. Persistent Cloud Database (DATABASE_URL)</strong>
                                    Local mode writes to <code className="text-cyan-300">dev.db</code>. For persistent CRM, Blog, and Careers data on Vercel serverless deployments, configure a Turso LibSQL URL in <code className="text-cyan-300">DATABASE_URL</code>.
                                </li>
                                <li className="p-3.5 rounded-xl bg-white/[0.025] border border-white/5">
                                    <div className="flex items-center justify-between gap-2 mb-1">
                                        <strong className="text-white">3. Email Alerts ({notificationConfig.notifyEmail})</strong>
                                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${notificationConfig.emailConfigured ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"}`}>
                                            {notificationConfig.emailConfigured ? "Active" : "Needs Env Vars"}
                                        </span>
                                    </div>
                                    Set <code className="text-cyan-300">EMAIL_USER</code> and <code className="text-cyan-300">EMAIL_APP_PASSWORD</code> (Gmail App Password) to receive instant email alerts on every enquiry and application. Optional: set <code className="text-cyan-300">NOTIFY_WEBHOOK_URL</code> for instant Slack/WhatsApp/n8n alerts ({notificationConfig.webhookConfigured ? "Webhook Active" : "Not Set"}).
                                </li>
                            </ul>
                        </div>
                    </div>
                )}
            </main>

            {/* LEAD DETAIL DRAWER */}
            {selectedLead && (
                <div className="fixed inset-0 z-[110] flex justify-end bg-black/60 backdrop-blur-sm">
                    <div className="w-full max-w-lg bg-[#080F20] border-l border-white/10 h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between">
                        <div>
                            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10 mb-6">
                                <div>
                                    <span className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                                        {selectedLead.source}
                                    </span>
                                    <h2 className="text-2xl font-heading font-bold text-white mt-1">
                                        {selectedLead.name}
                                    </h2>
                                    <p className="text-sm text-gray-400">{selectedLead.company || "Individual / Direct"}</p>
                                </div>
                                <button
                                    type="button"
                                    aria-label="Close lead drawer"
                                    onClick={() => setSelectedLead(null)}
                                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Quick Contact */}
                            <div className="flex flex-wrap gap-3 mb-6">
                                {selectedLead.phone && (
                                    <a
                                        href={`https://wa.me/${sanitizeWhatsAppPhone(selectedLead.phone)}?text=${encodeURIComponent(
                                            `Hi ${selectedLead.name}, thanks for reaching out to Scalix Labs!`
                                        )}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                                    >
                                        <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Follow-Up
                                    </a>
                                )}
                                <a
                                    href={`mailto:${selectedLead.email}?subject=${encodeURIComponent(
                                        "Following up on your Scalix Labs enquiry"
                                    )}`}
                                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                                >
                                    <Mail className="w-3.5 h-3.5" /> Email Lead
                                </a>
                            </div>

                            {/* Captured Metadata */}
                            <div className="space-y-3 rounded-2xl bg-white/[0.025] border border-white/10 p-5 text-sm mb-6">
                                <p>
                                    <span className="text-gray-500">Email:</span>{" "}
                                    <span className="text-gray-200">{selectedLead.email}</span>
                                </p>
                                <p>
                                    <span className="text-gray-500">Phone:</span>{" "}
                                    <span className="text-gray-200">{selectedLead.phone || "N/A"}</span>
                                </p>
                                <p>
                                    <span className="text-gray-500">Industry:</span>{" "}
                                    <span className="text-gray-200">{selectedLead.industry || "N/A"}</span>
                                </p>
                                <p>
                                    <span className="text-gray-500">Website:</span>{" "}
                                    <span className="text-gray-200">{selectedLead.website || "N/A"}</span>
                                </p>
                                <p>
                                    <span className="text-gray-500">Goal / Details:</span>{" "}
                                    <span className="text-gray-200">{selectedLead.goal || "N/A"}</span>
                                </p>
                                {selectedLead.description && (
                                    <div>
                                        <span className="text-gray-500 block mb-1">Requirements:</span>
                                        <p className="text-gray-300 text-xs leading-relaxed bg-[#0B1426] p-3 rounded-xl border border-white/5">
                                            {selectedLead.description}
                                        </p>
                                    </div>
                                )}
                            </div>

                            <form onSubmit={handleSaveLead} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs text-gray-400 mb-1.5">CRM Status</label>
                                        <select
                                            value={selectedLead.status}
                                            onChange={(e) =>
                                                setSelectedLead({ ...selectedLead, status: e.target.value })
                                            }
                                            className="w-full px-3 py-2.5 rounded-xl bg-[#0B1426] border border-white/10 text-sm text-white"
                                        >
                                            {LEAD_STATUSES.map((s) => (
                                                <option key={s} value={s}>
                                                    {s}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-400 mb-1.5">Priority</label>
                                        <select
                                            value={selectedLead.priority}
                                            onChange={(e) =>
                                                setSelectedLead({ ...selectedLead, priority: e.target.value })
                                            }
                                            className="w-full px-3 py-2.5 rounded-xl bg-[#0B1426] border border-white/10 text-sm text-white"
                                        >
                                            {PRIORITIES.map((p) => (
                                                <option key={p} value={p}>
                                                    {p}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs text-gray-400 mb-1.5">
                                        Follow-Up Date
                                    </label>
                                    <input
                                        type="date"
                                        value={selectedLead.followUpDate || ""}
                                        onChange={(e) =>
                                            setSelectedLead({
                                                ...selectedLead,
                                                followUpDate: e.target.value
                                            })
                                        }
                                        className="w-full px-3 py-2.5 rounded-xl bg-[#0B1426] border border-white/10 text-sm text-white"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs text-gray-400 mb-1.5">
                                        Internal CRM Notes
                                    </label>
                                    <textarea
                                        rows={4}
                                        value={selectedLead.notes || ""}
                                        onChange={(e) =>
                                            setSelectedLead({ ...selectedLead, notes: e.target.value })
                                        }
                                        placeholder="Call notes, next steps, proposal scope..."
                                        className="w-full px-3.5 py-3 rounded-xl bg-[#0B1426] border border-white/10 text-sm text-white resize-none"
                                    />
                                </div>

                                <div className="flex items-center justify-between pt-2">
                                    <button
                                        type="button"
                                        onClick={() => handleDeleteLead(selectedLead.id)}
                                        className="px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-semibold"
                                    >
                                        Delete Lead
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-xs font-semibold"
                                    >
                                        Save CRM Updates
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* ADD MANUAL LEAD MODAL */}
            {showNewLeadModal && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
                    <form
                        onSubmit={handleCreateLead}
                        className="w-full max-w-lg rounded-3xl bg-[#0B1426] border border-white/10 p-7 space-y-4"
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-heading font-bold text-white">Add Manual CRM Lead</h2>
                            <button
                                type="button"
                                onClick={() => setShowNewLeadModal(false)}
                                className="p-2 rounded-lg bg-white/5 text-gray-400"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <input
                                required
                                placeholder="Full Name *"
                                value={newLeadForm.name}
                                onChange={(e) => setNewLeadForm({ ...newLeadForm, name: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                            />
                            <input
                                required
                                type="email"
                                placeholder="Email *"
                                value={newLeadForm.email}
                                onChange={(e) => setNewLeadForm({ ...newLeadForm, email: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                            />
                            <input
                                placeholder="Phone"
                                value={newLeadForm.phone}
                                onChange={(e) => setNewLeadForm({ ...newLeadForm, phone: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                            />
                            <input
                                placeholder="Company / Organization"
                                value={newLeadForm.company}
                                onChange={(e) => setNewLeadForm({ ...newLeadForm, company: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                            />
                            <input
                                placeholder="Industry (e.g., Real Estate)"
                                value={newLeadForm.industry}
                                onChange={(e) => setNewLeadForm({ ...newLeadForm, industry: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                            />
                            <select
                                value={newLeadForm.priority}
                                onChange={(e) => setNewLeadForm({ ...newLeadForm, priority: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-[#050A15] border border-white/10 text-sm text-white"
                            >
                                {PRIORITIES.map((p) => (
                                    <option key={p} value={p}>
                                        Priority: {p}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <textarea
                            rows={3}
                            placeholder="Initial notes..."
                            value={newLeadForm.notes}
                            onChange={(e) => setNewLeadForm({ ...newLeadForm, notes: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                        />
                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setShowNewLeadModal(false)}
                                className="px-4 py-2 rounded-xl bg-white/5 text-xs font-medium text-gray-300"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-5 py-2 rounded-xl bg-primary text-xs font-semibold text-white"
                            >
                                Save Lead
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* BLOG CREATE / EDIT MODAL */}
            {editingBlog && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
                    <form
                        onSubmit={handleSaveBlog}
                        className="w-full max-w-2xl rounded-3xl bg-[#0B1426] border border-white/10 p-7 space-y-4 my-8 max-h-[90vh] overflow-y-auto"
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-heading font-bold text-white">
                                {editingBlog.id ? "Edit Blog Post" : "Create Blog Post"}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setEditingBlog(null)}
                                className="p-2 rounded-lg bg-white/5 text-gray-400"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <input
                            required
                            placeholder="Article Title *"
                            value={editingBlog.title || ""}
                            onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <input
                                required
                                placeholder="Category (e.g., AI Automation)"
                                value={editingBlog.category || ""}
                                onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                            />
                            <input
                                placeholder="Read Time (e.g., 5 min read)"
                                value={editingBlog.readTime || ""}
                                onChange={(e) => setEditingBlog({ ...editingBlog, readTime: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                            />
                            <input
                                placeholder="Cover Image (/images/...)"
                                value={editingBlog.coverImage || ""}
                                onChange={(e) => setEditingBlog({ ...editingBlog, coverImage: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                            />
                        </div>

                        <textarea
                            required
                            rows={2}
                            placeholder="Short Excerpt *"
                            value={editingBlog.excerpt || ""}
                            onChange={(e) => setEditingBlog({ ...editingBlog, excerpt: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                        />

                        <textarea
                            required
                            rows={8}
                            placeholder="Article Content (use ## for section headings and blank lines between paragraphs) *"
                            value={editingBlog.content || ""}
                            onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white font-mono"
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                                placeholder="SEO Title (optional)"
                                value={editingBlog.seoTitle || ""}
                                onChange={(e) => setEditingBlog({ ...editingBlog, seoTitle: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                            />
                            <input
                                placeholder="SEO Meta Description (optional)"
                                value={editingBlog.seoDescription || ""}
                                onChange={(e) =>
                                    setEditingBlog({ ...editingBlog, seoDescription: e.target.value })
                                }
                                className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                            />
                        </div>

                        <label className="flex items-center gap-2 text-sm text-gray-300">
                            <input
                                type="checkbox"
                                checked={editingBlog.isPublished !== false}
                                onChange={(e) =>
                                    setEditingBlog({ ...editingBlog, isPublished: e.target.checked })
                                }
                            />
                            <span>Publish immediately to /blog</span>
                        </label>

                        <div className="flex justify-end gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => setEditingBlog(null)}
                                className="px-4 py-2.5 rounded-xl bg-white/5 text-xs font-medium text-gray-300"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2.5 rounded-xl bg-primary text-xs font-semibold text-white"
                            >
                                Save Article
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* JOB CREATE / EDIT MODAL */}
            {editingJob && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
                    <form
                        onSubmit={handleSaveJob}
                        className="w-full max-w-2xl rounded-3xl bg-[#0B1426] border border-white/10 p-7 space-y-4 my-8 max-h-[90vh] overflow-y-auto"
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-heading font-bold text-white">
                                {editingJob.id ? "Edit Job Opening" : "Create Job Opening"}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setEditingJob(null)}
                                className="p-2 rounded-lg bg-white/5 text-gray-400"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <input
                            required
                            placeholder="Job Title *"
                            value={editingJob.title || ""}
                            onChange={(e) => setEditingJob({ ...editingJob, title: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                                required
                                placeholder="Department (e.g., Engineering)"
                                value={editingJob.department || ""}
                                onChange={(e) => setEditingJob({ ...editingJob, department: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                            />
                            <input
                                required
                                placeholder="Location (e.g., Bengaluru / Hybrid)"
                                value={editingJob.location || ""}
                                onChange={(e) => setEditingJob({ ...editingJob, location: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                            />
                            <input
                                required
                                placeholder="Type (Full-Time / Internship)"
                                value={editingJob.type || ""}
                                onChange={(e) => setEditingJob({ ...editingJob, type: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                            />
                            <input
                                required
                                placeholder="Experience (e.g., 1–3 Years)"
                                value={editingJob.experience || ""}
                                onChange={(e) => setEditingJob({ ...editingJob, experience: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                            />
                        </div>

                        <textarea
                            required
                            rows={2}
                            placeholder="Role Summary *"
                            value={editingJob.summary || ""}
                            onChange={(e) => setEditingJob({ ...editingJob, summary: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                        />

                        <textarea
                            required
                            rows={4}
                            placeholder="Responsibilities (one per line) *"
                            value={editingJob.responsibilities || ""}
                            onChange={(e) =>
                                setEditingJob({ ...editingJob, responsibilities: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                        />

                        <textarea
                            required
                            rows={4}
                            placeholder="Requirements (one per line) *"
                            value={editingJob.requirements || ""}
                            onChange={(e) =>
                                setEditingJob({ ...editingJob, requirements: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
                        />

                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setEditingJob(null)}
                                className="px-4 py-2.5 rounded-xl bg-white/5 text-xs font-medium text-gray-300"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2.5 rounded-xl bg-primary text-xs font-semibold text-white"
                            >
                                Save Job Opening
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* APPLICATION REVIEW DRAWER */}
            {selectedApp && (
                <div className="fixed inset-0 z-[110] flex justify-end bg-black/60 backdrop-blur-sm">
                    <div className="w-full max-w-lg bg-[#080F20] border-l border-white/10 h-full overflow-y-auto p-6 sm:p-8">
                        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10 mb-6">
                            <div>
                                <span className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                                    {selectedApp.jobTitle}
                                </span>
                                <h2 className="text-2xl font-heading font-bold text-white mt-1">
                                    {selectedApp.name}
                                </h2>
                                <p className="text-sm text-gray-400">
                                    Experience: {selectedApp.experience || "Not specified"}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelectedApp(null)}
                                className="p-2 rounded-lg bg-white/5 text-gray-400"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-3 rounded-2xl bg-white/[0.025] border border-white/10 p-5 text-sm mb-6">
                            <p>
                                <span className="text-gray-500">Email:</span>{" "}
                                <span className="text-gray-200">{selectedApp.email}</span>
                            </p>
                            <p>
                                <span className="text-gray-500">Phone:</span>{" "}
                                <span className="text-gray-200">{selectedApp.phone}</span>
                            </p>
                            {selectedApp.portfolioUrl && (
                                <p>
                                    <span className="text-gray-500">Portfolio / Resume:</span>{" "}
                                    <a
                                        href={selectedApp.portfolioUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-300 hover:underline break-all"
                                    >
                                        {selectedApp.portfolioUrl}
                                    </a>
                                </p>
                            )}
                            {selectedApp.linkedinUrl && (
                                <p>
                                    <span className="text-gray-500">LinkedIn:</span>{" "}
                                    <a
                                        href={selectedApp.linkedinUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-300 hover:underline break-all"
                                    >
                                        {selectedApp.linkedinUrl}
                                    </a>
                                </p>
                            )}
                            {selectedApp.coverNote && (
                                <div>
                                    <span className="text-gray-500 block mb-1">Cover Note:</span>
                                    <p className="text-gray-300 text-xs leading-relaxed bg-[#0B1426] p-3 rounded-xl">
                                        {selectedApp.coverNote}
                                    </p>
                                </div>
                            )}
                        </div>

                        <form onSubmit={handleSaveApplication} className="space-y-4">
                            <div>
                                <label className="block text-xs text-gray-400 mb-1.5">
                                    Hiring Status
                                </label>
                                <select
                                    value={selectedApp.status}
                                    onChange={(e) =>
                                        setSelectedApp({ ...selectedApp, status: e.target.value })
                                    }
                                    className="w-full px-3 py-2.5 rounded-xl bg-[#0B1426] border border-white/10 text-sm text-white"
                                >
                                    {APP_STATUSES.map((s) => (
                                        <option key={s} value={s}>
                                            {s}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs text-gray-400 mb-1.5">
                                    Interviewer Notes
                                </label>
                                <textarea
                                    rows={4}
                                    value={selectedApp.notes || ""}
                                    onChange={(e) =>
                                        setSelectedApp({ ...selectedApp, notes: e.target.value })
                                    }
                                    placeholder="Interview feedback, skill rating, availability..."
                                    className="w-full px-3.5 py-3 rounded-xl bg-[#0B1426] border border-white/10 text-sm text-white resize-none"
                                />
                            </div>
                            <div className="flex items-center justify-between pt-2">
                                <button
                                    type="button"
                                    onClick={() => handleDeleteApplication(selectedApp.id)}
                                    className="px-4 py-2.5 rounded-xl bg-red-500/10 text-red-400 text-xs font-semibold"
                                >
                                    Delete Application
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2.5 rounded-xl bg-primary text-white text-xs font-semibold"
                                >
                                    Save Review
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

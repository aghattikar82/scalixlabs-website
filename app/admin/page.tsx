import type { Metadata } from "next";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
    title: "Admin Panel | CRM, Blog & Careers",
    description: "Scalix Labs internal admin workspace for CRM leads, blog publishing, and careers.",
    robots: {
        index: false,
        follow: false
    }
};

export default function AdminPage() {
    return <AdminDashboard />;
}

import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import HomeDirectory from "@/components/HomeDirectory";
import Authority from "@/components/Authority";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LeadFormModal from "@/components/LeadFormModal";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.scalixlabs.in",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white relative">
      <Navbar />
      <Hero />
      <TrustedBy />
      <HomeDirectory />
      <Authority />
      <Footer />
      <WhatsAppButton />
      <LeadFormModal />
    </main>
  );
}

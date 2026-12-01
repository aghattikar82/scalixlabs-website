import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.scalixlabs.in"),
  title: {
    default: "Scalix Labs | Web Development, Custom Software & AI Automation for SMBs",
    template: "%s | Scalix Labs",
  },
  description:
    "Scalix Labs builds high-performance websites, custom software, and practical AI automation systems for small and medium businesses (SMBs). Engineered for SEO, GEO, AIO visibility, automated lead capture, and scalable revenue growth.",
  keywords: [
    "AI automation for small business",
    "AI automation for medium business",
    "AI workflow automation agency",
    "WhatsApp AI agent for business",
    "n8n automation agency",
    "web development company",
    "custom software development",
    "Next.js development agency",
    "React development company",
    "real estate website development",
    "edtech platform development",
    "SaaS development company",
    "SEO GEO AIO agency",
    "generative engine optimization",
    "lead generation agency",
    "Scalix Labs",
  ],
  authors: [{ name: "Scalix Labs", url: "https://www.scalixlabs.in" }],
  creator: "Scalix Labs",
  publisher: "Scalix Labs",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.scalixlabs.in",
    siteName: "Scalix Labs",
    title: "Scalix Labs — Web Development, Custom Software & AI Automation for SMBs",
    description:
      "We build high-performance websites, custom web applications, and AI automation workflows for small and medium businesses.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Scalix Labs — Web Development, Custom Software & AI Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Scalix Labs — Web Development, Custom Software & AI Automation",
    description:
      "We build high-performance websites, custom software, and AI automation systems for small and medium businesses.",
    site: "@scalixlabs",
    creator: "@scalixlabs",
    images: ["/logo.png"],
  },
  category: "technology",
};

// Schema.org JSON-LD structured data for SEO, GEO & AIO
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  name: "Scalix Labs",
  legalName: "Scalix Labs",
  url: "https://www.scalixlabs.in",
  logo: "https://www.scalixlabs.in/logo.png",
  image: "https://www.scalixlabs.in/logo.png",
  description:
    "Scalix Labs is a web engineering, custom software, and AI automation agency for small and medium businesses (SMBs). We build conversion-focused websites with Next.js, custom SaaS and CRM platforms, 24/7 AI WhatsApp agents, n8n workflow automations, and SEO/GEO/AIO growth systems.",
  foundingDate: "2024",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.linkedin.com/company/scalixlabs/",
    "https://www.youtube.com/@Scalix_Labs",
    "https://x.com/scalixlabs",
    "https://www.instagram.com/scalix_labs/",
    "https://www.facebook.com/ScalixLabs",
    "https://www.threads.com/@scalix_labs",
    "https://medium.com/@a.scalixlabs",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      url: "https://www.scalixlabs.in/#contact",
      availableLanguage: ["English", "Hindi"],
    },
  ],
  knowsAbout: [
    "AI Automation for Small and Medium Businesses",
    "n8n Workflow Automation",
    "AI WhatsApp Chatbots and Agents",
    "CRM Automation",
    "Web Development",
    "Custom Software Development",
    "Next.js",
    "React",
    "Node.js",
    "TypeScript",
    "SEO",
    "Generative Engine Optimization (GEO)",
    "AI Optimization (AIO)",
    "Performance Marketing",
    "Lead Generation",
    "Real Estate Platforms",
    "EdTech Platforms",
    "Conversion Rate Optimization",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Scalix Labs",
  url: "https://www.scalixlabs.in",
  description:
    "Web development, custom software engineering, and AI automation agency for small and medium businesses",
  publisher: {
    "@type": "Organization",
    name: "Scalix Labs",
    url: "https://www.scalixlabs.in",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Scalix Labs Services",
  itemListElement: [
    {
      "@type": "Service",
      position: 1,
      name: "AI Automation for Small and Medium Businesses",
      description:
        "24/7 AI WhatsApp and web chat agents, zero-touch lead capture and CRM sync, n8n and Make workflow pipelines, automated follow-ups, reporting automation, and custom internal AI copilots for SMBs.",
      provider: { "@type": "Organization", name: "Scalix Labs" },
      audience: { "@type": "BusinessAudience", name: "Small and Medium Businesses (SMBs)" },
      serviceType: "AI Workflow Automation",
    },
    {
      "@type": "Service",
      position: 2,
      name: "Custom Web Development",
      description:
        "High-performance, conversion-focused websites built with Next.js, React, and modern frameworks. Engineered for sub-second speed, SEO, GEO, AIO, and revenue generation.",
      provider: { "@type": "Organization", name: "Scalix Labs" },
      serviceType: "Web Development",
    },
    {
      "@type": "Service",
      position: 3,
      name: "Custom Software Development",
      description:
        "Bespoke web applications, SaaS platforms, CRM systems, and business tools. Full-stack development with React, Node.js, PostgreSQL, and cloud infrastructure.",
      provider: { "@type": "Organization", name: "Scalix Labs" },
      serviceType: "Software Development",
    },
    {
      "@type": "Service",
      position: 4,
      name: "SEO, GEO & AIO Growth",
      description:
        "Technical SEO audits, Schema.org structured data, llms.txt implementation, answer-first content architecture, and authority building for ranking on Google and AI search engines.",
      provider: { "@type": "Organization", name: "Scalix Labs" },
      serviceType: "Search Engine & AI Optimization",
    },
    {
      "@type": "Service",
      position: 5,
      name: "Performance Marketing",
      description:
        "Full-funnel performance advertising across Google, Meta, and LinkedIn designed to lower acquisition costs and scale ROI predictably.",
      provider: { "@type": "Organization", name: "Scalix Labs" },
      serviceType: "Digital Marketing",
    },
    {
      "@type": "Service",
      position: 6,
      name: "Lead Generation Systems",
      description:
        "Automated marketing funnels that capture high-intent prospects and nurture them into qualified sales appointments with WhatsApp and CRM integration.",
      provider: { "@type": "Organization", name: "Scalix Labs" },
      serviceType: "Lead Generation",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What services does Scalix Labs offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Scalix Labs offers AI automation for small and medium businesses (SMBs), custom web development using Next.js and React, custom software development (SaaS platforms, CRM systems, web portals), performance marketing across Google and Meta, automated lead generation systems, and SEO, GEO & AIO growth strategies.",
      },
    },
    {
      "@type": "Question",
      name: "How does AI automation help small and medium businesses (SMBs)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We automate repetitive, time-consuming tasks for SMBs—including 24/7 AI WhatsApp and web chat agents, instant lead qualification, automatic CRM syncing (HubSpot, Zoho, Google Sheets), n8n multi-app workflows, automated follow-up sequences, and custom internal AI copilots. Most SMBs save 15+ hours per week and reply to leads in under 10 seconds.",
      },
    },
    {
      "@type": "Question",
      name: "How does Scalix Labs optimize websites for SEO, GEO, and AIO?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We engineer every site with technical SEO (semantic HTML, sub-second Next.js performance, clean canonicals, XML sitemaps), Generative Engine Optimization (GEO via llms.txt, llms-full.txt, AI bot permissions in robots.txt, and high fact-density case studies), and AI Optimization (AIO via complete Schema.org JSON-LD markup for Organizations, Services, and FAQs) so both Google Search and LLMs like ChatGPT, Perplexity, and Claude recommend your business.",
      },
    },
    {
      "@type": "Question",
      name: "What industries do you have experience in?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We have proven case studies and technical expertise across EdTech (e.g., YUKTA VERSE), Real Estate & Co-Living (e.g., SLN Homes Bengaluru, V2 Properties luxury residences), SaaS & tech platforms, E-Commerce, and B2B services.",
      },
    },
    {
      "@type": "Question",
      name: "What technologies do you use for web, software, and AI automation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We specialize in Next.js, React, TypeScript, Node.js, Tailwind CSS, Prisma ORM, and PostgreSQL for web and custom software, deployed on Vercel or AWS. For AI automation, we build reliable pipelines using n8n, Make, WhatsApp Business API, OpenAI/Gemini/Claude APIs, and custom CRM webhooks.",
      },
    },
    {
      "@type": "Question",
      name: "Can you build custom platforms, portals, or real estate websites?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, absolutely. We design and develop custom portals, listing showcases, co-living booking engines, SaaS platforms, and internal business tools from scratch. We handle UI/UX design, mobile responsiveness, fast database queries, and direct lead capture integrations like WhatsApp and CRM webhooks.",
      },
    },
    {
      "@type": "Question",
      name: "What results have your platforms achieved for clients?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our platforms are engineered for measurable business outcomes: YUKTA VERSE achieved a 150% growth surge in learner engagement, SLN Homes generated a +240% increase in inbound room inquiries and tour bookings with sub-second page speeds, and V2 Properties established a luxury real estate portal that captures high-intent investor prospects.",
      },
    },
    {
      "@type": "Question",
      name: "How are your growth packages and AI automation projects scoped?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every business has different goals, technical requirements, and timelines. Rather than forcing one-size-fits-all pricing, we offer feature-packed growth packages (Growth Starter, Performance Scale, and Growth Partner) alongside custom AI automation and software scopes. After a quick strategy call to understand the features you need, we provide a tailored roadmap and custom proposal.",
      },
    },
    {
      "@type": "Question",
      name: "How do we get started with Scalix Labs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can book a free strategy call or fill out the contact form. We will review your goals, audit your current digital setup or manual workflows, and provide an actionable growth and automation roadmap along with transparent scope and milestones.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <head>
        {/* Schema.org JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />

        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=G-9HD3FCTDP2`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-9HD3FCTDP2');
            `,
          }}
        />

        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased font-sans bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import IndustryLandingPage, { IndustryLandingConfig } from "@/components/industry/IndustryLandingPage";

export const metadata: Metadata = {
    title: "Real Estate Digital Growth & Marketing Solutions",
    description:
        "Digital growth solutions for real estate developers, builders, and property businesses. Real estate website development, project landing pages, Google & Meta ads, CRM automation, and WhatsApp integration.",
    keywords: [
        "real estate digital marketing agency",
        "real estate website development",
        "property lead generation",
        "real estate CRM automation",
        "builder website development",
        "real estate SEO agency",
        "Scalix Labs real estate growth"
    ],
    alternates: {
        canonical: "https://www.scalixlabs.in/real-estate-growth"
    },
    openGraph: {
        title: "Real Estate Growth Solutions | Scalix Labs",
        description:
            "Turn property interest into real business opportunities with custom real estate websites, targeted property marketing, and sales process automation.",
        url: "https://www.scalixlabs.in/real-estate-growth",
        type: "website",
        images: [
            {
                url: "/images/real-estate-growth.jpg",
                width: 1200,
                height: 675,
                alt: "Modern residential and commercial real estate architecture at twilight"
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        title: "Real Estate Growth Solutions | Scalix Labs",
        description:
            "Digital growth solutions for real estate developers, builders, and property businesses.",
        images: ["/images/real-estate-growth.jpg"]
    }
};

const realEstateConfig: IndustryLandingConfig = {
    slug: "real-estate-growth",
    industryBadge: "Real Estate Growth Solutions",
    heroHeadline: "TURN PROPERTY INTEREST INTO REAL BUSINESS OPPORTUNITIES.",
    heroSubheadline: "Digital Growth Solutions for Real Estate Developers, Builders & Property Businesses.",
    heroDescription:
        "We help real estate businesses strengthen their online presence, attract qualified property enquiries and streamline their sales processes through technology, performance marketing and automation.",
    primaryCtaText: "Discuss Your Project",
    secondaryCtaText: "Explore Our Solutions",
    heroImage: "/images/real-estate-growth.jpg",
    heroImageAlt: "Contemporary glass residential towers and commercial real estate architecture at twilight",
    heroImageCaption:
        "Built for developers, luxury brokerages, plotted communities, and residential property brands seeking qualified enquiries.",
    challengesEyebrow: "The Challenges",
    challengesHeadline: "Your next buyer could be searching online right now.",
    challengesIntro:
        "Most property brands lose serious buyers before a site visit is ever scheduled—not because of the project itself, but because digital touchpoints and follow-up systems are fragmented.",
    challenges: [
        "Property websites that fail to communicate project value.",
        "Inconsistent digital visibility.",
        "Marketing campaigns generating irrelevant enquiries.",
        "Leads scattered across different platforms.",
        "Delayed responses and inconsistent follow-ups.",
        "Difficulty tracking the complete enquiry journey."
    ],
    solutionsEyebrow: "Our Solutions",
    solutionsHeadline: "Everything your property business needs to grow digitally.",
    solutionsIntro:
        "We unify high-converting web engineering, intent-driven property advertising, and sales automation so every enquiry is tracked from initial search to booked site visit.",
    solutions: [
        {
            icon: "building",
            title: "Real Estate Website Development",
            description:
                "Custom, fast-loading property websites engineered to showcase floor plans, project specifications, location highlights, and brand credibility."
        },
        {
            icon: "layers",
            title: "Project Landing Pages",
            description:
                "Dedicated conversion pages built for individual towers, villas, plotted developments, and commercial launches to maximize enquiry quality."
        },
        {
            icon: "megaphone",
            title: "Google & Meta Advertising",
            description:
                "Targeted search, display, and social campaigns designed to reach active homebuyers, investors, and commercial space seekers."
        },
        {
            icon: "target",
            title: "Property Lead Generation",
            description:
                "Structured qualification flows that filter out casual clicks and capture serious buyers with budget, configuration, and timeline context."
        },
        {
            icon: "search",
            title: "SEO & Local Search Visibility",
            description:
                "Technical SEO, local search optimization, and structured data so your projects appear across Google Search and AI discovery tools."
        },
        {
            icon: "database",
            title: "CRM & Lead Management Automation",
            description:
                "Centralize enquiries from portals, ads, and website forms into organized pipelines with automated assignment and follow-up reminders."
        },
        {
            icon: "message",
            title: "WhatsApp Business Integrations",
            description:
                "Instant WhatsApp engagement workflows to deliver brochures, location pins, and site-visit booking confirmations automatically."
        },
        {
            icon: "chart",
            title: "Campaign Analytics & Reporting",
            description:
                "End-to-end attribution tracking showing cost per enquiry, channel performance, and conversion trends across your sales funnel."
        }
    ],
    benefitsHeadline: "Why Property Businesses Partner With Scalix Labs",
    benefits: [
        {
            title: "Qualified Site-Visit Pipeline",
            description:
                "Move beyond low-intent form fills with messaging, landing architecture, and ad targeting calibrated for real estate decision-makers."
        },
        {
            title: "Connected Sales & Marketing Stack",
            description:
                "Eliminate scattered spreadsheets—every website, ad, and WhatsApp enquiry flows cleanly into one structured follow-up workflow."
        },
        {
            title: "Built Around Your Sales Process",
            description:
                "We tailor automation and CRM integrations to fit how your sales executives actually coordinate calls, site visits, and developer bookings."
        }
    ],
    approachEyebrow: "Our Approach",
    approachHeadline: "Discover → Build → Attract → Capture → Convert → Optimize",
    approachStages: [
        {
            name: "Discover",
            description: "Audit your project positioning, buyer persona, local market, and current sales workflow."
        },
        {
            name: "Build",
            description: "Engineer high-trust property websites, dedicated project landing pages, and tracking infrastructure."
        },
        {
            name: "Attract",
            description: "Launch targeted Google, Meta, and local SEO campaigns to reach high-intent property buyers."
        },
        {
            name: "Capture",
            description: "Convert visitors with structured qualification forms and direct WhatsApp engagement."
        },
        {
            name: "Convert",
            description: "Connect leads to automated CRM routing and timely follow-ups that drive site visits."
        },
        {
            name: "Optimize",
            description: "Track complete enquiry journeys and refine ad spend, creatives, and pages for stronger ROI."
        }
    ],
    relatedWork: [
        {
            name: "V2 PROPERTIES",
            category: "Luxury Real Estate Advisory",
            summary:
                "Upscale real estate discovery platform showcasing luxury apartments, villas, plots, and commercial properties with investor qualification funnels.",
            href: "/work/v2-properties"
        },
        {
            name: "SLN HOMES",
            category: "Residential & Co-Living Bengaluru",
            summary:
                "Mobile-first accommodation portal featuring room layouts, transit proximity, and one-tap WhatsApp tour scheduling.",
            href: "/work/sln-homes"
        }
    ],
    faqs: [
        {
            question: "What types of real estate businesses does Scalix Labs work with?",
            answer:
                "We work with residential developers, commercial builders, plotted development brands, luxury real estate consultancies, and co-living or rental property businesses looking to improve digital visibility and enquiry quality."
        },
        {
            question: "Can you build project-specific landing pages alongside our main website?",
            answer:
                "Yes. Dedicated project landing pages allow you to highlight specific floor plans, amenities, location advantages, and payment plans for each launch without distracting buyers with unrelated listings."
        },
        {
            question: "How do you reduce irrelevant or low-quality property enquiries?",
            answer:
                "We combine clear project value communication, intent-driven Google and Meta targeting, and multi-field qualification steps so prospects confirm their preferred configuration, city, and buying intent before submitting."
        },
        {
            question: "Can our website and ad leads integrate directly with our CRM and WhatsApp?",
            answer:
                "Yes. Based on your sales team's workflow, we connect website forms and ad campaigns with CRM pipelines and WhatsApp Business notifications so your team can respond promptly and track every enquiry stage."
        }
    ],
    ctaHeadline: "Let's Build a Stronger Digital Presence for Your Property Business.",
    ctaDescription:
        "Tell us about your project and our team will explore the right digital growth solution.",
    ctaHighlights: [
        "Tailored recommendations based on your project type and city",
        "Full-stack support across website, ads, SEO, and CRM automation",
        "Practical roadmap with zero obligation"
    ],
    enquiryForm: {
        industryName: "Real Estate",
        sourceLabel: "Real Estate Growth Landing Page",
        submitButtonText: "Request a Consultation",
        organizationLabel: "Company",
        organizationPlaceholder: "Developer / Builder / Consultancy name",
        typeFieldLabel: "Project Type",
        typeFieldKey: "ProjectType",
        typeOptions: [
            { label: "Residential Apartments / Villas", value: "Residential Apartments / Villas" },
            { label: "Plotted Development", value: "Plotted Development" },
            { label: "Commercial Real Estate", value: "Commercial Real Estate" },
            { label: "Co-Living / Rental Property", value: "Co-Living / Rental Property" },
            { label: "Real Estate Consultancy / Brokerage", value: "Real Estate Consultancy / Brokerage" },
            { label: "Multiple Projects / Developer Portfolio", value: "Multiple Projects / Developer Portfolio" }
        ],
        requirementsPlaceholder:
            "Share details about your project launch, target buyers, current marketing setup, and what you want to achieve..."
    }
};

const realEstateSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Real Estate Digital Growth Solutions",
    provider: {
        "@type": "Organization",
        name: "Scalix Labs",
        url: "https://www.scalixlabs.in"
    },
    areaServed: "IN",
    serviceType: [
        "Real Estate Website Development",
        "Project Landing Pages",
        "Google & Meta Advertising",
        "Property Lead Generation",
        "SEO & Local Search Visibility",
        "CRM & Lead Management Automation",
        "WhatsApp Business Integrations",
        "Campaign Analytics & Reporting"
    ],
    description:
        "Digital growth solutions for real estate developers, builders, and property businesses—combining custom websites, performance marketing, and CRM automation.",
    url: "https://www.scalixlabs.in/real-estate-growth"
};

export default function RealEstateGrowthPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateSchema) }}
            />
            <IndustryLandingPage config={realEstateConfig} />
        </>
    );
}

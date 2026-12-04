import type { Metadata } from "next";
import IndustryLandingPage, { IndustryLandingConfig } from "@/components/industry/IndustryLandingPage";

export const metadata: Metadata = {
    title: "Healthcare Digital Growth & Patient Acquisition Solutions",
    description:
        "Digital solutions for hospitals, clinics, dental practices, and healthcare centres. Healthcare website development, specialty & doctor pages, local SEO, Google Ads, appointment workflows, and CRM automation.",
    keywords: [
        "healthcare digital marketing agency",
        "hospital website development",
        "clinic website design",
        "dental clinic marketing",
        "healthcare local SEO",
        "appointment enquiry automation",
        "Scalix Labs healthcare growth"
    ],
    alternates: {
        canonical: "https://www.scalixlabs.in/healthcare-growth"
    },
    openGraph: {
        title: "Healthcare Digital Growth Solutions | Scalix Labs",
        description:
            "Help more people discover your healthcare services with clear medical websites, local search visibility, and streamlined appointment enquiry workflows.",
        url: "https://www.scalixlabs.in/healthcare-growth",
        type: "website",
        images: [
            {
                url: "/images/healthcare-growth.jpg",
                width: 1200,
                height: 675,
                alt: "Medical specialists consulting with digital diagnostics in a modern clinic"
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        title: "Healthcare Digital Growth Solutions | Scalix Labs",
        description:
            "Digital solutions for hospitals, clinics, dental practices, and healthcare centres.",
        images: ["/images/healthcare-growth.jpg"]
    }
};

const healthcareConfig: IndustryLandingConfig = {
    slug: "healthcare-growth",
    industryBadge: "Healthcare Digital Growth",
    heroHeadline: "HELP MORE PEOPLE DISCOVER YOUR HEALTHCARE SERVICES.",
    heroSubheadline: "Digital Solutions for Hospitals, Clinics, Dental Practices and Healthcare Centres.",
    heroDescription:
        "We help healthcare businesses improve their digital visibility, attract relevant appointment enquiries and streamline administrative communication.",
    primaryCtaText: "Discuss Your Healthcare Business",
    secondaryCtaText: "Explore Our Solutions",
    heroImage: "/images/healthcare-growth.jpg",
    heroImageAlt: "Medical specialists in white coats discussing clinical data on a tablet in a contemporary hospital suite",
    heroImageCaption:
        "Designed for multi-specialty hospitals, specialty clinics, dental practices, diagnostic centres, and medical practitioners.",
    challengesEyebrow: "The Challenges",
    challengesHeadline: "A great healthcare service needs a strong digital presence.",
    challengesIntro:
        "Patients look online before choosing a doctor or clinic. When information is outdated or booking channels are fragmented, trust drops and enquiries are lost.",
    challenges: [
        "Outdated or incomplete clinic websites.",
        "Low visibility in local search.",
        "Patients unable to find clear service information.",
        "Disconnected appointment enquiry channels.",
        "Manual appointment coordination.",
        "Inconsistent digital communication."
    ],
    solutionsEyebrow: "Our Solutions",
    solutionsHeadline: "Digital Infrastructure Built for Healthcare Trust & Efficiency.",
    solutionsIntro:
        "From clear specialty and doctor profiles to local search visibility and automated appointment reminders, we connect patient discovery with smooth clinic coordination.",
    solutions: [
        {
            icon: "heart",
            title: "Healthcare Website Development",
            description:
                "Clean, credible, mobile-friendly medical websites structured for patient clarity, trust, and fast access to key departments."
        },
        {
            icon: "stethoscope",
            title: "Specialty & Doctor Pages",
            description:
                "Dedicated pages presenting treatments, clinical specialties, doctor credentials, timings, and consultation booking pathways."
        },
        {
            icon: "megaphone",
            title: "Google Ads Management",
            description:
                "Search campaigns calibrated to capture high-intent local patients actively looking for specific treatments and specialists."
        },
        {
            icon: "search",
            title: "Local SEO & Google Business Profile",
            description:
                "Local search visibility, structured healthcare metadata, and Google Business Profile optimization so patients find your clinic nearby."
        },
        {
            icon: "users",
            title: "Social Media Management",
            description:
                "Consistent, informative educational content that builds patient confidence and highlights your clinical expertise."
        },
        {
            icon: "calendar",
            title: "Appointment Enquiry Workflows",
            description:
                "Unified booking and enquiry forms across your website and digital channels so patient requests never slip through the cracks."
        },
        {
            icon: "database",
            title: "CRM Integrations",
            description:
                "Organize incoming appointment requests cleanly into a central desk workflow for faster front-office follow-up."
        },
        {
            icon: "bell",
            title: "Automated Appointment Reminders",
            description:
                "Reduce manual coordination and no-shows with timely, process-aligned confirmation and reminder communications."
        },
        {
            icon: "chart",
            title: "Performance Reporting",
            description:
                "Clear reporting on local search visibility, enquiry volume by specialty, and campaign ROI."
        }
    ],
    benefitsHeadline: "Why Healthcare Providers Choose Scalix Labs",
    benefits: [
        {
            title: "Patient-First Clarity & Trust",
            description:
                "We organize treatment pages, doctor profiles, and clinic locations so patients find answers quickly without friction."
        },
        {
            title: "Stronger Local Discovery",
            description:
                "Combine local SEO, Google Business Profile signals, and targeted search ads to capture intent right in your service area."
        },
        {
            title: "Reduced Administrative Workload",
            description:
                "Streamline repetitive appointment coordination and reminder workflows around your front-desk process."
        }
    ],
    approachEyebrow: "Our Approach",
    approachHeadline: "Understand → Build → Improve Visibility → Generate Enquiries → Streamline Operations",
    approachStages: [
        {
            name: "Understand",
            description: "Review your clinical specialties, patient journey, local competition, and front-desk coordination workflow."
        },
        {
            name: "Build",
            description: "Develop a credible healthcare website with clear specialty pages, doctor profiles, and mobile booking paths."
        },
        {
            name: "Improve Visibility",
            description: "Strengthen local SEO, Google Business Profile signals, and structured search data across your city."
        },
        {
            name: "Generate Enquiries",
            description: "Run intent-focused Google Ads and social communication to attract relevant appointment enquiries."
        },
        {
            name: "Streamline Operations",
            description: "Connect appointment enquiry workflows, CRM tracking, and automated reminders to reduce manual effort."
        }
    ],
    faqs: [
        {
            question: "What healthcare organizations does Scalix Labs work with?",
            answer:
                "We partner with multi-specialty hospitals, outpatient clinics, dental practices, diagnostic centres, specialty healthcare centres, and independent medical practitioners."
        },
        {
            question: "Can you create individual pages for each specialty and doctor?",
            answer:
                "Yes. Dedicated specialty and doctor pages improve patient clarity and help search engines match specific treatment queries directly to the right department and doctor at your clinic."
        },
        {
            question: "How does Local SEO & Google Business Profile help attract patients?",
            answer:
                "Most patients search for clinics and specialists near their location. Optimizing your local search structure and Google Business Profile increases visibility in local map packs and neighborhood searches."
        },
        {
            question: "Can you streamline our appointment enquiries and reminders?",
            answer:
                "Yes. Based on your clinic's administrative process, we connect enquiry forms into organized CRM workflows and set up automated appointment reminders to minimize manual coordination."
        }
    ],
    ctaHeadline: "Let's Strengthen Your Healthcare Business Online.",
    ctaDescription:
        "Tell us about your clinic, hospital or healthcare centre.",
    ctaHighlights: [
        "Clear, trustworthy web presence tailored to your specialties",
        "Local search visibility and relevant appointment enquiries",
        "Workflow automation aligned with your front-desk team"
    ],
    enquiryForm: {
        industryName: "Healthcare",
        sourceLabel: "Healthcare Digital Growth Landing Page",
        submitButtonText: "Request a Consultation",
        organizationLabel: "Organization",
        organizationPlaceholder: "Hospital, clinic, or practice name",
        showDesignationField: true,
        designationLabel: "Designation",
        designationPlaceholder: "e.g., Medical Director, Founder, Admin Head",
        typeFieldLabel: "Healthcare Specialty",
        typeFieldKey: "HealthcareSpecialty",
        typeOptions: [
            { label: "Multi-Specialty Hospital", value: "Multi-Specialty Hospital" },
            { label: "Dental Practice / Clinic", value: "Dental Practice / Clinic" },
            { label: "Dermatology / Aesthetics", value: "Dermatology / Aesthetics" },
            { label: "Orthopaedics / Physiotherapy", value: "Orthopaedics / Physiotherapy" },
            { label: "Diagnostics & Pathology Centre", value: "Diagnostics & Pathology Centre" },
            { label: "Eye Care / Ophthalmology", value: "Eye Care / Ophthalmology" },
            { label: "Fertility / Maternity Centre", value: "Fertility / Maternity Centre" },
            { label: "Other Specialty Clinic / Practice", value: "Other Specialty Clinic / Practice" }
        ],
        websiteLabel: "Website",
        requirementsPlaceholder:
            "Share details about your clinic or hospital, key specialties, current website, and appointment goals..."
    }
};

const healthcareSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Healthcare Digital Growth Solutions",
    provider: {
        "@type": "Organization",
        name: "Scalix Labs",
        url: "https://www.scalixlabs.in"
    },
    areaServed: "IN",
    serviceType: [
        "Healthcare Website Development",
        "Specialty & Doctor Pages",
        "Google Ads Management",
        "Local SEO & Google Business Profile",
        "Social Media Management",
        "Appointment Enquiry Workflows",
        "CRM Integrations",
        "Automated Appointment Reminders",
        "Performance Reporting"
    ],
    description:
        "Digital solutions for hospitals, clinics, dental practices, and healthcare centres—improving digital visibility, appointment enquiries, and administrative communication.",
    url: "https://www.scalixlabs.in/healthcare-growth"
};

export default function HealthcareGrowthPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(healthcareSchema) }}
            />
            <IndustryLandingPage config={healthcareConfig} />
        </>
    );
}

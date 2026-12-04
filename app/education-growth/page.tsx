import type { Metadata } from "next";
import IndustryLandingPage, { IndustryLandingConfig } from "@/components/industry/IndustryLandingPage";

export const metadata: Metadata = {
    title: "Education Digital Growth & Admission Marketing Solutions",
    description:
        "Digital growth solutions for educational institutions, coaching centres, and training academies. Education website development, course & admission landing pages, student enquiry management, CRM integration, and counselling automation.",
    keywords: [
        "education digital marketing agency",
        "educational institution website development",
        "coaching centre marketing",
        "student admission lead generation",
        "course landing page design",
        "education CRM integration",
        "Scalix Labs education growth"
    ],
    alternates: {
        canonical: "https://www.scalixlabs.in/education-growth"
    },
    openGraph: {
        title: "Education Growth Solutions | Scalix Labs",
        description:
            "Turn student interest into admission opportunities with high-converting institutional websites, course landing pages, and automated admission workflows.",
        url: "https://www.scalixlabs.in/education-growth",
        type: "website",
        images: [
            {
                url: "/images/education-growth.jpg",
                width: 1200,
                height: 675,
                alt: "University students collaborating with an academic mentor in a modern campus library"
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        title: "Education Growth Solutions | Scalix Labs",
        description:
            "Digital growth solutions for educational institutions, coaching centres, and training academies.",
        images: ["/images/education-growth.jpg"]
    }
};

const educationConfig: IndustryLandingConfig = {
    slug: "education-growth",
    industryBadge: "Education Growth Solutions",
    heroHeadline: "TURN STUDENT INTEREST INTO ADMISSION OPPORTUNITIES.",
    heroSubheadline: "Digital Growth Solutions for Educational Institutions, Coaching Centres and Training Academies.",
    heroDescription:
        "We help educational businesses improve their digital presence, generate relevant student enquiries and streamline admission workflows.",
    primaryCtaText: "Grow Your Institution",
    secondaryCtaText: "Explore Our Solutions",
    heroImage: "/images/education-growth.jpg",
    heroImageAlt: "University students and an academic mentor studying together in a modern campus library hall",
    heroImageCaption:
        "Engineered for universities, colleges, K-12 schools, coaching institutes, skill academies, and EdTech platforms.",
    challengesEyebrow: "The Challenges",
    challengesHeadline: "Your next student is looking for the right institution online.",
    challengesIntro:
        "Prospective students and parents compare courses, credibility, and clarity before ever submitting an enquiry. Disconnected campaigns and slow follow-ups cost admissions every cycle.",
    challenges: [
        "Outdated institutional websites.",
        "Poor visibility for courses and programs.",
        "Admission enquiries from disconnected sources.",
        "Delayed counsellor follow-ups.",
        "Manual student enquiry management.",
        "Limited campaign performance visibility."
    ],
    solutionsEyebrow: "Our Solutions",
    solutionsHeadline: "Complete Digital Growth Architecture for Admissions & Enrolments.",
    solutionsIntro:
        "From program-focused websites and admission campaigns to counselling appointment automation and CRM integration, we help institutions convert interest into enrolments.",
    solutions: [
        {
            icon: "graduation",
            title: "Education Website Development",
            description:
                "Modern, fast, mobile-first institutional websites structured to highlight campus credibility, faculty, outcomes, and academic programs."
        },
        {
            icon: "layers",
            title: "Course & Admission Landing Pages",
            description:
                "Focused conversion pages for individual courses, batches, and intake cycles designed to guide students smoothly toward enquiry."
        },
        {
            icon: "megaphone",
            title: "Google & Meta Advertising",
            description:
                "Targeted search and social admission campaigns reaching prospective students and parents actively researching programs."
        },
        {
            icon: "target",
            title: "Admission Lead Generation",
            description:
                "Structured student qualification flows capturing program interest, city, and academic background to prioritize serious applicants."
        },
        {
            icon: "search",
            title: "SEO & Organic Visibility",
            description:
                "Technical SEO, program keyword structuring, and AI-ready schema markup so your courses rank across Google and AI search platforms."
        },
        {
            icon: "users",
            title: "Student Enquiry Management",
            description:
                "Consolidate enquiries from websites, ad campaigns, and portals into a single organized pipeline with clear status tracking."
        },
        {
            icon: "calendar",
            title: "Counselling Appointment Automation",
            description:
                "Streamline counselling session scheduling and automated reminders so counsellors spend time advising students rather than chasing slots."
        },
        {
            icon: "database",
            title: "CRM Integration",
            description:
                "Sync student enquiries directly with your admissions CRM and counsellor queues for rapid, consistent follow-ups."
        },
        {
            icon: "chart",
            title: "Admission Funnel Reporting",
            description:
                "Clear visibility into enquiry cost, course demand, counsellor response speed, and admission conversion metrics."
        }
    ],
    benefitsHeadline: "Why Educational Institutions Work With Scalix Labs",
    benefits: [
        {
            title: "Program-Level Discovery & Clarity",
            description:
                "Students and parents quickly find syllabus details, eligibility, career outcomes, and admission steps without navigating cluttered pages."
        },
        {
            title: "Faster Counsellor Response Workflows",
            description:
                "Replace scattered spreadsheets with structured student enquiry routing and automated counselling session scheduling."
        },
        {
            title: "Measurable Admission Pipeline",
            description:
                "Track every rupee of admission marketing from initial click and course page visit through to counsellor conversation and enrolment."
        }
    ],
    approachEyebrow: "Our Approach",
    approachHeadline: "Understand → Build → Attract → Capture → Counsel → Convert",
    approachStages: [
        {
            name: "Understand",
            description: "Analyze your academic offerings, target student demographics, intake calendar, and admissions process."
        },
        {
            name: "Build",
            description: "Develop high-trust institutional websites and dedicated course admission landing pages."
        },
        {
            name: "Attract",
            description: "Drive high-intent student and parent traffic via Google Ads, Meta campaigns, and organic SEO."
        },
        {
            name: "Capture",
            description: "Collect qualified student enquiries with course-specific forms and structured lead capture."
        },
        {
            name: "Counsel",
            description: "Automate enquiry routing, CRM syncing, and counselling appointment confirmations."
        },
        {
            name: "Convert",
            description: "Monitor funnel metrics across intake cycles and optimize campaigns for stronger enrolments."
        }
    ],
    relatedWork: [
        {
            name: "YUKTA VERSE",
            category: "EdTech & AI Learning Platform",
            summary:
                "Built an end-to-end digital learning platform from the ground up with clear program discovery, mentor trust sections, and structured learner consultation funnels.",
            href: "/work/yuktaverse"
        }
    ],
    faqs: [
        {
            question: "What types of educational organizations does Scalix Labs serve?",
            answer:
                "We work with colleges, universities, K-12 institutions, test-prep and coaching centres, professional training academies, and EdTech learning platforms."
        },
        {
            question: "Can you build dedicated landing pages for specific courses or intake batches?",
            answer:
                "Yes. Dedicated course and admission landing pages help present curriculum highlights, outcomes, and eligibility clearly for each program while improving campaign conversion rates."
        },
        {
            question: "How do you help reduce delayed counsellor follow-ups?",
            answer:
                "We connect your website and ad enquiry sources directly to structured student enquiry management workflows, CRM pipelines, and automated counselling appointment scheduling so counsellors receive organized leads right away."
        },
        {
            question: "Can we track which campaigns generate actual student enrolments?",
            answer:
                "Yes. We implement funnel tracking and admission reporting so your leadership team can compare performance across Google Ads, Meta campaigns, and organic search by course and intake."
        }
    ],
    ctaHeadline: "Let's Create a Better Digital Journey for Your Students.",
    ctaDescription:
        "Tell us about your institution and admission requirements.",
    ctaHighlights: [
        "Program-focused websites and admission landing pages",
        "Structured student enquiry management and counselling automation",
        "Transparent reporting across every intake campaign"
    ],
    enquiryForm: {
        industryName: "Education",
        sourceLabel: "Education Growth Landing Page",
        submitButtonText: "Discuss Your Requirements",
        organizationLabel: "Institution",
        organizationPlaceholder: "School, college, academy, or coaching centre name",
        showDesignationField: true,
        designationLabel: "Designation",
        designationPlaceholder: "e.g., Director, Principal, Admissions Head",
        emailLabel: "Email",
        typeFieldLabel: "Institution Type",
        typeFieldKey: "InstitutionType",
        typeOptions: [
            { label: "University / College", value: "University / College" },
            { label: "K-12 School", value: "K-12 School" },
            { label: "Coaching Centre / Test Prep", value: "Coaching Centre / Test Prep" },
            { label: "Vocational / Skill Training Academy", value: "Vocational / Skill Training Academy" },
            { label: "EdTech / Online Learning Platform", value: "EdTech / Online Learning Platform" },
            { label: "Other Educational Institution", value: "Other Educational Institution" }
        ],
        websiteLabel: "Website",
        requirementsPlaceholder:
            "Tell us about your institution, programs offered, admission cycle, and what you want to achieve..."
    }
};

const educationSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Education Digital Growth Solutions",
    provider: {
        "@type": "Organization",
        name: "Scalix Labs",
        url: "https://www.scalixlabs.in"
    },
    areaServed: "IN",
    serviceType: [
        "Education Website Development",
        "Course & Admission Landing Pages",
        "Google & Meta Advertising",
        "Admission Lead Generation",
        "SEO & Organic Visibility",
        "Student Enquiry Management",
        "Counselling Appointment Automation",
        "CRM Integration",
        "Admission Funnel Reporting"
    ],
    description:
        "Digital growth solutions for educational institutions, coaching centres, and training academies—improving digital presence, student enquiries, and admission workflows.",
    url: "https://www.scalixlabs.in/education-growth"
};

export default function EducationGrowthPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(educationSchema) }}
            />
            <IndustryLandingPage config={educationConfig} />
        </>
    );
}

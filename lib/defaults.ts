export const DEFAULT_JOBS = [
    {
        title: "Full-Stack Next.js Developer",
        slug: "full-stack-nextjs-developer",
        department: "Engineering",
        location: "Bengaluru / Hybrid",
        type: "Full-Time",
        experience: "1–3 Years",
        summary:
            "Build high-converting web platforms, custom business portals, and scalable full-stack applications using Next.js, TypeScript, Tailwind CSS, and Prisma.",
        responsibilities:
            "Architect and ship fast, SEO-friendly Next.js App Router applications\nCollaborate directly with growth and design leads to build conversion-focused interfaces\nBuild clean REST APIs, database schemas, and CRM/WhatsApp integrations\nOptimize Core Web Vitals, accessibility, and mobile responsiveness",
        requirements:
            "Strong proficiency in React, Next.js (App Router), TypeScript, and Tailwind CSS\nHands-on experience with SQL/PostgreSQL/SQLite and Prisma ORM\nUnderstanding of technical SEO, Schema.org markup, and performance optimization\nPortfolio or GitHub demonstrating shipped production web projects",
        isActive: true
    },
    {
        title: "AI & Workflow Automation Engineer",
        slug: "ai-workflow-automation-engineer",
        department: "AI & Automation",
        location: "Bengaluru / Remote",
        type: "Full-Time",
        experience: "1–3 Years",
        summary:
            "Analyze small and medium business processes and engineer practical AI automation workflows that eliminate repetitive manual tasks and save teams time and money.",
        responsibilities:
            "Map client business processes to identify repetitive operational bottlenecks\nDesign and deploy reliable AI and API automation pipelines around client tools\nIntegrate enquiry forms, CRMs, spreadsheets, email, and WhatsApp notifications\nDocument workflows and provide ongoing optimization for client teams",
        requirements:
            "Strong experience building business process automations, webhooks, and API integrations\nFamiliarity with modern LLM APIs, prompt engineering, and structured data extraction\nAbility to translate non-technical client workflows into clean automated systems\nClear communication and ownership mindset",
        isActive: true
    },
    {
        title: "Performance Marketing Specialist",
        slug: "performance-marketing-specialist",
        department: "Growth Marketing",
        location: "Bengaluru / Hybrid",
        type: "Full-Time",
        experience: "1–4 Years",
        summary:
            "Plan, launch, and scale intent-driven Google Ads and Meta Ads campaigns across Real Estate, Healthcare, and Education clients.",
        responsibilities:
            "Structure full-funnel Google Search, Display, and Meta lead generation campaigns\nCollaborate on landing page conversion optimization and creative testing\nConfigure GA4, pixels, and conversion tracking for accurate enquiry attribution\nDeliver clear weekly performance insights focused on qualified lead cost and ROI",
        requirements:
            "Proven track record managing Google Ads and Meta Ads for lead generation businesses\nExperience in Real Estate, Healthcare, or Education verticals is a strong advantage\nAnalytical mindset with comfort in GA4, conversion tracking, and funnel reporting\nStrong copywriting instincts for ad creatives and landing headlines",
        isActive: true
    },
    {
        title: "UI/UX & Conversion Web Designer",
        slug: "ui-ux-conversion-designer",
        department: "Design",
        location: "Remote / Hybrid",
        type: "Full-Time / Contract",
        experience: "1–3 Years",
        summary:
            "Design clean, editorial, high-converting web experiences and digital interfaces that communicate brand value and guide visitors to take action.",
        responsibilities:
            "Design modern wireframes, visual systems, and responsive page layouts in Figma\nPartner with engineers to ensure crisp typography, spacing, and subtle motion\nCreate industry-specific landing pages for Real Estate, Healthcare, and Education\nContinuously improve visual hierarchy and conversion clarity across client sites",
        requirements:
            "Strong Figma portfolio showcasing modern web/SaaS or editorial consultancy designs\nDeep understanding of typography, grid systems, contrast, and responsive layouts\nAbility to design for business conversion rather than purely decorative visuals\nFamiliarity with Tailwind CSS and modern frontend capabilities",
        isActive: true
    }
];

export const DEFAULT_BLOGS = [
    {
        title: "How Small & Medium Businesses Save Time and Money With Process-Based AI Automation",
        slug: "smb-process-based-ai-automation",
        category: "AI Automation",
        excerpt:
            "Why successful AI adoption starts with studying your existing daily business workflow—and automating repetitive work without disrupting your team.",
        content:
            "## Start With Your Process, Not Random Tools\n\nMany small and medium businesses hear about AI and feel pressured to buy complex tools their team never ends up using. The real return comes when automation is built strictly around how your business already operates.\n\n## Spotting Repetitive Bottlenecks\n\nEvery growing business has daily tasks that consume skilled staff time: copying enquiries between forms and spreadsheets, sending routine follow-ups, coordinating appointment confirmations, and compiling manual status updates.\n\n## The Compounding Impact\n\nWhen repetitive tasks run reliably in the background, your team makes fewer manual errors, responds faster to prospects, and focuses their energy on customer relationships and revenue growth.",
        author: "Scalix Labs Team",
        readTime: "4 min read",
        coverImage: "/images/education-growth.jpg",
        isPublished: true,
        seoTitle: "Process-Based AI Automation for Small & Medium Businesses | Scalix Labs",
        seoDescription:
            "Learn how small and medium businesses eliminate repetitive daily work and reduce operational costs through process-driven AI automation."
    },
    {
        title: "Turning Property Interest Into Qualified Site Visits: A Digital Blueprint for Real Estate",
        slug: "real-estate-digital-growth-blueprint",
        category: "Real Estate Growth",
        excerpt:
            "How builders, developers, and property consultancies connect high-trust websites, local SEO, and structured lead workflows to capture serious buyers.",
        content:
            "## Why Property Websites Lose Serious Buyers\n\nMost buyers research multiple developments online before ever speaking to a sales advisor. If your website fails to clearly present project value, location advantages, and configuration details, qualified buyers move on.\n\n## Connecting Discovery to Follow-Up\n\nGenerating clicks is only half the equation. Leads scattered across portals, ad forms, and messaging apps lead to delayed responses. Connecting project landing pages directly with CRM workflows and WhatsApp notifications keeps every enquiry moving toward a site visit.",
        author: "Scalix Labs Team",
        readTime: "5 min read",
        coverImage: "/images/real-estate-growth.jpg",
        isPublished: true,
        seoTitle: "Real Estate Digital Growth Blueprint | Scalix Labs",
        seoDescription:
            "A practical digital growth framework for real estate developers and property businesses covering websites, ads, local SEO, and CRM automation."
    },
    {
        title: "SEO, GEO & AIO Explained: Getting Your Business Recommended by Both Google and AI Engines",
        slug: "seo-geo-aio-explained-for-businesses",
        category: "SEO & GEO",
        excerpt:
            "Understanding how search visibility has evolved beyond traditional blue links—and how structured data, clean HTML, and llms.txt position your brand for AI search.",
        content:
            "## Beyond Traditional Keywords\n\nToday's buyers don't just type two-word keywords into Google—they ask detailed questions to ChatGPT, Perplexity, Claude, and Google AI Overviews.\n\n## What Makes AI Engines Recommend a Business?\n\n1. **Crawlable HTML & Speed**: Important service details and FAQs must live in server-rendered HTML, not hidden behind unmounted client state.\n2. **Entity Clarity (Schema.org JSON-LD)**: Structured Organization, Service, and FAQPage schemas tell search and AI parsers exactly what you offer and who you serve.\n3. **Machine-Readable Summaries (llms.txt)**: Providing concise, accurate summaries at /llms.txt and /llms-full.txt helps AI agents ingest your services and case studies cleanly.",
        author: "Scalix Labs Team",
        readTime: "5 min read",
        coverImage: "/images/healthcare-growth.jpg",
        isPublished: true,
        seoTitle: "SEO, GEO & AIO Explained for Modern Businesses | Scalix Labs",
        seoDescription:
            "How technical SEO, Generative Engine Optimization (GEO), and AI Optimization (AIO) work together to make your website visible on Google and AI assistants."
    }
];

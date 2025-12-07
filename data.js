const toolsData = [
    {
        name: "HubSpot Marketing Hub",
        category: "Marketing Automation",
        description: "All-in-one platform: landing pages, emails, forms, campaigns, ads, and AI tools",
        summary: "HubSpot Marketing Hub is a comprehensive marketing automation platform. Create landing pages, emails, forms, and campaigns. Includes Breeze AI tools for content generation, lead qualification, and automated workflows.",
        plan: "Enterprise",
        cost: "$3,600/mo",
        link: "https://hubspot.com",
        features: [
            "Landing Pages - Drag-and-drop builder with analytics",
            "Marketing Emails - Design, automate, and track",
            "Forms - Embedded, standalone, or pop-up",
            "Campaign Management - Aggregate all assets, track ROI",
            "List Management - Dynamic and static segmentation",
            "Event Management - Registration & automation",
            "Social Media Management - Schedule & publish",
            "Ads Management - Google, FB, LinkedIn tracking",
            "Monitoring & Reporting - Real-time dashboards, custom reports, attribution tracking"
        ],
        marketingImpact: [
            "Unified Marketing Platform - All tools in one place",
            "Lead Generation & Nurturing automation",
            "Multi-Channel Campaign Tracking",
            "CRM Integration for full funnel visibility",
            "AI-Powered Content & Insights"
        ],
        aiFeatures: [
            "Breeze Copilot - AI assistant across HubSpot",
            "Breeze Agents - Autonomous lead qualification & support",
            "Content Assistant - Drafts, writes, rewrites content",
            "Campaign Assistant - Generates cohesive campaign copy",
            "AI Image Generator - Text-to-image in editors",
            "SEO Recommendations - Prioritized fixes",
            "AI Report Assistant - Natural language reports",
            "ChatSpot - Conversational AI for CRM"
        ],
        pricing: [
            { plan: "Free Tools", cost: "$0", details: "Basic forms, email, landing pages" },
            { plan: "Starter", cost: "$20/mo", details: "1,000 contacts, remove branding, email automation" },
            { plan: "Professional", cost: "$890/mo", details: "2,000 contacts, campaigns, SEO, social, automation" },
            { plan: "Enterprise", cost: "$3,600/mo", details: "10,000 contacts, advanced reporting, predictive lead scoring" }
        ],
        docs: "https://knowledge.hubspot.com/"
    },
    {
        name: "Google Gemini & AI Studio",
        category: "AI Content Creation",
        description: "AI for content drafting, data analysis, and deep integration with Google Workspace",
        summary: "Google's flagship AI that understands text, images, audio, and video. Built into Gmail, Docs, Sheets, and Slides for seamless workflow integration. AI Studio provides API access for custom applications.",
        plan: "Business",
        cost: "$24/user/mo",
        link: "https://gemini.google.com",
        features: [
            "Multimodal Capabilities (Text, Image, Audio, Video)",
            "Google Workspace Integration (Docs, Gmail, Sheets, Slides, Meet)",
            "Gems - Custom AI Personas for specific tasks",
            "Deep Research - Comprehensive reports with sources",
            "Imagen 3 - High-quality image generation",
            "Veo 2 - AI video generation",
            "Nano Banana Pro - Studio-quality AI image generation and editing with precision control",
            "1 Million Token Context Window",
            "AI Studio - Prompt prototyping & API access",
            "Fine-Tuning on custom data",
            "Canvas Artifacts - Create and share interactive artifacts (code, documents, visuals)",
            "NotebookLM Integration - Research assistant with Audio Overviews"
        ],
        marketingImpact: [
            "Gemini 3.0 Pro - Advanced reasoning for complex campaign strategies and data analysis",
            "Gemini 2.0 Flash - Fast, cost-effective model for high-volume content generation",
            "Nano Banana Pro - Create and edit studio-quality marketing visuals, product images, and campaign graphics with AI",
            "Veo 2 Video Generation - Create professional marketing videos from text prompts",
            "Imagen 3 - Generate on-brand visuals for campaigns without designers",
            "Canvas Artifacts - Create shareable interactive content (landing pages, calculators, presentations)",
            "Deep Research - Instant competitor analysis and market research reports",
            "Gems (Custom Personas) - Train AI on brand voice for consistent messaging",
            "Workspace Integration - Draft emails, presentations, and reports directly in Google apps",
            "NotebookLM - Turn reports and documents into podcast-style audio content"
        ],
        pricing: [
            { plan: "Gemini Free", cost: "$0", details: "Standard model, limited features" },
            { plan: "Gemini Advanced", cost: "$19.99/mo", details: "Individual - Gemini 1.5 Pro, Gems, Deep Research, 2TB storage" },
            { plan: "Gemini Business", cost: "$24/user/mo", details: "Workspace integration, enterprise security, data protection" },
            { plan: "Gemini Enterprise", cost: "$36/user/mo", details: "Business + Unlimited Meet usage, advanced compliance" }
        ],
        docs: "https://workspace.google.com/solutions/ai/"
    },
    {
        name: "ChatGPT + Sora",
        category: "AI Content Creation",
        description: "AI copywriting, custom GPTs, DALL-E 3 image generation, and Sora video creation",
        summary: "OpenAI's flagship products combining advanced language models with image and video generation. Create custom AI assistants, generate visuals, analyze data, and produce video content all in one ecosystem.",
        plan: "Team",
        cost: "$25/user/mo",
        link: "https://openai.com/chatgpt",
        features: [
            "GPT-4o - Advanced reasoning & multimodal input",
            "Custom GPTs - Specialized AI assistants",
            "DALL-E 3 - High-quality image generation",
            "Advanced Data Analysis - Upload & analyze files",
            "Web Browsing - Real-time information access",
            "Canvas - Collaborative writing workspace",
            "Sora - Text-to-video generation (up to 60s)",
            "Image-to-Video & Video editing capabilities"
        ],
        marketingImpact: [
            "Accelerated Copywriting - First drafts in seconds",
            "Consistent Brand Voice with Custom GPTs",
            "On-Demand Visual Assets with DALL-E 3",
            "Data-Driven Decisions without Excel expertise",
            "Revolutionary Video Content with Sora"
        ],
        pricing: [
            { plan: "Free", cost: "$0", details: "Limited GPT-4o, basic features" },
            { plan: "Plus", cost: "$20/mo", details: "GPT-4o, DALL-E 3, 50 Sora videos/mo (720p, 5s)" },
            { plan: "Pro", cost: "$200/mo", details: "Unlimited GPT-4o, 500 Sora videos/mo (1080p, 60s)" },
            { plan: "Team", cost: "$25/user/mo", details: "Plus + Admin console, shared GPTs, data privacy" },
            { plan: "Enterprise", cost: "Contact Sales", details: "SSO, SCIM, unlimited usage, custom retention" }
        ],
        docs: "https://help.openai.com/"
    },
    {
        name: "NotebookLM",
        category: "AI Research & Knowledge",
        description: "AI-powered research assistant that analyzes your documents and creates Audio Overviews (podcasts)",
        summary: "Google's NotebookLM is an AI research assistant that lets you upload documents, PDFs, websites, and YouTube videos, then ask questions and get cited answers. Features Audio Overview to automatically generate podcast-style discussions of your content.",
        plan: "Free (Plus available)",
        cost: "$0 (Plus: $20/mo)",
        link: "https://notebooklm.google.com",
        features: [
            "Upload Sources - PDFs, Google Docs, websites, YouTube videos, audio files",
            "AI Q&A with Citations - Ask questions, get answers with source references",
            "Audio Overview - Generate podcast-style audio discussions of your content",
            "Notebook Guides - Auto-generated FAQs, study guides, timelines",
            "Multi-Source Analysis - Cross-reference up to 50 sources per notebook",
            "Inline Citations - Every response links back to source material",
            "Share & Collaborate - Share notebooks and audio overviews with team",
            "Google Workspace Integration"
        ],
        marketingImpact: [
            "Rapid Research Synthesis - Analyze competitor reports, market research instantly",
            "Content Repurposing - Turn whitepapers/reports into podcast content",
            "Training Material Creation - Generate study guides from documentation",
            "Meeting Prep - Upload transcripts, get key insights and summaries",
            "Knowledge Base Building - Centralize team knowledge with AI access"
        ],
        pricing: [
            { plan: "Free", cost: "$0", details: "100 notebooks, 50 sources/notebook, 50 Audio Overviews/day, shared team notebooks" },
            { plan: "Plus", cost: "$20/mo", details: "500 notebooks, 300 sources/notebook, 500 Audio Overviews/mo, customizable AI style, priority access" },
            { plan: "Business (via Google Workspace)", cost: "Included", details: "Available with Google Workspace Business/Enterprise, admin controls, data governance" }
        ],
        docs: "https://support.google.com/notebooklm"
    },
    {
        name: "Canva",
        category: "Visual Design",
        description: "Design platform with Brand Kit, Magic Studio AI tools, and team collaboration",
        summary: "Canva is a visual design platform that enables teams to create professional graphics, presentations, videos, and more without specialized design skills. Features powerful AI tools and brand management.",
        plan: "Teams",
        cost: "$10/user/mo",
        link: "https://www.canva.com",
        features: [
            "Drag-and-Drop Editor - No design experience required",
            "250,000+ Professional Templates",
            "100+ Million Stock Photos, Videos, Audio",
            "Video Editor with timeline & transitions",
            "Brand Kit - Colors, fonts, logos, templates",
            "Brand Templates with locked elements",
            "Approval Workflows",
            "Content Planner - Schedule to social media",
            "Magic Studio AI Tools"
        ],
        marketingImpact: [
            "Democratized Design - Non-designers create pro assets",
            "Brand Consistency at Scale",
            "Rapid Content Production with AI tools",
            "Reduced Stock Photo Costs",
            "Multi-Format Efficiency with Magic Resize"
        ],
        aiFeatures: [
            "Magic Design - AI generates complete designs",
            "Magic Write - AI copywriting assistant",
            "Magic Eraser - Remove objects from photos",
            "Magic Expand - Extend images with AI",
            "Magic Resize - Instant multi-platform resizing",
            "Magic Animate - Auto-animate elements",
            "Background Remover",
            "Text-to-Image generation"
        ],
        pricing: [
            { plan: "Free", cost: "$0", details: "Basic editor, 250k templates, 5GB storage" },
            { plan: "Pro", cost: "$15/user/mo", details: "100M+ stock assets, Magic Studio, 1TB storage" },
            { plan: "Teams", cost: "$10/user/mo", details: "Pro + Full Brand Kit, approval workflows, collaboration" },
            { plan: "Enterprise", cost: "Contact Sales", details: "SSO, advanced controls, unlimited storage, API" }
        ],
        docs: "https://www.canva.com/help/"
    },
    {
        name: "Riverside",
        category: "Video/Podcast Recording",
        experimental: true,
        description: "Studio-quality remote recording with AI-powered Magic Clips for instant social media content",
        summary: "Riverside is a studio-quality video and audio recording platform designed for remote teams. Records locally on each device to avoid internet quality issues, with powerful AI tools for content repurposing.",
        plan: "Pro (Recommended)",
        cost: "$24/user/mo",
        link: "https://riverside.fm",
        features: [
            "Local 4K Video Recording on each participant's device",
            "Magic Clips (AI) - Automatically creates social media clips",
            "AI Transcriptions in 100+ languages",
            "Text-Based Video Editing - Edit video by editing transcript",
            "Social Media Resizing for all platforms",
            "Live Streaming & Webinars to YouTube, LinkedIn, Facebook",
            "Built-in Teleprompter"
        ],
        marketingImpact: [
            "Streamlined Content Repurposing - One webinar = dozens of social clips",
            "Professional Quality Remote Content - Elevates brand perception",
            "Efficient Editing Workflow - Non-editors can trim content",
            "SEO & Accessibility via AI Transcriptions"
        ],
        pricing: [
            { plan: "Free", cost: "$0", details: "2 hrs separate tracks, watermarked video" },
            { plan: "Pro", cost: "$24/mo", details: "15 hrs/mo, 4K, no watermark, AI transcriptions, Magic Clips" },
            { plan: "Live", cost: "$34/mo", details: "Pro + Live streaming, audience call-ins" },
            { plan: "Webinar", cost: "$79/mo", details: "Live + Up to 100 attendees, lead capture, CRM integrations" },
            { plan: "Business", cost: "Contact Sales", details: "Up to 10,000 attendees, SSO, API, CSM" }
        ],
        docs: "https://support.riverside.com/hc/en-us"
    },
    {
        name: "Stripo",
        category: "Email Marketing",
        description: "Drag-and-drop email template builder with 70+ ESP integrations and AMP for Email",
        summary: "Stripo is a dedicated email template builder that enables marketers to create professional, responsive emails without coding. Features modular design, brand guidelines enforcement, and one-click export to major ESPs (Email Service Providers like Mailchimp, HubSpot, Salesforce) or download HTML for use in Outlook.",
        plan: "Pro",
        cost: "$95/mo (10 users)",
        link: "https://stripo.email",
        features: [
            "Drag-and-Drop Editor with pre-built blocks",
            "HTML Code Editor for advanced users",
            "AMP for Email - Interactive carousels, forms in inbox",
            "Modular Email Design - Reusable components",
            "Brand Guidelines Kit - Colors, fonts, logos",
            "1500+ Pre-Built Templates",
            "70+ ESP Integrations (Mailchimp, HubSpot, Salesforce, etc.)",
            "Outlook Export - Design in Stripo, export HTML and send via Outlook",
            "Real-Time Collaboration with comments",
            "AI Writing Assistant"
        ],
        marketingImpact: [
            "Reduced Production Time - Minutes instead of hours",
            "Increased Engagement with AMP emails",
            "Brand Consistency at Scale",
            "Faster Campaign Launches via ESP integrations",
            "Lower Design Dependency",
            "Outlook Workflow - Team can design emails in Stripo and send independently via Outlook"
        ],
        pricing: [
            { plan: "Free", cost: "$0", details: "1 user, 4 exports/month, 5 saved emails" },
            { plan: "Basic", cost: "$15/mo", details: "1 user, 50 exports/month, email support" },
            { plan: "Medium", cost: "$45/mo", details: "5 users, 150 exports/month, version history" },
            { plan: "Pro", cost: "$95/mo", details: "10 users, 300 exports/month, unlimited saved emails" },
            { plan: "Prime", cost: "$185/mo", details: "Unlimited users, 600 exports/month, dedicated manager" },
            { plan: "Enterprise", cost: "Contact Sales", details: "SSO, SLA, custom integrations" }
        ],
        docs: "https://support.stripo.email/"
    },
    {
        name: "Wispr Flow",
        category: "Voice-to-Text",
        description: "AI dictation that turns speech into polished writing - 4x faster than typing",
        summary: "Wispr Flow is an AI-powered voice-to-text tool that works across all applications. Speak naturally and Flow transcribes, removes filler words, fixes grammar, and formats text. 4x faster than typing.",
        plan: "Pro",
        cost: "$12/user/mo",
        link: "https://wisprflow.ai",
        features: [
            "Universal Voice Dictation - Works in any app",
            "AI Auto-Edits - Removes filler words, fixes grammar",
            "4x Faster Than Typing (220 vs 45 wpm)",
            "Personal Dictionary - Learns your jargon",
            "Snippet Library - Voice shortcuts for text",
            "Different Tones per App",
            "100+ Languages with auto-detection",
            "Command Mode - Voice commands for editing",
            "Cross-Device Sync (Mac, Windows, iPhone)",
            "HIPAA-Ready & Privacy Mode"
        ],
        marketingImpact: [
            "Drastically Faster Content Creation",
            "Brain-to-Doc Without Friction",
            "Email Inbox Zero - Speak replies instantly",
            "Consistent Messaging with Snippets",
            "Accessibility for RSI/carpal tunnel"
        ],
        pricing: [
            { plan: "Basic (Free)", cost: "$0", details: "2,000 words/week, custom dictionary, snippets" },
            { plan: "Pro", cost: "$12/user/mo", details: "Unlimited words, Command Mode, team collaboration" },
            { plan: "Enterprise", cost: "Contact Sales", details: "SOC 2 Type II, ISO 27001, SSO, advanced dashboards" }
        ],
        docs: "https://docs.wisprflow.ai/"
    },
    {
        name: "Microsoft Copilot Studio",
        category: "AI Automation",
        experimental: true,
        description: "Build custom AI agents for internal knowledge base and customer support automation",
        summary: "Microsoft Copilot Studio is a low-code platform for building AI-powered conversational agents. Connect to SharePoint, websites, and custom APIs to create 24/7 customer engagement and internal knowledge bots.",
        plan: "Prepaid Pack",
        cost: "~$200/mo (25,000 credits)",
        link: "https://microsoft.com/copilot",
        features: [
            "No-Code Agent Builder with visual interface",
            "Generative AI Conversations using LLMs",
            "Knowledge Sources - SharePoint, websites, files, APIs",
            "Custom Topics & Actions",
            "Microsoft Graph Grounding - M365 data integration",
            "Multi-Channel Deployment (Teams, websites, Facebook)",
            "Power Platform Integration",
            "Analytics Dashboard",
            "Handoff to Live Agents"
        ],
        marketingImpact: [
            "24/7 Customer Engagement on website/social",
            "Internal Knowledge Bot for team FAQs",
            "Lead Qualification & Capture automation",
            "Event Registration & Support bots",
            "Content Request Automation"
        ],
        pricing: [
            { plan: "Trial", cost: "Free (60 days)", details: "Full access to build/test, cannot publish" },
            { plan: "Prepaid Pack", cost: "~$200/mo", details: "25,000 Copilot Credits/month, tenant license" },
            { plan: "Pay-As-You-Go", cost: "Variable", details: "Azure billing, pay for actual usage" },
            { plan: "M365 Copilot", cost: "Included", details: "If org has M365 Copilot licenses, Teams usage included" }
        ],
        creditUsage: [
            { action: "Classic Answer", credits: "1 credit" },
            { action: "Generative Answer", credits: "2 credits" },
            { action: "Agent Action", credits: "5 credits" },
            { action: "Graph Grounding", credits: "10 credits" },
            { action: "AI Tools Premium", credits: "100 credits" }
        ],
        docs: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/"
    }
];

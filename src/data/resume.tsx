import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Maryan Ali",
  initials: "MA",
  url: "https://maryan-portfolio.vercel.app",
  location: "Toronto, ON",
  locationLink: "https://www.google.com/maps/place/toronto",
  description:
    "Product & Business Systems Analyst • Onboarding, Chatbot & APIs • AI Agent Builder",
  summary:
    "My family sends money back home regularly, so I know firsthand what a confusing flow costs the person using it. That's the lens I bring to every product I work on.\n\nI'm a product and systems person with a CS degree from York and an engineer's habits. I started in Application Security at Scotiabank, then worked in product across three Canadian banks. Most recently I owned Simplii's customer-facing chatbot channel at CIBC as acting product owner. My manager wanted to convert me to full time, but the open headcount was at a senior level.\n\nToday I'm the Product Owner for **[Amal Express Money Transfer's](/blog/amal-transfers)** Toronto website, and I run digital operations for **[MAALIN Activewear](/blog/maalin-active)**, a modest activewear brand I co-launched with my partner Hana.\n\nI'm also AI-driven in how I work. I build my own agents with Claude and MCP, and I design validation checks so every AI output stays accurate to the source. Speed is only useful if it's right.",
  avatarUrl: "/me.png",
  skills: [
    // Product / Business (used temporarily by page.tsx)
    "Product Strategy",
    "Requirements Definition (PRDs)",
    "Roadmapping & Prioritization",
    "UX Research",
    "Usability Testing",
    "Product Analytics & KPIs",
    "Comparative Analysis & Trade-offs",
    "Experimentation & A/B Testing",
    "Stakeholder Collaboration",
    "Agile / Scrum",
    "QA, UAT & Release Validation",
    "Risk & Compliance Awareness",

    // Technical
    "TypeScript",
    "Jira",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "SQL",
    "PostgreSQL",
    "Git",
    "Tailwind CSS",
    "Confluence",
  ],
  productSkills: [
    "Product Requirements (PRDs)",
    "User Stories & Acceptance Criteria",
    "UAT & Regression Testing",
    "Roadmapping & Prioritization",
    "Root Cause Analysis",
    "User Research",
    "Funnel Analysis",
    "Stakeholder Management",
    "API Integrations",
    "AI Agents (Claude, MCP)",
  ],
  technicalSkills: [
    "JavaScript",
    "TypeScript",
    "SQL",
    "PostgreSQL",
    "Node.js",
    "Next.js",
    "React",
    "Git",
    "Tailwind CSS",
  ],
  technicalSkillLogos: [
    { name: "TypeScript", icon: "/logos/typescript.svg" },
    { name: "Jira", icon: "/logos/jira.svg" },
    { name: "JavaScript", icon: "/logos/javascript.svg" },
    { name: "React", icon: "/logos/react.svg" },
    { name: "Next.js", icon: "/logos/nextjs.svg" },
    { name: "Node.js", icon: "/logos/nodejs.svg" },
    { name: "SQL", icon: "/logos/sql.svg" },
    { name: "PostgreSQL", icon: "/logos/postgres.svg" },
    { name: "Git", icon: "/logos/git.svg" },
    { name: "Tailwind CSS", icon: "/logos/tailwind.svg" },
    { name: "Confluence", icon: "/logos/confluence.svg" },
  ],
  technical: {
    languages: ["TypeScript", "JavaScript", "SQL", "PostgreSQL"],
    frameworks: ["React", "Next.js", "Node.js"],
    tools: ["Jira", "Confluence", "Git", "Tailwind CSS"],

  },

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Case Studies" },
  ],
  contact: {
    email: "maryanay2000@gmail.com",
    tel: "+1 647-760-8381",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/mary-a1",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "http://www.linkedin.com/in/maryanali-",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:maryanay2000@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
      // ADS: {
      //   name: "Amina Designs Co",
      //   url: "https://aminadesignstudio.ca",
      //   icon: Icons.globe,
      //   navbar: true,
      // },

    },
  },

  work: [
    {
      company: "Amal Express Money Transfer",
      href: "https://amaltransfers.ca",
      location: "Toronto, ON",
      title: "Product Owner",
      logoUrl: "/amal.jpeg",
      start: "Jan 2026",
      end: "Present",
      description:
        "Own the product vision, roadmap and backlog for the Toronto branch website of a 3M+ customer money transfer network. Led discovery with the business owners, scoped the MVP, wrote 10+ user stories and ran UAT with 15 test cases, launching in 4 weeks. Set launch KPIs with the analytics team and documented the system for vendor handover.",
    },
    {
      company: "Simplii Financial",
      href: "https://www.simplii.com",
      location: "Toronto, ON",
      title: "Product Analyst Intern",
      logoUrl: "/simplii.png",
      start: "May 2025",
      end: "Dec 2025",
      description:
        "Owned Simplii's customer-facing chatbot channel end-to-end as acting product owner, accountable for PRDs, changes and releases. Led the chatbot workstream of the eBanking API change with 2 engineering and integration teams, delivered the Known As name feature across 3 channels, and designed 20+ pilot test cases for an overnight weekend release.",
    },
    {
      company: "Tangerine",
      href: "https://www.tangerine.ca",
      location: "Toronto, ON",
      title: "Digital Product Experience Intern",
      logoUrl: "/tangerine.jpeg",
      start: "May 2024",
      end: "Aug 2024",
      description:
        "Traced duplicate accounts in Refer a Friend to an unflagged KYC gap, defined validation rules and pitched a fix to leadership. Benchmarked onboarding against 10+ banks and synthesized IVR call data, customer feedback and stakeholder interviews to document onboarding friction.",
    },
    {
      company: "Scotiabank",
      href: "https://www.scotiabank.com",
      location: "Toronto, ON",
      title: "Digital Product Manager Intern",
      logoUrl: "/scotiabank.png",
      start: "Jan 2024",
      end: "Apr 2024",
      description:
        "Turned Bill 64 privacy obligations into system requirements with analytics and BSA partners, with zero audit issues. Owned a Profile Settings menu feature, defining calls to action and scope; it was adopted into the team roadmap.",
    },
    {
      company: "Scotiabank",
      href: "https://www.scotiabank.com",
      location: "Toronto, ON",
      title: "Application Security Engineer Intern",
      logoUrl: "/scotiabank.png",
      start: "Sept 2023",
      end: "Dec 2023",
      description:
        "Built a no-code security console aggregating platform health data across teams, used for reporting, monitoring and incident triage. Standardized incident escalation across UAT and production. This is also where I learned how to talk to engineering teams without making them want to throw their laptops.",
    },
  ],
  education: [
    {
      school: "York University",
      href: "https://www.yorku.ca",
      degree: "Bachelor of Science in Computer Science",
      logoUrl: "/york.png",
      start: "2020",
      end: "June 2025",
    },
    {
      school: "Lighthouse Labs",
      href: "https://www.lighthouselabs.ca",
      degree: "Diploma in Full Stack Web Development",
      logoUrl: "/lighthouse.png",
      start: "2022",
      end: "March 2023",
    },
  ],
  projects: [
    {
      title: "TraceReq - AI Requirements Assistant",
      href: "https://tracereq-three.vercel.app",
      dates: "Dec 2026",
      active: true,
      description:
        "Turns meeting transcripts into user stories, conflicts and open questions. AI drafts each item with a cited quote, then plain code checks every quote against the transcript, so invented requirements are caught before anyone approves them. Ends with a meeting recap, Jira CSV and a follow-up email.",
      technologies: [
        "Claude API",
        "LLM Verification",
        "Requirements Engineering",
        "Product Strategy",
        "Next.js",
        "Evals",
      ],
      links: [
        {
          type: "Live Demo",
          href: "https://tracereq-three.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Case Study",
          href: "/blog/tracereq",
          icon: <NotebookIcon className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/mary-a1/tracereq",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Maalin Activewear",
      href: "https://maalinactive.com",
      dates: "2025 - Present",
      active: true,
      description:
        "A modest activewear brand I co-launched with my partner Hana — she owns the brand and stocks the inventory; I run the digital operations on Shopify (product, UX, navigation, pricing, conversion). Live merchant context for everything I write about commerce and UX.",
      technologies: [
        "Shopify",
        "E-Commerce",
        "Conversion Optimization",
        "Product Strategy",
        "UX Research",
        "Funnel Analysis",
        "Brand Systems",
      ],
      links: [
        {
          type: "Case Study",
          href: "/blog/maalin-active",
          icon: <NotebookIcon className="size-3" />,
        },
        {
          type: "Website",
          href: "https://maalinactive.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Amal Transfers - Real-Time Transaction Platform",
      href: "https://amaltransfers.ca",
      dates: "Jan 2026 - Present",
      active: true,
      description:
        "The customer-facing website I own as Product Owner for a Toronto money transfer business. Live exchange rates, transparent fee breakdowns and a two-way calculator, built for people sending money to family.", technologies: [
          "Product Strategy",
          "UX",
          "Fintech",
          "Comparative Analysis",
          "Next.js",
          "Node.js",
        ],
      links: [
        {
          type: "Case Study",
          href: "/blog/amal-transfers",
          icon: <NotebookIcon className="size-3" />,
        },
        {
          type: "Website",
          href: "https://amaltransfers.ca",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "AI Job Search Agent",
      href: "",
      dates: "Mar 2026 - Present",
      active: true,
      description:
        "An agent I built with Claude and MCP that ranks new job postings daily, tracks applications on a dashboard and drafts tailored documents in Google Drive, with validation checks that keep outputs accurate to source material.",
      technologies: ["Claude", "MCP", "AI Agents", "Google Drive", "Prompt Design"],
      links: [],
      image: "",
      video: "",
    },
    // {
    //   title: "PharmAli - Scalable Web Platform MVP",
    //   href: "https://github.com/IrhaAli/PharmAli",
    //   dates: "2023",
    //   active: false,
    //   description:
    //     "A healthcare-focused product concept exploring medication management and accessibility. Led problem framing, UX decisions, and feature prioritization, supported by a full-stack implementation.",
    //   technologies: [
    //     "Product Thinking",
    //     "UX Research",
    //     "Healthcare",
    //     "React",
    //     "Node.js",
    //   ],
    //   links: [
    //     {
    //       type: "GitHub",
    //       href: "https://github.com/IrhaAli/PharmAli",
    //       icon: <Icons.github className="size-3" />,
    //     },
    //   ],
    //   image: "",
    //   video: "",
    // },
    // {
    //   title: "Scheduler",
    //   href: "https://github.com/mary-a1/scheduler",
    //   dates: "2023",
    //   active: false,
    //   description:
    //     "A scheduling application built to handle real-world constraints such as availability, conflicts, and state management. Focused on clean data modeling and predictable system behavior.",
    //   technologies: [
    //     "System Design",
    //     "Data Modeling",
    //     "APIs",
    //     "JavaScript",
    //   ],
    //   links: [
    //     {
    //       type: "GitHub",
    //       href: "https://github.com/mary-a1/scheduler",
    //       icon: <Icons.github className="size-3" />,
    //     },
    //   ],
    //   image: "",
    //   video: "",
    // },
    // {
    //   title: "Quiz App",
    //   href: "https://github.com/mary-a1/Quiz-App",
    //   dates: "2022",
    //   active: false,
    //   description:
    //     "An interactive quiz application built to strengthen fundamentals in state management, user interaction, and component-based UI design.",
    //   technologies: [
    //     "JavaScript",
    //     "React",
    //     "UI Logic",
    //   ],
    //   links: [
    //     {
    //       type: "GitHub",
    //       href: "https://github.com/mary-a1/Quiz-App",
    //       icon: <Icons.github className="size-3" />,
    //     },
    //   ],
    //   image: "",
    //   video: "",
    // },
  ],

} as const;

export const contact = {
  email: "lamatamangs@warhawks.ulm.edu",
  github: "https://github.com/SanDAce07",
  linkedin: "https://www.linkedin.com/in/sandesh-lama-tamang-521410262",
};

export const capabilities = [
  "Account reconciliation",
  "Accounts receivable",
  "Cash application",
  "Audit workpapers",
  "Substantive testing",
  "Internal controls",
  "Microsoft Power BI",
  "Microsoft Excel",
  "Tableau",
  "SQL",
  "Python",
  "Accounting information systems",
];

export type ProjectVisual = "louisiana" | "aging" | "accounting" | "grc" | "portfolio";

export interface Project {
  number: string;
  title: string;
  category: string;
  summary: string;
  work: string[];
  methods: string[];
  tools: string[];
  href: string;
  linkLabel: string;
  visual: ProjectVisual;
}

export const projects: Project[] = [
  {
    number: "01",
    title: "Louisiana Governmental Audit Findings",
    category: "Tableau · Governmental audit",
    summary: "Across 60 local audit reports, half had no financial statement findings. The other half contained 65. This dashboard lets reviewers investigate where findings recur.",
    work: [
      "Organized five years of reports from 12 local governments.",
      "Classified findings by category, severity and repeat status.",
      "Linked the analysis to audit records and a source registry.",
    ],
    methods: ["Classification", "Source tracing", "Trend analysis"],
    tools: ["Tableau", "Excel"],
    href: "https://github.com/SanDAce07/accounting-projects-portfolio/tree/main/audit-projects/louisiana-audit-findings",
    linkLabel: "Explore the audit dashboard",
    visual: "louisiana",
  },
  {
    number: "02",
    title: "Accounts Receivable Aging",
    category: "Tableau · Collections",
    summary: "Which customers should collections contact first? Select an aging bucket to see overdue balances and the invoices behind them.",
    work: [
      "Grouped sample invoices by days past due.",
      "Compared the five largest overdue balances.",
      "Flagged credit balances and missing due dates for review.",
    ],
    methods: ["Aging analysis", "Exception review"],
    tools: ["Tableau", "Excel"],
    href: "https://github.com/SanDAce07/accounting-projects-portfolio/tree/main/accounts-receivable/ar-aging-dashboard",
    linkLabel: "Explore the aging dashboard",
    visual: "aging",
  },
  {
    number: "03",
    title: "Accounting & Audit Projects Portfolio",
    category: "Accounting workflows · Audit documentation",
    summary:
      "A collection of practical projects that connects accounting procedures, supporting records, validation, and review-ready documentation.",
    work: [
      "Linked trial balances to financial statements and examined three years of Trex results.",
      "Applied audit confirmation procedures and documented alternative procedures and conclusions.",
      "Developed SQL checks and reusable workpaper structures to validate and explain the work performed.",
    ],
    methods: [
      "Reconciliation",
      "Validation",
      "Audit evidence",
      "Workpaper documentation",
    ],
    tools: ["Microsoft Excel", "PostgreSQL", "Audit workpapers"],
    href: "https://github.com/SanDAce07/accounting-projects-portfolio",
    linkLabel: "View project repository",
    visual: "accounting",
  },
  {
    number: "04",
    title: "GRC & IT Audit Toolkit",
    category: "Controls · Systems · Automation",
    summary:
      "A set of documented audit utilities and templates that applies information-systems thinking to repeatable control testing.",
    work: [
      "Developed tools for access review, change-log sampling, risk assessment, and receivables aging.",
      "Tested the utilities with sample inputs and documented how reviewers can interpret the outputs.",
      "Connected ITGC concepts, control objectives, exceptions, and remediation tracking in reusable workpapers.",
    ],
    methods: [
      "Automation",
      "Repeatable testing",
      "Exception review",
      "Control documentation",
    ],
    tools: ["Python", "GRC", "ITGC", "Risk and control matrices"],
    href: "https://github.com/SanDAce07/grc-audit-toolkit",
    linkLabel: "View project repository",
    visual: "grc",
  },
  {
    number: "05",
    title: "Professional Portfolio Website",
    category: "Portfolio engineering · Content design",
    summary:
      "A recruiter-focused website that organizes accounting, audit, analytics, and systems work into a clear multi-page professional story.",
    work: [
      "Translated project documentation into concise case-study narratives.",
      "Designed responsive navigation and accessible page structures for desktop and mobile visitors.",
      "Configured production metadata, social previews, routing, and deployment for Vercel.",
    ],
    methods: [
      "Information architecture",
      "Accessible interaction",
      "Professional writing",
      "Responsive design",
    ],
    tools: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    href: "https://github.com/SanDAce07/sandesh-portfolio",
    linkLabel: "View project repository",
    visual: "portfolio",
  },
];

export interface ExperienceRole {
  id: string;
  index: string;
  company: string;
  role: string;
  period: string;
  statusLabel: string;
  summary: string;
  responsibilities: string[];
  recognition?: string;
}

export interface ExpertiseCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  year: string;
  degree: string;
  fullTitle: string;
}

export interface AchievementItem {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const PROFILE = {
  name: "Tanmay Mulwande",
  monogram: "TM",
  position:
    "Senior Analyst | P&C Insurance Operations | Claims Management | Process Excellence",
  headlineLead: "Driving Operational Excellence Through",
  headlineAccent: "Precision and Experience.",
  heroDescription:
    "Experienced insurance operations professional specialising in policy administration, claims management, stakeholder coordination and continuous process improvement.",
  experienceLabel: "6+ Years of Experience",
  resumePath: `${BASE_PATH}/Tanmay-Mulwande-Resume.pdf`,
  resumeFilename: "Tanmay-Mulwande-Resume.pdf",
  portraitSrc: `${BASE_PATH}/portrait.jpg`,
  portraitAlt: "Executive portrait of Tanmay Mulwande",
  email: "tanmay.mulwande@outlook.com",
  phone: "+91 7709765518",
  phoneHref: "+917709765518",
  linkedinUrl: "https://www.linkedin.com/in/tanmay-mulwande-147467121/",
  footerRole: "Senior Analyst — P&C Insurance Operations",
  heroStrip: [
    { label: "Experience", value: "6+ Years of Experience" },
    { label: "Current Firm", value: "Arthur J. Gallagher & Co." },
    { label: "Tenure", value: "2021 – Present" },
    { label: "Credentials", value: "MBA 2021 · BBA 2018" },
  ],
  about: {
    lead: "Precision in execution, clarity in governance, and disciplined continuity across complex Property & Casualty insurance operations.",
    columns: [
      "With 6+ Years of Experience across insurance operations and client servicing, I have built deep capability spanning end-to-end policy lifecycle administration, claims management, and structured escalation resolution. My approach balances strict operational controls with responsive coordination across clients, internal teams, and reinsurers.",
      "Grounded by an MBA and BBA, and serving as Senior Analyst – Operations & Insurance at Arthur J. Gallagher & Co., I pair hands-on domain knowledge with Kaizen-led process improvement and dependable documentation standards that support consistent organizational performance.",
    ],
    pillars: [
      {
        index: "01",
        label: "P&C Insurance & Policy Lifecycle",
        detail:
          "Structured administration from end-to-end policy issuance through ongoing servicing and controls.",
      },
      {
        index: "02",
        label: "Claims & Stakeholder Coordination",
        detail:
          "Clear resolution of complex client, internal stakeholder, and reinsurer queries with accountability.",
      },
      {
        index: "03",
        label: "Governance & Continuous Improvement",
        detail:
          "Operational documentation, data accuracy, and disciplined Kaizen initiatives across core workflows.",
      },
    ],
  },
  expertiseCategories: [
    {
      id: "insurance-operations",
      index: "01",
      title: "Insurance Operations",
      description:
        "Core Property & Casualty execution across policy issuance, servicing, and claims workflows.",
      items: [
        "P&C Insurance Operations",
        "Claims Management",
        "Policy Administration",
        "Policy Lifecycle Management",
      ],
    },
    {
      id: "process-governance",
      index: "02",
      title: "Process & Governance",
      description:
        "Operational discipline, risk review, documentation integrity, and continuous Kaizen improvement.",
      items: [
        "Process Improvement & Kaizen",
        "Documentation & SOP Development",
        "Escalation Management",
        "Investigations & Risk Assessment",
      ],
    },
    {
      id: "analytics-stakeholders",
      index: "03",
      title: "Analytics & Stakeholders",
      description:
        "Decision-ready reporting paired with dependable cross-functional and reinsurer alignment.",
      items: [
        "MIS Reporting & Data Analysis",
        "Advanced MS Excel",
        "Stakeholder Management",
        "Operational Excellence",
      ],
    },
  ] as ExpertiseCategory[],
  experience: [
    {
      id: "ajg",
      index: "01",
      company: "Arthur J. Gallagher & Co.",
      role: "Senior Analyst – Operations & Insurance",
      period: "2021 – Present",
      statusLabel: "Current Appointment",
      summary:
        "Leading disciplined operational delivery across Property & Casualty policy administration, reinsurer and stakeholder query resolution, and risk-focused project initiatives.",
      responsibilities: [
        "End-to-end policy issuance and lifecycle administration.",
        "Resolution of complex client, stakeholder and reinsurer queries.",
        "Data accuracy, documentation and operational controls.",
        "Continuous improvement through Kaizen.",
        "Investigation Surveillance Services and Risk Solutions projects.",
      ],
      recognition: "Multiple Manager's Choice Awards",
    },
    {
      id: "citius",
      index: "02",
      company: "Citius Pvt. Ltd.",
      role: "Customer Service Associate (CCSA)",
      period: "Prior Experience",
      statusLabel: "Foundational Role",
      summary:
        "Established core discipline in structured customer communication, escalation resolution, CRM record management, and internal coordination.",
      responsibilities: [
        "Educational loan and EMI customer interactions.",
        "Customer escalations.",
        "CRM and call report management.",
        "Documentation and internal coordination.",
      ],
    },
  ] as ExperienceRole[],
  achievements: [
    {
      id: "managers-choice",
      index: "01",
      category: "Executive Recognition",
      title: "Multiple Manager's Choice Awards",
      description:
        "Repeatedly recognized for dependable execution, operational rigor, and consistent contribution to team and client outcomes.",
    },
    {
      id: "performance-targets",
      index: "02",
      category: "Operational Consistency",
      title: "Consistently meeting and exceeding performance targets",
      description:
        "Sustained record of delivering against quality, accuracy, and operational benchmarks across high-accountability workflows.",
    },
  ] as AchievementItem[],
  education: [
    {
      year: "2021",
      degree: "MBA",
      fullTitle: "Master of Business Administration",
    },
    {
      year: "2018",
      degree: "BBA",
      fullTitle: "Bachelor of Business Administration",
    },
  ] as EducationItem[],
};

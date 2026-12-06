export type PortfolioCategory =
  | "All"
  | "Web & Apps"
  | "Brand & UI/UX"
  | "Software & CRM"
  | "Marketing & SEO";

export type PortfolioProject = {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  badge: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  livePreviewUrl?: string;
  caseStudy: {
    overview: string;
    challenge: string;
    solution: string;
    deliverables: string[];
  };
};

export type TeamMember = {
  id: string;
  name: string;
  subtitle?: string;
};

export type TestimonialItem = {
  id: string;
  quote: string;
  authorLabel: string;
  contextLabel: string;
  category: string;
  isEditablePlaceholder?: boolean;
};

export type ServiceLocation = {
  city: string;
  region: string;
  focus: string;
};

export const portfolioCategories: PortfolioCategory[] = [
  "All",
  "Web & Apps",
  "Brand & UI/UX",
  "Software & CRM",
  "Marketing & SEO",
];

/**
 * Concept showcase items clearly labeled as studio concepts (no fabricated client claims).
 * Add or replace entries here when publishing approved client projects.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    id: "northstar-design-system",
    title: "Multi-Surface Digital Ecosystem",
    category: "Brand & UI/UX",
    badge: "Studio concept",
    description:
      "A unified visual system flexing across an editorial marketing site, an operational workspace and a responsive commerce flow.",
    image: "/images/northstar-hero.png",
    imageAlt:
      "Concept showcase of web, dashboard and commerce interfaces across desktop and mobile screens",
    technologies: ["Figma", "React", "TypeScript", "Tailwind CSS"],
    livePreviewUrl: "#work",
    caseStudy: {
      overview:
        "Self-initiated design and engineering exploration built to validate shared design tokens across marketing pages and operational apps.",
      challenge:
        "Growing businesses often end up with fragmented marketing websites and disconnected product dashboards that feel like different companies.",
      solution:
        "Created a modular token architecture and component library supporting editorial storytelling, data density and mobile responsiveness.",
      deliverables: [
        "Design token system",
        "Responsive component kit",
        "Interactive web prototype",
        "Dark & light theme architecture",
      ],
    },
  },
  {
    id: "composable-web-platform",
    title: "High-Speed Service & Lead Platform",
    category: "Web & Apps",
    badge: "Studio concept",
    description:
      "A conversion-focused web application architecture built for rapid page loads, structured service discovery and friction-free inquiries.",
    image: "/images/northstar-hero.png",
    imageAlt: "Responsive web application layout concept with structured service discovery",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    livePreviewUrl: "#services",
    caseStudy: {
      overview:
        "Reference web architecture demonstrating structured service categorization, accessible navigation and validated lead intake.",
      challenge:
        "Service businesses frequently lose qualified inquiries when visitors cannot quickly understand capabilities, scope or next steps.",
      solution:
        "Organized multi-category service discovery with transparent scoping tiers and validated multi-field project intake.",
      deliverables: [
        "Information architecture",
        "Accessible mega-menu & mobile drawer",
        "Validated project intake flow",
        "SEO-ready metadata structure",
      ],
    },
  },
  {
    id: "operations-crm-blueprint",
    title: "Connected CRM & Workflow Hub",
    category: "Software & CRM",
    badge: "Studio concept",
    description:
      "A modular operational dashboard blueprint unifying inquiry triage, milestone tracking and automated follow-ups for internal teams.",
    image: "/images/northstar-hero.png",
    imageAlt: "Operational CRM and workflow management interface concept",
    technologies: ["Node.js", "NestJS", "MongoDB", "MySQL"],
    livePreviewUrl: "#process",
    caseStudy: {
      overview:
        "Internal business software concept designed to bridge public website lead capture with structured delivery workflows.",
      challenge:
        "Teams relying on scattered spreadsheets lose visibility into incoming leads, active project milestones and post-launch support.",
      solution:
        "Designed a clean pipeline workspace pairing lead qualification with milestone status tracking and automated notifications.",
      deliverables: [
        "Workflow mapping",
        "Role-aware workspace UI",
        "Lead pipeline schema",
        "Automation triggers blueprint",
      ],
    },
  },
  {
    id: "organic-growth-framework",
    title: "Search & Conversion Architecture",
    category: "Marketing & SEO",
    badge: "Studio concept",
    description:
      "A technical SEO and content performance framework aligning semantic page structure, regional landing signals and clear calls to action.",
    image: "/images/northstar-hero.png",
    imageAlt: "Technical SEO and digital growth strategy concept layout",
    technologies: ["Technical SEO", "Content Strategy", "Analytics", "CRO"],
    livePreviewUrl: "#insights",
    caseStudy: {
      overview:
        "Structured digital marketing blueprint combining technical performance, regional discoverability and conversion clarity.",
      challenge:
        "Paid and organic traffic underperforms when landing experiences lack clear messaging hierarchy and fast mobile execution.",
      solution:
        "Paired clean semantic HTML, regional service coverage and focused user journeys to support measurable acquisition.",
      deliverables: [
        "Technical SEO checklist",
        "Regional landing architecture",
        "Conversion funnel audit",
        "Editorial content pillars",
      ],
    },
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: "aman-shaha-ahemad",
    name: "Aman Shaha Ahemad",
    subtitle: "5+ years in the technology industry",
  },
  {
    id: "preet-kumar",
    name: "Preet Kumar",
    subtitle: "Software Engineer / Full Stack Developer",
  },
  {
    id: "varun-kumar",
    name: "Varun Kumar",
  },
  {
    id: "amit-kumar",
    name: "Amit Kumar",
  },
  {
    id: "ritik-kumar",
    name: "Ritik Kumar",
  },
];

/**
 * Editable testimonials list.
 * Kept strictly honest without fabricated client reviews; replace slots when real client approvals are ready.
 */
export const editableTestimonials: TestimonialItem[] = [
  {
    id: "slot-1",
    quote:
      "Real client feedback will be published here once a completed engagement is reviewed and approved for public sharing.",
    authorLabel: "Client review slot 01",
    contextLabel: "Editable in src/lib/agency-data.ts",
    category: "Web & Product",
    isEditablePlaceholder: true,
  },
  {
    id: "slot-2",
    quote:
      "We do not display invented testimonials. Every quote added to this space will come directly from a verified client launch.",
    authorLabel: "Client review slot 02",
    contextLabel: "Editable in src/lib/agency-data.ts",
    category: "Brand & UI/UX",
    isEditablePlaceholder: true,
  },
  {
    id: "slot-3",
    quote:
      "Looking to be among our featured case studies? Share your goals with our team and let us build something worth putting your name beside.",
    authorLabel: "Client review slot 03",
    contextLabel: "Editable in src/lib/agency-data.ts",
    category: "Software & CRM",
    isEditablePlaceholder: true,
  },
];

export const missionAndVision = {
  mission: {
    kicker: "Our Mission",
    title: "Turn complex digital goals into clear, dependable products.",
    description:
      "We partner with ambitious teams to align strategy, design and engineering so every website, application and workflow delivers real value to the people using it.",
  },
  vision: {
    kicker: "Our Vision",
    title: "Be the long-term digital partner businesses trust as they scale.",
    description:
      "To build thoughtful, adaptable digital foundations across India and beyond—combining craft, modern technology and honest collaboration from day one.",
  },
} as const;

export const serviceLocations: ServiceLocation[] = [
  {
    city: "Delhi",
    region: "National Capital Territory",
    focus: "Brand strategy, enterprise websites & digital transformation",
  },
  {
    city: "Noida",
    region: "Uttar Pradesh · NCR",
    focus: "Product engineering, SaaS platforms & custom software",
  },
  {
    city: "Gurugram",
    region: "Haryana · NCR",
    focus: "High-growth startups, UI/UX systems & digital marketing",
  },
  {
    city: "Ghaziabad",
    region: "Uttar Pradesh · NCR",
    focus: "Business websites, e-commerce & local SEO growth",
  },
  {
    city: "Greater Noida",
    region: "Uttar Pradesh · NCR",
    focus: "Web applications, CRM automation & ongoing technical support",
  },
];

export const whyChooseUsItems: Array<[string, string, string]> = [
  [
    "01",
    "Customized solutions",
    "Tailored digital architecture shaped around your business model, customers and goals—never forced into generic templates.",
  ],
  [
    "02",
    "Modern technologies",
    "Dependable, forward-looking tools chosen for speed, maintainability and long-term adaptability.",
  ],
  [
    "03",
    "Experienced team",
    "Cross-functional builders combining product thinking, UI/UX craft and full-stack software engineering.",
  ],
  [
    "04",
    "Quality development",
    "Clean codebases, responsive layouts, accessibility checks and thorough testing before every release.",
  ],
  [
    "05",
    "Transparent communication",
    "Clear scopes, visible milestones and honest updates so you always know where your project stands.",
  ],
  [
    "06",
    "Long-term support",
    "Post-launch maintenance, iteration and technical guidance as your product and team continue to grow.",
  ],
];

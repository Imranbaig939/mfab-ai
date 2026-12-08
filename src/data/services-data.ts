export type MfabService = {
  id: number;
  title: string;
  shortTitle: string;
  description: string;
  features: string[];
  image: string;
  link: string;
};

/** Canonical MFAB IT services (homepage, /service, categories). */
export const MFAB_SERVICES: MfabService[] = [
  {
    id: 1,
    title: "Data Visualization",
    shortTitle: "Data Visualization",
    description:
      "Interactive dashboards and analytic views that turn complex datasets into clear decisions—approvals, funds, progress, and KPIs in one place.",
    features: [
      "Executive and operational dashboards",
      "Charts, KPIs, and drill-down views",
      "Data cleaning and multi-source integration",
    ],
    image: "/assets/images/service/thumb1-6-11/thumb1.png",
    link: "/single-service",
  },
  {
    id: 2,
    title: "Mobile App Development",
    shortTitle: "Mobile App Development",
    description:
      "Native-feel mobile apps for field teams and customers—fast search, clear workflows, and reliable performance on Android and iOS.",
    features: [
      "iOS and Android app delivery",
      "Field monitoring and offline-friendly flows",
      "Secure APIs and role-based access",
    ],
    image: "/assets/images/portfolio/me-app-912x600.png",
    link: "/single-service",
  },
  {
    id: 3,
    title: "E-commerce Websites",
    shortTitle: "E-commerce Websites",
    description:
      "Conversion-focused online stores with catalog, cart, checkout, and admin tools built for real product operations.",
    features: [
      "Catalog, cart, and checkout flows",
      "Payment and order management",
      "Responsive storefronts and admin panels",
    ],
    image: "/assets/images/portfolio/thumb4.png",
    link: "/single-service",
  },
  {
    id: 4,
    title: "GIS Services",
    shortTitle: "GIS Services",
    description:
      "Map-based solutions for planning, monitoring, and spatial analysis—layers, markers, and location intelligence for your programs.",
    features: [
      "Interactive map views and layers",
      "Spatial analysis and heat maps",
      "Integration with dashboards and mobile apps",
    ],
    image: "/assets/images/portfolio/thumb1.png",
    link: "/single-service",
  },
  {
    id: 5,
    title: "Business Analysis",
    shortTitle: "Business Analysis",
    description:
      "Requirements discovery, process mapping, and solution design so software matches how your organization actually works.",
    features: [
      "Stakeholder workshops and requirements",
      "Process and data modeling",
      "Solution roadmaps and acceptance criteria",
    ],
    image: "/assets/images/portfolio/thumb11.png",
    link: "/single-service",
  },
  {
    id: 6,
    title: "Business Process Reengineering",
    shortTitle: "Business Process Reengineering",
    description:
      "Redesign outdated workflows into lean, digital processes—then implement the systems that sustain the change.",
    features: [
      "As-is / to-be process redesign",
      "Automation and systems alignment",
      "Change-ready operating models",
    ],
    image: "/assets/images/portfolio/me-app-1296x600.png",
    link: "/single-service",
  },
];

/** Product / admin category names aligned with MFAB services. */
export const MFAB_CATEGORIES = [
  "Data Visualization",
  "E-commerce Website",
  "Mobile App",
  "GIS Services",
  "Business Analysis",
  "Business Process Reengineering",
] as const;

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const year = new Date().getFullYear();

const seedProducts = [
  {
    slug: "dashboard",
    title: "Dashboard",
    category: "Data Science",
    dateLabel: `12 June ${year}`,
    description: "PSDP analytic dashboard for evidence-based decision making",
    coverImage: "/assets/images/portfolio/thumb1.png",
    heroImage: "/assets/images/portfolio/thumb11.png",
    gallery: ["/assets/images/portfolio/thumb12.png"],
    projectType: "Analytic Dashboard",
    industry: "Public Sector / Tech",
    timeline: "4 Months",
    overview:
      "This dashboard is designed to monitor, review, and analyze the Public Sector Development Programme (PSDP). It provides a comprehensive visualization of project approvals, fund allocations, releases, and expenditures across ministries and provinces, enabling evidence based decision making.",
    challenge:
      "The project required integrating data from multiple sources and cleaning legacy records dating back to 2006. The dashboard had to be designed as an interactive, user-friendly tool that could be easily navigated by non-technical users. It needed to enable key analytical workflows without distractions, ensuring clarity, accessibility, and actionable insights for decision-makers.",
    approach:
      "We adopted a minimal yet purposeful design system built around a calming color palette, spacious layouts, and clear typography to keep the focus on content. Each screen was crafted with user intent at the core, ensuring accessibility and intuitive navigation for both technical and non-technical audiences. The design emphasizes clarity of action and seamless flow, reducing distractions while guiding users toward key insights. By balancing aesthetics with functionality, the dashboard delivers a professional, user-friendly experience that supports informed decision-making.",
    featuresIntro:
      "Interactive analytics focused on clarity, accessibility, and actionable insights.",
    features: [
      "Approval forum and status visualizations",
      "Ministry and province-wise fund utilization",
      "Allocation, release, and expenditure tracking",
      "Filters for financed programs and fiscal years",
      "Map and progress views for field monitoring",
    ],
    result:
      "Stakeholders can review PSDP performance in one place—approvals, grants, releases, and expenditures—supporting faster, evidence-based decisions across ministries and provinces.",
    relatedSlugs: ["me-app", "billbata"],
    dataAosDelay: 200,
    cls: "",
    showOnHome: true,
    showOnHome2: true,
    showOnHome3: true,
    showInCatalog: true,
  },
  {
    slug: "billbata",
    title: "BillBata",
    category: "Mobile App Dev",
    dateLabel: `10 June ${year}`,
    description: "Scan paper bills, track usage & control energy costs",
    coverImage: "/assets/images/portfolio/billbata-cover.jpg",
    heroImage: "/assets/images/portfolio/billbata-cover.jpg",
    gallery: [
      "/assets/images/portfolio/billbata-dashboard.jpg",
      "/assets/images/portfolio/billbata-history.jpg",
    ],
    imageMaxHeight: 560,
    heroMaxHeight: 900,
    projectType: "Utility Mobile App",
    industry: "Energy / Consumer UX",
    timeline: "4 Months",
    overview:
      "BillBata is a mobile utility companion that helps households scan electricity bills, sync meter readings, track unpaid amounts, and see kWh use so people stay in control of energy costs.",
    challenge:
      "Households faced paper bills, unclear due amounts, and no easy way to estimate usage or plan solar. They needed one app for scanning, readings, history, and savings without utility jargon.",
    approach:
      "We designed a dashboard-first flow: amount due and payment status up front, a consumption gauge, bill scan and meter-read actions, billing history, and solar load tips shaped for real Pakistani utility journeys every day.",
    featuresIntro:
      "Built for mobile bill monitoring and household energy browsing.",
    features: [
      "Scan paper bills for quick estimates",
      "Fast meter sync and readings",
      "Usage insights across recent months",
      "Billing history with due status tagging",
      "Solar load tips and installer matching",
    ],
    result:
      "A practical mobile bill companion that complements utility portals—ready for households who need usage clarity away from paper.",
    relatedSlugs: ["zentrapay", "dashboard"],
    dataAosDelay: 400,
    cls: "",
    showOnHome: true,
    showOnHome2: false,
    showOnHome3: false,
    showInCatalog: true,
  },
  {
    slug: "zentrapay",
    title: "ZentraPay",
    category: "UI/UX, SaaS Dashboard Design",
    dateLabel: `25 May ${year}`,
    description: "SaaS dashboard and payment product UI",
    coverImage: "/assets/images/portfolio/thumb4.png",
    heroImage: "/assets/images/portfolio/thumb4.png",
    gallery: ["/assets/images/portfolio/thumb4.png"],
    projectType: "UI/UX | SaaS Dashboard",
    industry: "Fintech / SaaS",
    timeline: "3 Months",
    overview:
      "ZentraPay is a SaaS-oriented dashboard and payment product UI focused on clarity of balances, actions, and status across common finance workflows.",
    challenge:
      "Payment and ledger screens often become dense. The design needed hierarchy, scannable metrics, and calm interaction patterns suitable for daily operators.",
    approach:
      "We structured the interface around primary metrics, clear CTAs, and modular panels so operators can move from overview to detail without losing context.",
    featuresIntro: "SaaS dashboard patterns for payments and operations.",
    features: [
      "Metric-first dashboard layout",
      "Clear transaction and status states",
      "Modular panels for growth features",
      "Consistent SaaS visual system",
      "Desktop-first responsive structure",
    ],
    result:
      "A polished payment-product UI direction that keeps operators focused on the numbers and actions that matter.",
    relatedSlugs: ["billbata", "dashboard"],
    dataAosDelay: 500,
    cls: "",
    showOnHome: true,
    showOnHome2: true,
    showOnHome3: true,
    showInCatalog: true,
  },
  {
    slug: "me-app",
    title: "M&E App",
    category: "Mobile App Dev, Financial M&E",
    dateLabel: `28 May ${year}`,
    description: "Real-time monitoring of project progress and financials",
    coverImage: "/assets/images/portfolio/me-app-912x900.png",
    heroImage: "/assets/images/portfolio/me-app-912x900.png",
    gallery: [
      "/assets/images/portfolio/me-app-912x600.png",
      "/assets/images/portfolio/me-app-1296x600.png",
    ],
    imageMaxHeight: 720,
    heroMaxHeight: 1200,
    projectType: "Mobile App | Financial M&E",
    industry: "Public Sector / Planning",
    timeline: "5 Months",
    overview:
      "The M&E App brings Projects Wing monitoring to mobile—splash and login flows, ministry selection, and project lists so officers can track progress and financial signals in the field.",
    challenge:
      "Desktop dashboards alone were not enough for staff who need ministry-scoped project lists and quick status checks on phones. The app had to feel official, fast to search, and easy to learn.",
    approach:
      "We designed dual-screen mockups covering branded splash, skip-to-login, searchable ministry lists, and clear project counts—aligned with Ministry of Planning, Development & Special Initiatives identity.",
    featuresIntro: "Mobile monitoring for ministry projects and financial M&E.",
    features: [
      "Branded splash and login path",
      "Select a ministry with live project counts",
      "Search across divisions and boards",
      "Field-ready navigation and back flows",
      "Financial M&E oriented information architecture",
    ],
    result:
      "A mobile companion to the PSDP analytic work—ministry selection and project discovery that matches how field and secretariat teams actually browse work.",
    relatedSlugs: ["dashboard", "billbata"],
    dataAosDelay: 300,
    cls: "",
    showOnHome: true,
    showOnHome2: true,
    showOnHome3: true,
    showInCatalog: true,
  },
  {
    slug: "bravure",
    title: "Bravure",
    category: "Logo Design, Visual Identity",
    dateLabel: `22 May ${year}`,
    description: "Logo system and visual identity",
    coverImage: "/assets/images/portfolio/thumb6.png",
    heroImage: "/assets/images/portfolio/thumb6.png",
    gallery: ["/assets/images/portfolio/thumb6.png"],
    projectType: "Logo Design | Visual Identity",
    industry: "Brand / Lifestyle",
    timeline: "2 Months",
    overview:
      "Bravure is a visual identity engagement covering logo exploration, mark refinement, and a cohesive system suitable for digital and print touchpoints.",
    challenge:
      "The brand needed a distinctive mark and supporting identity rules that stay flexible across applications without losing recognition.",
    approach:
      "We explored mark directions, refined typography pairings, and defined usage guidance so the identity stays consistent as applications grow.",
    featuresIntro: "Identity system for lasting brand recognition.",
    features: [
      "Primary logo and mark variants",
      "Typography and color guidance",
      "Application mockups",
      "Flexible lockups for digital use",
      "Clear do-and-don't usage notes",
    ],
    result:
      "A focused visual identity foundation that the brand can extend across product and marketing surfaces.",
    relatedSlugs: ["zentrapay", "billbata"],
    dataAosDelay: 700,
    cls: "wrap2",
    showOnHome: true,
    showOnHome2: false,
    showOnHome3: false,
    showInCatalog: true,
  },
  {
    slug: "voltedge",
    title: "VoltEdge",
    category: "Creative Design, Branding",
    dateLabel: `10 June ${year}`,
    description: "Sophisticated brand and web presence",
    coverImage: "/assets/images/portfolio/thumb2.png",
    heroImage: "/assets/images/portfolio/thumb2.png",
    gallery: ["/assets/images/portfolio/thumb7.png"],
    projectType: "Branding | Web Presence",
    industry: "Lifestyle / Tech",
    timeline: "3 Months",
    overview:
      "VoltEdge is a brand and web-presence concept built for a bold, modern identity with a sophisticated digital face.",
    challenge:
      "The brand needed to feel distinctive online while remaining practical for marketing and product surfaces.",
    approach:
      "We paired a strong visual direction with clean interface layouts so the brand reads clearly from first impression through key pages.",
    featuresIntro: "Brand and digital presence in one system.",
    features: [
      "Distinctive brand direction",
      "Web-ready visual language",
      "Consistent marketing layouts",
      "Flexible imagery treatment",
      "Clear hierarchy for content pages",
    ],
    result:
      "A cohesive brand and web direction ready for further product and campaign work.",
    relatedSlugs: ["bravure", "zentrapay"],
    dataAosDelay: 400,
    cls: "",
    showOnHome: false,
    showOnHome2: true,
    showOnHome3: true,
    showInCatalog: true,
  },
];

async function main() {
  const email = process.env.ADMIN_EMAIL || "admin@mfab-ai.com";
  const password = process.env.ADMIN_PASSWORD || "ChangeMeAdmin123!";
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: { passwordHash },
    create: {
      email,
      passwordHash,
      name: "MFAB Owner",
    },
  });

  const categoryNames = Array.from(
    new Set(seedProducts.map((p) => p.category)),
  );
  const categoryMap = new Map<string, string>();

  for (let i = 0; i < categoryNames.length; i++) {
    const name = categoryNames[i];
    const slug = slugify(name);
    const category = await prisma.category.upsert({
      where: { slug },
      update: { name, sortOrder: i },
      create: { name, slug, sortOrder: i },
    });
    categoryMap.set(name, category.id);
  }

  for (let i = 0; i < seedProducts.length; i++) {
    const item = seedProducts[i];
    const displaySizes = {
      ...("imageMaxHeight" in item && item.imageMaxHeight
        ? { imageMaxHeight: item.imageMaxHeight }
        : {}),
      ...("heroMaxHeight" in item && item.heroMaxHeight
        ? { heroMaxHeight: item.heroMaxHeight }
        : {}),
    };
    const product = await prisma.product.upsert({
      where: { slug: item.slug },
      update: {
        title: item.title,
        description: item.description,
        dateLabel: item.dateLabel,
        coverImage: item.coverImage,
        projectType: item.projectType,
        industry: item.industry,
        timeline: item.timeline,
        overview: item.overview,
        challenge: item.challenge,
        approach: item.approach,
        featuresIntro: item.featuresIntro,
        featuresJson: JSON.stringify(item.features),
        result: item.result,
        relatedSlugsJson: JSON.stringify(item.relatedSlugs),
        dataAosDelay: item.dataAosDelay,
        cls: item.cls,
        showOnHome: item.showOnHome,
        showOnHome2: item.showOnHome2,
        showOnHome3: item.showOnHome3,
        showInCatalog: item.showInCatalog,
        published: true,
        sortOrder: i,
        categoryId: categoryMap.get(item.category) || null,
        ...displaySizes,
      },
      create: {
        slug: item.slug,
        title: item.title,
        description: item.description,
        dateLabel: item.dateLabel,
        coverImage: item.coverImage,
        projectType: item.projectType,
        industry: item.industry,
        timeline: item.timeline,
        overview: item.overview,
        challenge: item.challenge,
        approach: item.approach,
        featuresIntro: item.featuresIntro,
        featuresJson: JSON.stringify(item.features),
        result: item.result,
        relatedSlugsJson: JSON.stringify(item.relatedSlugs),
        dataAosDelay: item.dataAosDelay,
        cls: item.cls,
        showOnHome: item.showOnHome,
        showOnHome2: item.showOnHome2,
        showOnHome3: item.showOnHome3,
        showInCatalog: item.showInCatalog,
        published: true,
        sortOrder: i,
        categoryId: categoryMap.get(item.category) || null,
        ...displaySizes,
      },
    });

    await prisma.productImage.deleteMany({ where: { productId: product.id } });

    const galleryPaths = [item.heroImage, ...item.gallery].filter(
      (path, index, arr) => arr.indexOf(path) === index,
    );

    for (let g = 0; g < galleryPaths.length; g++) {
      await prisma.productImage.create({
        data: {
          productId: product.id,
          path: galleryPaths[g],
          sortOrder: g,
          alt: item.title,
        },
      });
    }
  }

  console.log(`Seeded admin ${email}, ${categoryNames.length} categories, ${seedProducts.length} products.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

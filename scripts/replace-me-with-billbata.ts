import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";

const prisma = new PrismaClient();

const year = new Date().getFullYear();

const CONTENT = {
  title: "BillBata",
  categoryName: "Mobile App Dev",
  dateLabel: `10 June ${year}`,
  description: "Scan paper bills, track usage & control energy costs",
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
  coverImage: "/assets/images/portfolio/billbata-cover.jpg",
  gallery: [
    "/assets/images/portfolio/billbata-dashboard.jpg",
    "/assets/images/portfolio/billbata-history.jpg",
  ],
  imageMaxHeight: 560,
  heroMaxHeight: 900,
};

function copyAssets() {
  const srcDir = path.join(process.cwd(), "BillBata");
  const destDir = path.join(process.cwd(), "public", "assets", "images", "portfolio");
  const map: Array<[string, string]> = [
    ["BillBata.jpg", "billbata-cover.jpg"],
    ["BillBata2.jpg", "billbata-dashboard.jpg"],
    ["BillBata3.jpg", "billbata-history.jpg"],
  ];
  for (const [from, to] of map) {
    const src = path.join(srcDir, from);
    const dest = path.join(destDir, to);
    if (!fs.existsSync(src)) {
      throw new Error(`Missing source image: ${src}`);
    }
    fs.copyFileSync(src, dest);
    console.log(`Copied ${from} → ${to}`);
  }
}

async function main() {
  copyAssets();

  const category = await prisma.category.upsert({
    where: { slug: "mobile-app-dev" },
    update: { name: CONTENT.categoryName },
    create: {
      name: CONTENT.categoryName,
      slug: "mobile-app-dev",
      sortOrder: 1,
    },
  });

  // Remove placeholder Billbata if it exists separately — M&E slot becomes BillBata
  const oldBillbata = await prisma.product.findUnique({
    where: { slug: "billbata" },
  });
  if (oldBillbata) {
    await prisma.productImage.deleteMany({ where: { productId: oldBillbata.id } });
    await prisma.product.delete({ where: { id: oldBillbata.id } });
    console.log("Removed old placeholder billbata product");
  }

  const me = await prisma.product.findUnique({ where: { slug: "me" } });
  if (!me) {
    throw new Error('Product slug "me" (dummy M&E) not found');
  }

  const product = await prisma.product.update({
    where: { id: me.id },
    data: {
      slug: "billbata",
      title: CONTENT.title,
      description: CONTENT.description,
      dateLabel: CONTENT.dateLabel,
      coverImage: CONTENT.coverImage,
      projectType: CONTENT.projectType,
      industry: CONTENT.industry,
      timeline: CONTENT.timeline,
      overview: CONTENT.overview,
      challenge: CONTENT.challenge,
      approach: CONTENT.approach,
      featuresIntro: CONTENT.featuresIntro,
      featuresJson: JSON.stringify(CONTENT.features),
      result: CONTENT.result,
      relatedSlugsJson: JSON.stringify(CONTENT.relatedSlugs),
      categoryId: category.id,
      imageMaxHeight: CONTENT.imageMaxHeight,
      heroMaxHeight: CONTENT.heroMaxHeight,
      showOnHome: true,
      showOnHome2: false,
      showOnHome3: false,
      showInCatalog: true,
      published: true,
    },
  });

  await prisma.productImage.deleteMany({ where: { productId: product.id } });
  const galleryPaths = [CONTENT.coverImage, ...CONTENT.gallery];
  for (let i = 0; i < galleryPaths.length; i++) {
    await prisma.productImage.create({
      data: {
        productId: product.id,
        path: galleryPaths[i],
        sortOrder: i,
        alt: CONTENT.title,
      },
    });
  }

  // Point any relatedSlugs that still reference "me" to "billbata"
  const products = await prisma.product.findMany({
    select: { id: true, slug: true, relatedSlugsJson: true },
  });
  for (const p of products) {
    const related = JSON.parse(p.relatedSlugsJson || "[]") as string[];
    const next = related.map((slug) => (slug === "me" ? "billbata" : slug));
    if (JSON.stringify(related) !== JSON.stringify(next)) {
      await prisma.product.update({
        where: { id: p.id },
        data: { relatedSlugsJson: JSON.stringify(next) },
      });
      console.log(`Updated relatedSlugs on ${p.slug}`);
    }
  }

  console.log(
    `Replaced M&E → ${product.title} (${product.slug}) with ${galleryPaths.length} images`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

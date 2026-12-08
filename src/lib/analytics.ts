import { prisma } from "@/lib/db";
import { dayBucket } from "@/lib/utils";
import { access, constants } from "fs/promises";
import path from "path";

export async function recordPageView(input: {
  path: string;
  productSlug?: string | null;
  referrer?: string | null;
}) {
  try {
    if (
      !input.path ||
      input.path.startsWith("/admin") ||
      input.path.startsWith("/api") ||
      input.path.startsWith("/_next") ||
      input.path.includes(".")
    ) {
      return;
    }

    await prisma.pageView.create({
      data: {
        path: input.path,
        productSlug: input.productSlug || null,
        referrer: input.referrer || null,
        dayBucket: dayBucket(),
      },
    });
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.warn("PageView logging failed", error);
    }
  }
}

function daysAgo(n: number): string {
  const date = new Date();
  date.setDate(date.getDate() - n);
  return dayBucket(date);
}

export async function getDashboardStats() {
  const since7 = daysAgo(6);
  const since30 = daysAgo(29);

  const [
    productCount,
    publishedCount,
    categoryCount,
    withCover,
    withBrochure,
    withGallery,
    recentProducts,
    views7,
    views30,
    topPages,
    topProducts,
    recentViews,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { published: true } }),
    prisma.category.count(),
    prisma.product.count({ where: { coverImage: { not: null } } }),
    prisma.product.count({ where: { brochurePath: { not: null } } }),
    prisma.product.count({ where: { images: { some: {} } } }),
    prisma.product.findMany({
      orderBy: { updatedAt: "desc" },
      take: 5,
      select: {
        id: true,
        title: true,
        slug: true,
        updatedAt: true,
        brochurePath: true,
        coverImage: true,
        _count: { select: { images: true } },
      },
    }),
    prisma.pageView.groupBy({
      by: ["dayBucket"],
      where: { dayBucket: { gte: since7 } },
      _count: { _all: true },
      orderBy: { dayBucket: "asc" },
    }),
    prisma.pageView.count({ where: { dayBucket: { gte: since30 } } }),
    prisma.pageView.groupBy({
      by: ["path"],
      where: { dayBucket: { gte: since30 } },
      _count: { _all: true },
      orderBy: { _count: { path: "desc" } },
      take: 8,
    }),
    prisma.pageView.groupBy({
      by: ["productSlug"],
      where: {
        dayBucket: { gte: since30 },
        productSlug: { not: null },
      },
      _count: { _all: true },
      orderBy: { _count: { productSlug: "desc" } },
      take: 8,
    }),
    prisma.pageView.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
      select: {
        path: true,
        productSlug: true,
        createdAt: true,
        referrer: true,
      },
    }),
  ]);

  const incomplete = await prisma.product.findMany({
    where: {
      OR: [
        { brochurePath: null },
        { coverImage: null },
        { images: { none: {} } },
      ],
    },
    select: {
      id: true,
      title: true,
      slug: true,
      brochurePath: true,
      coverImage: true,
      _count: { select: { images: true } },
    },
    take: 12,
    orderBy: { updatedAt: "desc" },
  });

  let uploadsWritable = false;
  let dbReachable = true;
  try {
    await access(
      path.join(process.cwd(), "public", "uploads"),
      constants.W_OK,
    );
    uploadsWritable = true;
  } catch {
    uploadsWritable = false;
  }
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch {
    dbReachable = false;
  }

  const dayMap = new Map(views7.map((row) => [row.dayBucket, row._count._all]));
  const last7Days = Array.from({ length: 7 }).map((_, index) => {
    const key = daysAgo(6 - index);
    return { day: key, count: dayMap.get(key) || 0 };
  });

  return {
    products: {
      total: productCount,
      published: publishedCount,
      draft: productCount - publishedCount,
      withCover,
      withBrochure,
      withGallery,
      coverPct: productCount ? Math.round((withCover / productCount) * 100) : 0,
      brochurePct: productCount
        ? Math.round((withBrochure / productCount) * 100)
        : 0,
      galleryPct: productCount
        ? Math.round((withGallery / productCount) * 100)
        : 0,
    },
    categories: categoryCount,
    incomplete,
    recentProducts,
    traffic: {
      last7Days,
      views30,
      views7: last7Days.reduce((sum, day) => sum + day.count, 0),
      topPages,
      topProducts,
      recentViews,
    },
    health: {
      dbReachable,
      uploadsWritable,
    },
  };
}

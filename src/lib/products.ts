import { cache } from "react";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/db";
import { parseJsonArray } from "@/lib/utils";
import { PRODUCT_CACHE_TAG } from "@/lib/cache-tags";
import type { Category, Product, ProductImage } from "@prisma/client";
import type { PortfolioItem } from "@/lib/portfolio-types";
import { getImageSrc, getPortfolioHref } from "@/lib/portfolio-types";

export type { PortfolioItem } from "@/lib/portfolio-types";
export { getImageSrc, getPortfolioHref };

type ProductWithRelations = Product & {
  category: Category | null;
  images: ProductImage[];
};

const PUBLIC_CACHE: { tags: string[]; revalidate: number } = {
  tags: [PRODUCT_CACHE_TAG],
  revalidate: 3600,
};

function mapProduct(product: ProductWithRelations): PortfolioItem {
  const sortedImages = [...product.images].sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );
  const gallery = sortedImages.map((image) => image.path);
  const heroImage =
    gallery[0] || product.coverImage || "/assets/images/portfolio/thumb1.png";

  return {
    id: product.id,
    slug: product.slug,
    title: product.title,
    img: product.coverImage || heroImage,
    category: product.category?.name,
    date: product.dateLabel || undefined,
    description: product.description || undefined,
    dataAosDelay: product.dataAosDelay,
    cls: product.cls,
    showOnHome: product.showOnHome,
    showOnHome2: product.showOnHome2,
    showOnHome3: product.showOnHome3,
    showInCatalog: product.showInCatalog,
    brochurePath: product.brochurePath,
    heroImage,
    gallery: gallery.length ? gallery : [heroImage],
    projectType: product.projectType,
    industry: product.industry,
    timeline: product.timeline,
    liveUrl: product.liveUrl || undefined,
    overview: product.overview,
    challenge: product.challenge,
    approach: product.approach,
    featuresIntro: product.featuresIntro || undefined,
    features: parseJsonArray(product.featuresJson),
    result: product.result,
    relatedSlugs: parseJsonArray(product.relatedSlugsJson),
    imageMaxHeight: product.imageMaxHeight ?? 480,
    titleFontSize: product.titleFontSize ?? 28,
    bodyFontSize: product.bodyFontSize ?? 16,
    heroMaxHeight: product.heroMaxHeight ?? 640,
  };
}

const include = {
  category: true,
  images: { orderBy: { sortOrder: "asc" as const } },
};

export const getPortfolioBySlug = cache(
  async (slug: string): Promise<PortfolioItem | undefined> => {
    const product = await prisma.product.findFirst({
      where: { slug, published: true },
      include,
    });
    return product ? mapProduct(product) : undefined;
  },
);

export const getRelatedPortfolio = cache(
  async (item: PortfolioItem): Promise<PortfolioItem[]> => {
    if (!item.relatedSlugs.length) return [];
    const products = await prisma.product.findMany({
      where: {
        slug: { in: item.relatedSlugs },
        published: true,
      },
      include,
    });
    const bySlug = new Map(products.map((product) => [product.slug, product]));
    return item.relatedSlugs
      .map((slug) => bySlug.get(slug))
      .filter((product): product is ProductWithRelations => Boolean(product))
      .map(mapProduct);
  },
);

export const getHomePortfolio = cache(
  unstable_cache(
    async (): Promise<PortfolioItem[]> => {
      const products = await prisma.product.findMany({
        where: { published: true, showOnHome: true },
        include,
        orderBy: { sortOrder: "asc" },
      });
      return products.map(mapProduct);
    },
    ["home-portfolio"],
    PUBLIC_CACHE,
  ),
);

export const getHome2Portfolio = cache(
  unstable_cache(
    async (): Promise<PortfolioItem[]> => {
      const products = await prisma.product.findMany({
        where: { published: true, showOnHome2: true },
        include,
        orderBy: { sortOrder: "asc" },
      });
      return products.map(mapProduct);
    },
    ["home2-portfolio"],
    PUBLIC_CACHE,
  ),
);

export const getHome3Portfolio = cache(
  unstable_cache(
    async (): Promise<PortfolioItem[]> => {
      const products = await prisma.product.findMany({
        where: { published: true, showOnHome3: true },
        include,
        orderBy: { sortOrder: "asc" },
      });
      return products.map(mapProduct);
    },
    ["home3-portfolio"],
    PUBLIC_CACHE,
  ),
);

export const getCatalogPortfolio = cache(
  unstable_cache(
    async (): Promise<PortfolioItem[]> => {
      const products = await prisma.product.findMany({
        where: { published: true, showInCatalog: true },
        include,
        orderBy: { sortOrder: "asc" },
      });
      return products.map(mapProduct);
    },
    ["catalog-portfolio"],
    PUBLIC_CACHE,
  ),
);

export const getAllPortfolioSlugs = cache(
  unstable_cache(
    async (): Promise<string[]> => {
      const products = await prisma.product.findMany({
        where: { published: true },
        select: { slug: true },
        orderBy: { sortOrder: "asc" },
      });
      return products.map((product) => product.slug);
    },
    ["portfolio-slugs"],
    PUBLIC_CACHE,
  ),
);

export async function getAdminProducts(filters?: {
  search?: string;
  categoryId?: string;
}) {
  return prisma.product.findMany({
    where: {
      ...(filters?.categoryId ? { categoryId: filters.categoryId } : {}),
      ...(filters?.search
        ? {
            OR: [
              { title: { contains: filters.search } },
              { slug: { contains: filters.search } },
              { description: { contains: filters.search } },
            ],
          }
        : {}),
    },
    include,
    orderBy: [{ sortOrder: "asc" }, { updatedAt: "desc" }],
  });
}

export async function getAdminProductById(id: string) {
  return prisma.product.findUnique({
    where: { id },
    include,
  });
}

export async function getCategories() {
  return prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { products: true } } },
  });
}

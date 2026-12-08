/**
 * Legacy static portfolio seed data.
 * Runtime reads go through `@/lib/products` (SQLite).
 * Keep this file only as a reference for the Prisma seed script content.
 */
export type { PortfolioItem } from "@/lib/products";
export {
  getPortfolioHref,
  getImageSrc,
  getPortfolioBySlug,
  getRelatedPortfolio,
  getHomePortfolio,
  getHome2Portfolio,
  getHome3Portfolio,
  getCatalogPortfolio,
  getAllPortfolioSlugs,
} from "@/lib/products";

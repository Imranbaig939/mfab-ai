import { readdir } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/db";

export type AssetRow = {
  id: string;
  kind: "cover" | "gallery" | "brochure" | "orphan";
  path: string;
  productId?: string;
  productTitle?: string;
  productSlug?: string;
  imageId?: string;
};

export async function listManagedAssets(): Promise<AssetRow[]> {
  const products = await prisma.product.findMany({
    include: { images: true },
    orderBy: { title: "asc" },
  });

  const rows: AssetRow[] = [];
  const known = new Set<string>();

  for (const product of products) {
    if (product.coverImage) {
      known.add(product.coverImage);
      rows.push({
        id: `cover-${product.id}`,
        kind: "cover",
        path: product.coverImage,
        productId: product.id,
        productTitle: product.title,
        productSlug: product.slug,
      });
    }
    if (product.brochurePath) {
      known.add(product.brochurePath);
      rows.push({
        id: `brochure-${product.id}`,
        kind: "brochure",
        path: product.brochurePath,
        productId: product.id,
        productTitle: product.title,
        productSlug: product.slug,
      });
    }
    for (const image of product.images) {
      known.add(image.path);
      rows.push({
        id: `gallery-${image.id}`,
        kind: "gallery",
        path: image.path,
        productId: product.id,
        productTitle: product.title,
        productSlug: product.slug,
        imageId: image.id,
      });
    }
  }

  const uploadRoot = path.join(process.cwd(), "public", "uploads");
  for (const sub of ["products", "brochures"] as const) {
    try {
      const files = await readdir(path.join(uploadRoot, sub));
      for (const file of files) {
        if (file === ".gitkeep") continue;
        const publicPath = `/uploads/${sub}/${file}`;
        if (known.has(publicPath)) continue;
        rows.push({
          id: `orphan-${sub}-${file}`,
          kind: "orphan",
          path: publicPath,
        });
      }
    } catch {
      // folder may be empty/missing
    }
  }

  return rows;
}

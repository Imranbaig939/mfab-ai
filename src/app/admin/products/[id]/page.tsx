import Link from "next/link";
import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { getAdminProductById, getCategories } from "@/lib/products";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    getAdminProductById(id),
    getCategories(),
  ]);

  if (!product) {
    notFound();
  }

  return (
    <>
      <div className="admin-header">
        <div>
          <h1>Edit product</h1>
          <p className="admin-muted">
            Update copy, media, brochure, and visibility.
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Link className="admin-btn" href={`/work/${product.slug}`} target="_blank">
            View public
          </Link>
          <Link className="admin-btn" href="/admin/products">
            Back
          </Link>
        </div>
      </div>
      <div className="admin-card">
        <ProductForm
          categories={categories.map((c) => ({ id: c.id, name: c.name }))}
          product={{
            ...product,
            images: product.images.map((image) => ({
              id: image.id,
              path: image.path,
            })),
          }}
        />
      </div>
    </>
  );
}

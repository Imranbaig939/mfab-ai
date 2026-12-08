import Link from "next/link";
import ProductForm from "@/components/admin/ProductForm";
import { getCategories } from "@/lib/products";

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <>
      <div className="admin-header">
        <div>
          <h1>New product</h1>
          <p className="admin-muted">
            Create a showcase product with images and brochure.
          </p>
        </div>
        <Link className="admin-btn" href="/admin/products">
          Back
        </Link>
      </div>
      <div className="admin-card">
        <ProductForm
          categories={categories.map((c) => ({ id: c.id, name: c.name }))}
        />
      </div>
    </>
  );
}

import CategoriesManager from "@/components/admin/CategoriesManager";
import { getCategories } from "@/lib/products";

export default async function AdminCategoriesPage() {
  const categories = await getCategories();

  return (
    <>
      <div className="admin-header">
        <div>
          <h1>Categories</h1>
          <p className="admin-muted">
            Create and manage product categories used on the public site.
          </p>
        </div>
      </div>
      <CategoriesManager categories={categories} />
    </>
  );
}

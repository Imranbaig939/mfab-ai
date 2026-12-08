import Link from "next/link";
import {
  deleteProductAction,
  toggleProductPublishedAction,
} from "@/lib/admin-actions";
import { getAdminProducts, getCategories } from "@/lib/products";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; categoryId?: string }>;
}) {
  const params = await searchParams;
  const [products, categories] = await Promise.all([
    getAdminProducts({
      search: params.q,
      categoryId: params.categoryId,
    }),
    getCategories(),
  ]);

  return (
    <>
      <div className="admin-header">
        <div>
          <h1>Products</h1>
          <p className="admin-muted">
            Add, edit, publish, and attach brochures for showcase work.
          </p>
        </div>
        <Link className="admin-btn secondary" href="/admin/products/new">
          New product
        </Link>
      </div>

      <div className="admin-card">
        <form method="get" className="admin-grid">
          <label>
            Search
            <input
              name="q"
              defaultValue={params.q || ""}
              placeholder="Title or slug"
            />
          </label>
          <label>
            Category
            <select name="categoryId" defaultValue={params.categoryId || ""}>
              <option value="">All</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          <div style={{ alignSelf: "end" }}>
            <button className="admin-btn" type="submit">
              Filter
            </button>
          </div>
        </form>
      </div>

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Cover</th>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Brochure</th>
              <th>Display</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  {product.coverImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      className="admin-thumb"
                      src={product.coverImage}
                      alt=""
                    />
                  ) : (
                    "—"
                  )}
                </td>
                <td>
                  <strong>{product.title}</strong>
                  <div className="admin-muted">/{product.slug}</div>
                </td>
                <td>{product.category?.name || "—"}</td>
                <td>{product.published ? "Published" : "Draft"}</td>
                <td>{product.brochurePath ? "Yes" : "No"}</td>
                <td className="admin-muted">
                  img {product.imageMaxHeight}px · title {product.titleFontSize}
                  px · body {product.bodyFontSize}px
                </td>
                <td style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <Link
                    className="admin-btn"
                    href={`/admin/products/${product.id}`}
                  >
                    Edit
                  </Link>
                  <form action={toggleProductPublishedAction}>
                    <input type="hidden" name="id" value={product.id} />
                    <button className="admin-btn secondary" type="submit">
                      {product.published ? "Unpublish" : "Publish"}
                    </button>
                  </form>
                  <form action={deleteProductAction}>
                    <input type="hidden" name="id" value={product.id} />
                    <button
                      className="admin-btn danger"
                      type="submit"
                      formAction={deleteProductAction}
                    >
                      Delete
                    </button>
                  </form>
                </td>
              </tr>
            ))}
            {!products.length ? (
              <tr>
                <td colSpan={7}>No products found.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </>
  );
}

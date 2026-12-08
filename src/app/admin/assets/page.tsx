import Link from "next/link";
import { listManagedAssets } from "@/lib/assets";
import { deleteOrphanUploadAction } from "@/lib/admin-actions";

export default async function AdminAssetsPage() {
  const assets = await listManagedAssets();

  return (
    <>
      <div className="admin-header">
        <div>
          <h1>Assets</h1>
          <p className="admin-muted">
            All product images and brochures used on the website. Edit text and
            display sizes on each product.
          </p>
        </div>
        <Link className="admin-btn secondary" href="/admin/products">
          Manage products
        </Link>
      </div>

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Preview</th>
              <th>Type</th>
              <th>Product</th>
              <th>Path</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset) => (
              <tr key={asset.id}>
                <td>
                  {asset.kind === "brochure" ? (
                    <span className="admin-muted">PDF</span>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="admin-thumb" src={asset.path} alt="" />
                  )}
                </td>
                <td>{asset.kind}</td>
                <td>
                  {asset.productId ? (
                    <Link href={`/admin/products/${asset.productId}`}>
                      {asset.productTitle}
                    </Link>
                  ) : (
                    <span className="admin-muted">Unlinked upload</span>
                  )}
                </td>
                <td>
                  <a href={asset.path} target="_blank" rel="noreferrer">
                    {asset.path}
                  </a>
                </td>
                <td style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {asset.productId ? (
                    <Link
                      className="admin-btn"
                      href={`/admin/products/${asset.productId}`}
                    >
                      Edit product
                    </Link>
                  ) : null}
                  {asset.kind === "orphan" ? (
                    <form action={deleteOrphanUploadAction}>
                      <input type="hidden" name="path" value={asset.path} />
                      <button className="admin-btn danger" type="submit">
                        Delete file
                      </button>
                    </form>
                  ) : null}
                  {asset.productSlug ? (
                    <Link
                      className="admin-btn secondary"
                      href={`/work/${asset.productSlug}`}
                      target="_blank"
                    >
                      View live
                    </Link>
                  ) : null}
                </td>
              </tr>
            ))}
            {!assets.length ? (
              <tr>
                <td colSpan={5}>No assets yet. Upload media on a product.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </>
  );
}

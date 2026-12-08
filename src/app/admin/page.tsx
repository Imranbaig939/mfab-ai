import Link from "next/link";
import { getDashboardStats } from "@/lib/analytics";

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();
  const maxBar = Math.max(...stats.traffic.last7Days.map((d) => d.count), 1);

  return (
    <>
      <div className="admin-header">
        <div>
          <h1>Dashboard</h1>
          <p className="admin-muted">
            Footsteps from visitors and content progress for the showcase.
          </p>
        </div>
        <Link className="admin-btn secondary" href="/admin/products/new">
          Add product
        </Link>
      </div>

      <div className="admin-grid">
        <div className="admin-card admin-stat">
          <strong>{stats.products.total}</strong>
          <span>Products</span>
        </div>
        <div className="admin-card admin-stat">
          <strong>{stats.products.published}</strong>
          <span>Published</span>
        </div>
        <div className="admin-card admin-stat">
          <strong>{stats.categories}</strong>
          <span>Categories</span>
        </div>
        <div className="admin-card admin-stat">
          <strong>{stats.traffic.views7}</strong>
          <span>Visits (7 days)</span>
        </div>
        <div className="admin-card admin-stat">
          <strong>{stats.traffic.views30}</strong>
          <span>Visits (30 days)</span>
        </div>
        <div className="admin-card admin-stat">
          <strong>{stats.products.brochurePct}%</strong>
          <span>Have brochure</span>
        </div>
        <div className="admin-card admin-stat">
          <Link href="/admin/messages" style={{ color: "inherit", textDecoration: "none" }}>
            <strong>Messages</strong>
            <span style={{ display: "block", color: "#666", fontSize: 13 }}>
              Contact form inbox
            </span>
          </Link>
        </div>
        <div className="admin-card admin-stat">
          <Link href="/admin/assets" style={{ color: "inherit", textDecoration: "none" }}>
            <strong>Assets</strong>
            <span style={{ display: "block", color: "#666", fontSize: 13 }}>
              Manage images &amp; PDFs
            </span>
          </Link>
        </div>
      </div>

      <div className="admin-card">
        <h2>Health</h2>
        <p className="admin-muted">
          Database: {stats.health.dbReachable ? "OK" : "Unavailable"} · Uploads
          folder: {stats.health.uploadsWritable ? "Writable" : "Not writable"}
        </p>
        <div className="admin-grid" style={{ marginTop: 12 }}>
          <div>
            <strong>{stats.products.coverPct}%</strong>
            <div className="admin-muted">with cover image</div>
          </div>
          <div>
            <strong>{stats.products.galleryPct}%</strong>
            <div className="admin-muted">with gallery</div>
          </div>
          <div>
            <strong>{stats.products.draft}</strong>
            <div className="admin-muted">drafts</div>
          </div>
        </div>
      </div>

      <div className="admin-card">
        <h2>Visits last 7 days</h2>
        <div className="admin-bar-row" aria-label="Visit chart">
          {stats.traffic.last7Days.map((day) => (
            <div
              key={day.day}
              className="admin-bar"
              title={`${day.day}: ${day.count}`}
              style={{ height: `${Math.max((day.count / maxBar) * 100, 4)}%` }}
            />
          ))}
        </div>
        <div
          style={{
            display: "flex",
            gap: 8,
            marginTop: 8,
            fontSize: 11,
            color: "#666",
          }}
        >
          {stats.traffic.last7Days.map((day) => (
            <span key={day.day} style={{ flex: 1, textAlign: "center" }}>
              {day.day.slice(5)}
            </span>
          ))}
        </div>
      </div>

      <div className="admin-grid">
        <div className="admin-card">
          <h2>Top pages</h2>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Path</th>
                <th>Views</th>
              </tr>
            </thead>
            <tbody>
              {stats.traffic.topPages.map((row) => (
                <tr key={row.path}>
                  <td>{row.path}</td>
                  <td>{row._count._all}</td>
                </tr>
              ))}
              {!stats.traffic.topPages.length ? (
                <tr>
                  <td colSpan={2}>No visits yet.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
        <div className="admin-card">
          <h2>Top products</h2>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Slug</th>
                <th>Views</th>
              </tr>
            </thead>
            <tbody>
              {stats.traffic.topProducts.map((row) => (
                <tr key={String(row.productSlug)}>
                  <td>{row.productSlug}</td>
                  <td>{row._count._all}</td>
                </tr>
              ))}
              {!stats.traffic.topProducts.length ? (
                <tr>
                  <td colSpan={2}>No product views yet.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>

      <div className="admin-card">
        <h2>Content needing attention</h2>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Missing</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {stats.incomplete.map((item) => {
              const missing = [
                !item.coverImage ? "cover" : null,
                !item.brochurePath ? "brochure" : null,
                item._count.images === 0 ? "gallery" : null,
              ].filter(Boolean);
              return (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{missing.join(", ") || "—"}</td>
                  <td>
                    <Link href={`/admin/products/${item.id}`}>Edit</Link>
                  </td>
                </tr>
              );
            })}
            {!stats.incomplete.length ? (
              <tr>
                <td colSpan={3}>All products look complete.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div className="admin-card">
        <h2>Recent visits</h2>
        <table className="admin-table">
          <thead>
            <tr>
              <th>When</th>
              <th>Path</th>
              <th>Product</th>
            </tr>
          </thead>
          <tbody>
            {stats.traffic.recentViews.map((view, index) => (
              <tr key={`${view.path}-${index}-${view.createdAt.toISOString()}`}>
                <td>{view.createdAt.toLocaleString()}</td>
                <td>{view.path}</td>
                <td>{view.productSlug || "—"}</td>
              </tr>
            ))}
            {!stats.traffic.recentViews.length ? (
              <tr>
                <td colSpan={3}>No footsteps logged yet.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </>
  );
}

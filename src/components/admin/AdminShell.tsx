import Link from "next/link";
import { ReactNode } from "react";
import { logoutAction } from "@/lib/admin-actions";
import "@/app/admin/admin.css";

const nav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/assets", label: "Assets" },
];

export default function AdminShell({
  children,
  email,
}: {
  children: ReactNode;
  email?: string | null;
}) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar" aria-label="Admin navigation">
        <div className="admin-brand">
          <strong>MFAB Admin</strong>
          <span>Site owner console</span>
        </div>
        <nav className="admin-nav">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <p>{email}</p>
          <Link href="/" target="_blank" rel="noreferrer">
            View site
          </Link>
          <form action={logoutAction}>
            <button type="submit" className="admin-btn ghost">
              Sign out
            </button>
          </form>
        </div>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}

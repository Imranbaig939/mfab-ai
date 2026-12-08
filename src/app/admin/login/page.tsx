import LoginForm from "@/components/admin/LoginForm";
import "@/app/admin/admin.css";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const params = await searchParams;
  const callbackUrl =
    params.callbackUrl && params.callbackUrl.startsWith("/admin")
      ? params.callbackUrl
      : "/admin";

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h1>MFAB Admin</h1>
        <p className="admin-muted">Sign in to manage products and categories.</p>
        <LoginForm callbackUrl={callbackUrl} />
      </div>
    </div>
  );
}

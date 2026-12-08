import Link from "next/link";
import { notFound } from "next/navigation";
import {
  deleteContactMessageAction,
  markContactMessageReadAction,
} from "@/lib/admin-actions";
import { getContactMessageById } from "@/lib/contact-messages";
import { prisma } from "@/lib/db";

export default async function AdminMessageDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const message = await getContactMessageById(id);
  if (!message) notFound();

  if (!message.isRead) {
    await prisma.contactMessage.update({
      where: { id },
      data: { isRead: true },
    });
  }

  return (
    <>
      <div className="admin-header">
        <div>
          <h1>{message.subject}</h1>
          <p className="admin-muted">
            From {message.firstName} {message.lastName} ·{" "}
            {message.createdAt.toLocaleString()}
          </p>
        </div>
        <Link className="admin-btn secondary" href="/admin/messages">
          Back to messages
        </Link>
      </div>

      <div className="admin-card">
        <p>
          <strong>Email:</strong>{" "}
          <a href={`mailto:${message.email}`}>{message.email}</a>
        </p>
        {message.phone ? (
          <p>
            <strong>Phone:</strong> {message.phone}
          </p>
        ) : null}
        <hr style={{ margin: "16px 0", borderColor: "#eee" }} />
        <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}>
          {message.message}
        </p>
        <div style={{ display: "flex", gap: 8, marginTop: 20, flexWrap: "wrap" }}>
          <form action={markContactMessageReadAction}>
            <input type="hidden" name="id" value={message.id} />
            <input type="hidden" name="isRead" value="false" />
            <button className="admin-btn ghost" type="submit">
              Mark unread
            </button>
          </form>
          <form action={deleteContactMessageAction}>
            <input type="hidden" name="id" value={message.id} />
            <button className="admin-btn" type="submit">
              Delete
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

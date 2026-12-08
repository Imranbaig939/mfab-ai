import Link from "next/link";
import {
  deleteContactMessageAction,
  markContactMessageReadAction,
} from "@/lib/admin-actions";
import {
  getContactMessages,
  getUnreadContactCount,
} from "@/lib/contact-messages";

export default async function AdminMessagesPage() {
  const [messages, unread] = await Promise.all([
    getContactMessages(),
    getUnreadContactCount(),
  ]);

  return (
    <>
      <div className="admin-header">
        <div>
          <h1>Messages</h1>
          <p className="admin-muted">
            Contact form submissions from the public site.
            {unread > 0 ? ` · ${unread} unread` : ""}
          </p>
        </div>
      </div>

      <div className="admin-card">
        {messages.length === 0 ? (
          <p className="admin-muted">No messages yet.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Status</th>
                <th>From</th>
                <th>Subject</th>
                <th>Received</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((message) => (
                <tr key={message.id}>
                  <td>{message.isRead ? "Read" : "Unread"}</td>
                  <td>
                    <strong>
                      {message.firstName} {message.lastName}
                    </strong>
                    <div className="admin-muted">{message.email}</div>
                  </td>
                  <td>{message.subject}</td>
                  <td className="admin-muted">
                    {message.createdAt.toLocaleString()}
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <Link
                        className="admin-btn secondary"
                        href={`/admin/messages/${message.id}`}
                      >
                        Open
                      </Link>
                      <form action={markContactMessageReadAction}>
                        <input type="hidden" name="id" value={message.id} />
                        <input
                          type="hidden"
                          name="isRead"
                          value={message.isRead ? "false" : "true"}
                        />
                        <button className="admin-btn ghost" type="submit">
                          {message.isRead ? "Mark unread" : "Mark read"}
                        </button>
                      </form>
                      <form action={deleteContactMessageAction}>
                        <input type="hidden" name="id" value={message.id} />
                        <button className="admin-btn ghost" type="submit">
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

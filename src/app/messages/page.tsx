
"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

interface Message {
  id: number;
  sender_id: number;
  receiver_id: number;
  product_id: number;
  content: string;
  is_read: boolean;
  created_at: string;
}

export default function MessagesPage() {
  const router = useRouter();

  const [inbox, setInbox] = useState<Message[]>([]);
  const [sent, setSent] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"inbox" | "sent">("inbox");

  const loadMessages = useCallback(async () => {
    const token = localStorage.getItem("campusloop_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [inboxResponse, sentResponse] = await Promise.all([
        fetch(`${API_URL}/messages/inbox`, { headers }),
        fetch(`${API_URL}/messages/sent`, { headers }),
      ]);

      if (
        inboxResponse.status === 401 ||
        sentResponse.status === 401
      ) {
        localStorage.removeItem("campusloop_token");
        router.replace("/login");
        return;
      }

      if (!inboxResponse.ok || !sentResponse.ok) {
        throw new Error("Could not load messages.");
      }

      const inboxData = await inboxResponse.json();
      const sentData = await sentResponse.json();

      setInbox(Array.isArray(inboxData) ? inboxData : []);
      setSent(Array.isArray(sentData) ? sentData : []);
    } catch (err) {
      console.error(err);
      setError("Unable to load messages. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const messages = activeTab === "inbox" ? inbox : sent;

  return (
    <main className="messages-page">
      <header className="messages-header">
        <Link href="/dashboard" className="messages-brand">
          campus<span>loop</span>
        </Link>

        <Link href="/dashboard" className="messages-back">
          ← Dashboard
        </Link>
      </header>

      <section className="messages-container">
        <div className="messages-heading">
          <div>
            <span className="messages-kicker">
              CAMPUSLOOP COMMUNICATION
            </span>
            <h1>Your Messages</h1>
            <p>
              Connect with buyers and sellers across your campus.
            </p>
          </div>

          <div className="messages-total">
            <strong>{inbox.length + sent.length}</strong>
            <span>Total Messages</span>
          </div>
        </div>

        <div className="messages-panel">
          <div className="messages-panel-heading">
            <h2>
              {activeTab === "inbox" ? "Inbox" : "Sent Messages"}
            </h2>

            <span>
              {activeTab === "inbox"
                ? `${inbox.filter((m) => !m.is_read).length} unread`
                : `${sent.length} sent`}
            </span>
          </div>

          <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
            <button
              type="button"
              onClick={() => setActiveTab("inbox")}
              style={{
                padding: "9px 18px",
                borderRadius: 8,
                border: "1px solid #ccc",
                cursor: "pointer",
                fontWeight: activeTab === "inbox" ? 700 : 400,
                background: activeTab === "inbox" ? "#dff5ec" : "white",
              }}
            >
              Inbox ({inbox.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("sent")}
              style={{
                padding: "9px 18px",
                borderRadius: 8,
                border: "1px solid #ccc",
                cursor: "pointer",
                fontWeight: activeTab === "sent" ? 700 : 400,
                background: activeTab === "sent" ? "#dff5ec" : "white",
              }}
            >
              Sent ({sent.length})
            </button>

            <button
              type="button"
              onClick={loadMessages}
              style={{
                marginLeft: "auto",
                padding: "9px 14px",
                borderRadius: 8,
                border: "1px solid #ccc",
                cursor: "pointer",
                background: "white",
              }}
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="messages-empty">
              <div className="messages-spinner" />
              <p>Loading your messages...</p>
            </div>
          ) : error ? (
            <div className="messages-empty">
              <p>{error}</p>
              <button onClick={loadMessages}>
                Try Again
              </button>
            </div>
          ) : messages.length === 0 ? (
            <div className="messages-empty">
              <div className="messages-empty-icon">✉</div>
              <h3>
                {activeTab === "inbox"
                  ? "Your inbox is empty"
                  : "No sent messages yet"}
              </h3>
              <p>
                {activeTab === "inbox"
                  ? "When someone contacts you about a product, their messages will appear here."
                  : "Messages you send to buyers and sellers will appear here."}
              </p>
              <Link href="/marketplace">
                Explore Marketplace →
              </Link>
            </div>
          ) : (
            <div className="messages-list">
              {messages.map((message) => {
                const otherUserId =
                  activeTab === "inbox"
                    ? message.sender_id
                    : message.receiver_id;

                return (
                  <Link
                    href={`/messages/${otherUserId}/${message.product_id}`}
                    className="message-card"
                    key={message.id}
                  >
                    <div className="message-avatar">
                      {String(otherUserId).slice(-2)}
                    </div>

                    <div className="message-card-content">
                      <div className="message-card-top">
                        <strong>
                          Student #{otherUserId}
                        </strong>

                        <span>
                          {new Date(
                            message.created_at
                          ).toLocaleString()}
                        </span>
                      </div>

                      <p>{message.content}</p>

                      <div className="message-card-bottom">
                        <span>
                          Product #{message.product_id}
                        </span>

                        {activeTab === "inbox" && !message.is_read && (
                          <span className="message-unread">
                            New
                          </span>
                        )}

                        {activeTab === "sent" && (
                          <span>Sent</span>
                        )}
                      </div>
                    </div>

                    <span className="message-arrow">→</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

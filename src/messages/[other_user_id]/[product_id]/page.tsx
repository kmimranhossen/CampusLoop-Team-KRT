
"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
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

export default function ConversationPage() {
  const params = useParams();
  const router = useRouter();

  const otherUserId = Number(params.other_user_id);
  const productId = Number(params.product_id);

  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const loadConversation = useCallback(async () => {
    const token = localStorage.getItem("campusloop_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/messages/conversation/${otherUserId}/${productId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 401) {
        localStorage.removeItem("campusloop_token");
        router.replace("/login");
        return;
      }

      if (!response.ok) {
        throw new Error("Could not load conversation.");
      }

      const data = await response.json();
      setMessages(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Unable to load conversation. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [otherUserId, productId, router]);

  useEffect(() => {
    const token = localStorage.getItem("campusloop_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setCurrentUserId(Number(payload.sub));
    } catch {
      setError("Invalid login session. Please log in again.");
      setLoading(false);
      return;
    }

    if (
      !Number.isInteger(otherUserId) ||
      !Number.isInteger(productId) ||
      otherUserId <= 0 ||
      productId <= 0
    ) {
      setError("Invalid conversation address.");
      setLoading(false);
      return;
    }

    loadConversation();
  }, [otherUserId, productId, router, loadConversation]);

  async function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanContent = content.trim();

    if (!cleanContent || sending || currentUserId === null) return;

    const token = localStorage.getItem("campusloop_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    const receiverId =
      currentUserId === otherUserId
        ? messages[0]?.sender_id
        : otherUserId;

    if (!receiverId || receiverId === currentUserId) {
      setError("Unable to identify the conversation recipient.");
      return;
    }

    setSending(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/messages/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          receiver_id: receiverId,
          product_id: productId,
          content: cleanContent,
        }),
      });

      if (response.status === 401) {
        localStorage.removeItem("campusloop_token");
        router.replace("/login");
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Message could not be sent."
        );
      }

      setContent("");
      await loadConversation();
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send message."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <main
      style={{
        maxWidth: 850,
        margin: "40px auto",
        padding: 20,
        fontFamily: "Arial, sans-serif",
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 25,
        }}
      >
        <Link
          href="/messages"
          style={{ color: "#16845b", textDecoration: "none" }}
        >
          ← Back to Messages
        </Link>

        <strong>CampusLoop</strong>
      </header>

      <section
        style={{
          border: "1px solid #e5e7eb",
          borderRadius: 14,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: 20,
            background: "#e8f7ef",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          <h2 style={{ margin: 0 }}>Conversation</h2>
          <p style={{ marginBottom: 0, color: "#555" }}>
            Student #{otherUserId} · Product #{productId}
          </p>
        </div>

        <div
          style={{
            padding: 20,
            minHeight: 350,
            maxHeight: 500,
            overflowY: "auto",
            background: "#fafafa",
          }}
        >
          {loading ? (
            <p>Loading messages...</p>
          ) : messages.length === 0 ? (
            <p style={{ textAlign: "center", color: "#777" }}>
              No messages yet. Start the conversation.
            </p>
          ) : (
            messages.map((message) => {
              const isMine = message.sender_id === currentUserId;

              return (
                <div
                  key={message.id}
                  style={{
                    display: "flex",
                    justifyContent: isMine ? "flex-end" : "flex-start",
                    marginBottom: 14,
                  }}
                >
                  <div
                    style={{
                      maxWidth: "75%",
                      padding: "12px 16px",
                      borderRadius: 12,
                      background: isMine ? "#d8f5e5" : "#ffffff",
                      border: "1px solid #e5e7eb",
                    }}
                  >
                    <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>
                      {message.content}
                    </p>

                    <small style={{ color: "#777" }}>
                      {new Date(message.created_at).toLocaleString()}
                    </small>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {error && (
          <p style={{ color: "#c62828", padding: "0 20px" }}>
            {error}
          </p>
        )}

        <form
          onSubmit={handleSend}
          style={{
            display: "flex",
            gap: 10,
            padding: 15,
            borderTop: "1px solid #e5e7eb",
          }}
        >
          <input
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Write your message..."
            maxLength={2000}
            disabled={sending || loading}
            style={{
              flex: 1,
              minWidth: 0,
              padding: 13,
              border: "1px solid #ccc",
              borderRadius: 8,
            }}
          />

          <button
            type="submit"
            disabled={sending || !content.trim() || loading}
            style={{
              padding: "12px 22px",
              background: "#16845b",
              color: "white",
              border: 0,
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            {sending ? "Sending..." : "Send"}
          </button>
        </form>
      </section>
    </main>
  );
}

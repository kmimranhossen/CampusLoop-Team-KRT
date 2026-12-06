
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const detail = data.detail;

        setMessage(
          typeof detail === "string"
            ? detail
            : Array.isArray(detail)
              ? detail.map((item: { msg?: string }) => item.msg || "Invalid input").join(", ")
              : "Invalid email or password."
        );
        return;
      }

      if (!data.access_token || !data.user) {
        setMessage("Login response is incomplete. Please try again.");
        return;
      }

      localStorage.setItem("campusloop_token", data.access_token);
      localStorage.setItem("campusloop_user", JSON.stringify(data.user));

      router.replace("/dashboard");

    } catch (error) {
      console.error("Login error:", error);

      setMessage(
        "Cannot connect to server. Check backend URL, server status and CORS settings."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "30px 20px",
        background:
          "radial-gradient(circle at top left, #e5ecdf 0, transparent 35%), #f8f7f2",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "460px",
          background: "#fffefa",
          padding: "45px 40px",
          borderRadius: "18px",
          border: "1px solid #e5e7df",
          boxShadow: "0 15px 50px rgba(24,61,43,0.08)",
        }}
      >
        <Link href="/" style={{ color: "#315b43", fontSize: "13px", fontWeight: 600 }}>
          ← Back to Home
        </Link>

        <h1 style={{ color: "#183d2b", fontSize: "34px", marginTop: "35px", marginBottom: "8px" }}>
          Welcome Back
        </h1>

        <p style={{ color: "#849087", marginBottom: "30px" }}>
          Sign in to your CampusLoop account.
        </p>

        <form onSubmit={handleLogin}>
          <label style={{ display: "block", marginBottom: "8px" }}>
            Email Address
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            style={inputStyle}
          />

          <label style={{ display: "block", marginTop: "20px", marginBottom: "8px" }}>
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            style={inputStyle}
          />

          {message && (
            <p
              style={{
                color: "#b42318",
                background: "#fff0ee",
                padding: "12px",
                borderRadius: "8px",
                fontSize: "13px",
                marginTop: "18px",
              }}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              marginTop: "25px",
              padding: "15px",
              background: loading ? "#849087" : "#183d2b",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "25px", color: "#849087", fontSize: "14px" }}>
          Don't have an account?{" "}
          <Link href="/register" style={{ color: "#315b43", fontWeight: 700 }}>
            Create Account
          </Link>
        </p>
      </section>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "14px",
  border: "1px solid #e5e7df",
  borderRadius: "6px",
  background: "#fffefa",
  outlineColor: "#315b43",
  color: "#26352c",
};

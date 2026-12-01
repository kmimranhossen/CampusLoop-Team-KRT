
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Recycle, Eye, EyeOff, ArrowRight, ShieldCheck } from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [universityName, setUniversityName] = useState("");
  const [email, setEmail] = useState("");
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setSuccess(false);

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          university_name: universityName.trim(),
          email: email.trim(),
          student_id: studentId.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Registration failed. Please try again."
        );
      }

      setSuccess(true);
      setMessage(
        "Your account has been created successfully. Redirecting to login..."
      );

      setTimeout(() => {
        router.push("/login");
      }, 1800);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-premium">
      <section className="auth-visual">
        <Link href="/" className="auth-logo">
          <span className="auth-logo-icon">
            <Recycle />
          </span>
          <span>
            campus<span>loop</span>
          </span>
        </Link>

        <div className="auth-visual-content">
          <span className="auth-overline">
            A COMMUNITY THAT CIRCLES BACK
          </span>

          <h1>
            Your campus.
            <br />
            Your people.
            <br />
            <em>Your loop.</em>
          </h1>

          <p>
            Join a community where useful things find new homes
            and every exchange brings students closer.
          </p>

          <div className="auth-visual-note">
            <ShieldCheck />
            <span>
              A thoughtful marketplace made for students.
            </span>
          </div>
        </div>

        <span className="auth-copyright">
          © 2026 CampusLoop. A better kind of marketplace.
        </span>
      </section>

      <section className="auth-panel register-panel">
        <Link href="/" className="auth-mobile-logo">
          <Recycle /> campus<span>loop</span>
        </Link>

        <div className="auth-form-wrap">
          <div className="auth-small-label">
            JOIN THE COMMUNITY
          </div>

          <h2>Create your account.</h2>

          <p className="auth-subtitle">
            A better campus marketplace starts with you.
          </p>

          <form onSubmit={handleRegister}>
            <label htmlFor="register-name">
              Full name
            </label>
            <input
              id="register-name"
              type="text"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              required
            />

            <label htmlFor="register-university">
              University name
            </label>
            <input
              id="register-university"
              type="text"
              placeholder="Enter your university name"
              value={universityName}
              onChange={(e) => setUniversityName(e.target.value)}
              required
            />

            <label htmlFor="register-email">
              Email
            </label>
            <input
              id="register-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />

            <label htmlFor="register-student-id">
              Student ID
            </label>
            <input
              id="register-student-id"
              type="text"
              placeholder="Enter your student ID"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              required
            />

            <label htmlFor="register-password">
              Password
            </label>
            <div className="auth-password-field">
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                required
                minLength={8}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            <label htmlFor="register-confirm">
              Confirm password
            </label>
            <div className="auth-password-field">
              <input
                id="register-confirm"
                type={showConfirm ? "text" : "password"}
                placeholder="Enter your password again"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                aria-label="Toggle confirm password visibility"
              >
                {showConfirm ? <EyeOff /> : <Eye />}
              </button>
            </div>

            {message && (
              <div className={success ? "auth-success" : "auth-error"}>
                {message}
              </div>
            )}

            <button
              className="auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create my account"}
              {!loading && <ArrowRight size={17} />}
            </button>
          </form>

          <div className="auth-divider">
            <span>ALREADY A MEMBER?</span>
          </div>

          <Link href="/login" className="auth-secondary">
            Sign in to your account
          </Link>

          <Link href="/" className="auth-back">
            ← Back to marketplace
          </Link>
        </div>

        <div className="auth-panel-bottom">
          <span>Thoughtfully made for campus life.</span>
          <span>Privacy · Community · Reuse</span>
        </div>
      </section>
    </main>
  );
}

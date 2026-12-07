
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

interface Product {
  id: number;
  title: string;
  description: string | null;
  price: number;
  category: string;
  condition: string;
  image_url: string | null;
  is_available: boolean;
  seller_id: number;
  seller: {
    id: number;
    name: string;
    email: string;
    university_name: string;
  };
}

export default function ProductDetailsPage() {
  const params = useParams();
  const id = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Contact Seller states
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [messageStatus, setMessageStatus] = useState("");
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Get logged-in user information
    const token = localStorage.getItem("campusloop_token");
    const userData = localStorage.getItem("campusloop_user");

    if (token) {
      setIsLoggedIn(true);
    }

    if (userData) {
      try {
        const user = JSON.parse(userData);
        setCurrentUserId(Number(user.id));
      } catch {
        console.error("Could not read user information.");
      }
    }

    async function fetchProduct() {
      try {
        const response = await fetch(`${API_URL}/products/${id}`);

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "Product not found!"
              : "Failed to load product details."
          );
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchProduct();
    }
  }, [id]);

  // Send message to seller
  async function handleSendMessage(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessageStatus("");

    const token = localStorage.getItem("campusloop_token");

    if (!token) {
      setMessageStatus("Please login to contact the seller.");
      return;
    }

    if (!message.trim()) {
      setMessageStatus("Please write a message first.");
      return;
    }

    if (!product) return;

    try {
      setSending(true);

      const response = await fetch(`${API_URL}/messages/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          receiver_id: product.seller.id,
          product_id: product.id,
          content: message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to send message."
        );
      }

      setMessage("");
      setMessageStatus("Your message has been sent successfully!");
    } catch (err) {
      setMessageStatus(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setSending(false);
    }
  }

  if (loading) {
    return (
      <main className="product-details-page">
        <div className="product-details-container">
          <h2>Loading Product Details...</h2>
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="product-details-page">
        <div className="product-details-container">
          <h2>{error || "Product not found!"}</h2>
          <Link href="/marketplace" className="details-back-btn">
            Back to Marketplace
          </Link>
        </div>
      </main>
    );
  }

  const isOwnProduct = currentUserId === product.seller.id;

  return (
    <main className="product-details-page">
      <div className="product-details-container">

        <Link href="/marketplace" className="details-back-link">
          ← Back to Marketplace
        </Link>

        <div className="product-details-card">

          {/* Product Image */}
          <div className="product-details-image">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.title}
              />
            ) : (
              <div className="product-no-image">
                No Image Available
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="product-details-info">

            <span className="details-category">
              {product.category}
            </span>

            <h1>{product.title}</h1>

            <h2 className="details-price">
              ৳ {product.price.toLocaleString("en-BD")}
            </h2>

            <p className="details-condition">
              Condition: <strong>{product.condition}</strong>
            </p>

            <p className="details-availability">
              Status:{" "}
              <strong>
                {product.is_available ? "Available" : "Unavailable"}
              </strong>
            </p>

            {/* Description */}
            <div className="details-description">
              <h3>Product Description</h3>
              <p>
                {product.description || "No description provided."}
              </p>
            </div>

            {/* Seller Information */}
            <div className="seller-information">
              <h3>Seller Information</h3>

              <p>
                <strong>Name:</strong> {product.seller.name}
              </p>

              <p>
                <strong>Email:</strong> {product.seller.email}
              </p>

              <p>
                <strong>University:</strong>{" "}
                {product.seller.university_name}
              </p>
            </div>

            {/* Contact Seller */}
            <div className="contact-seller-section">
              <h3>Contact Seller</h3>

              {isOwnProduct ? (
                <p>This is your own listing.</p>
              ) : !isLoggedIn ? (
                <div>
                  <p>Please login to contact the seller.</p>
                  <Link
                    href="/login"
                    className="contact-login-btn"
                  >
                    Login Now
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSendMessage}>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message to the seller..."
                    rows={4}
                    maxLength={2000}
                    required
                  />

                  <button
                    type="submit"
                    disabled={sending}
                    className="contact-send-btn"
                  >
                    {sending ? "Sending..." : "Send Message"}
                  </button>

                  {messageStatus && (
                    <p className="contact-message-status">
                      {messageStatus}
                    </p>
                  )}
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}

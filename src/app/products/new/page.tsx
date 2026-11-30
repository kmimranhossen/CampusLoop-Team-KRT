
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  Image as ImageIcon,
  CheckCircle,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function NewProductPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Textbooks");
  const [condition, setCondition] = useState("Good");
  const [imageUrl, setImageUrl] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("campusloop_token");

    if (!token) {
      router.replace("/login");
    }
  }, [router]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");

    const token = localStorage.getItem("campusloop_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    if (Number(price) <= 0 || !Number.isFinite(Number(price))) {
      setError("Please enter a valid price greater than zero.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/products/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim() || null,
          price: Number(price),
          category,
          condition,
          image_url: imageUrl.trim() || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const message = Array.isArray(data.detail)
          ? data.detail.map((item: { msg: string }) => item.msg).join(", ")
          : data.detail || "Could not create product.";

        throw new Error(message);
      }

      setSuccess("Your product has been added successfully!");

      setTimeout(() => {
        router.push("/marketplace");
      }, 1200);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="add-product-page">
      <header className="add-product-header">
        <Link href="/marketplace" className="add-product-brand">
          <span className="add-product-brand-icon">C</span>
          campus<span>loop</span>
        </Link>

        <Link href="/marketplace" className="add-product-back">
          <ArrowLeft size={16} />
          Marketplace
        </Link>
      </header>

      <section className="add-product-container">
        <div className="add-product-intro">
          <p className="add-product-eyebrow">SELL WITH CAMPUSLOOP</p>

          <h1>
            Give your good things
            <br />
            <span>another go.</span>
          </h1>

          <p>
            Share something useful with fellow students.
            Create your product listing below.
          </p>
        </div>

        <form className="add-product-form" onSubmit={handleSubmit}>
          <div className="add-product-form-heading">
            <div>
              <h2>Product Information</h2>
              <p>Fill in the details of your product.</p>
            </div>

            <span className="add-product-required">* Required</span>
          </div>

          {error && (
            <div className="add-product-alert error">
              {error}
            </div>
          )}

          {success && (
            <div className="add-product-alert success">
              <CheckCircle size={18} />
              {success}
            </div>
          )}

          <div className="add-product-field">
            <label htmlFor="title">Product Title *</label>
            <input
              id="title"
              type="text"
              placeholder="Example: CSE Data Structures Book"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              minLength={2}
              maxLength={150}
              required
            />
          </div>

          <div className="add-product-field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              placeholder="Describe your product, its features and condition..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
            />
          </div>

          <div className="add-product-two-columns">
            <div className="add-product-field">
              <label htmlFor="price">Price (BDT) *</label>
              <div className="add-product-price-input">
                <span>৳</span>
                <input
                  id="price"
                  type="number"
                  placeholder="500"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  min="0.01"
                  step="0.01"
                  required
                />
              </div>
            </div>

            <div className="add-product-field">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="Textbooks">Textbooks</option>
                <option value="Electronics">Electronics</option>
                <option value="Stationery">Stationery</option>
                <option value="Clothing">Clothing</option>
                <option value="Accessories">Accessories</option>
                <option value="Others">Others</option>
              </select>
            </div>
          </div>

          <div className="add-product-field">
            <label htmlFor="condition">Product Condition *</label>
            <select
              id="condition"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              required
            >
              <option value="New">New</option>
              <option value="Like New">Like New</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
            </select>
          </div>

          <div className="add-product-field">
            <label htmlFor="imageUrl">Product Image URL</label>
            <div className="add-product-image-input">
              <ImageIcon size={19} />
              <input
                id="imageUrl"
                type="url"
                placeholder="https://example.com/product-image.jpg"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </div>
            <small>
              Optional. Paste a publicly accessible image URL.
            </small>
          </div>

          {imageUrl && (
            <div className="add-product-preview">
              <p>Image Preview</p>
              <img
                src={imageUrl}
                alt="Product preview"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          )}

          <div className="add-product-actions">
            <Link href="/marketplace" className="add-product-cancel">
              Cancel
            </Link>

            <button type="submit" disabled={loading || !!success}>
              <Plus size={17} />
              {loading ? "Publishing..." : "Publish Product"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

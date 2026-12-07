
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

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
}

export default function MyListingsPage() {
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMyListings() {
      const token = localStorage.getItem("campusloop_token");

      if (!token) {
        router.replace("/login");
        return;
      }

      try {
        const response = await fetch(`${API_URL}/products/my`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("campusloop_token");
          localStorage.removeItem("campusloop_user");
          router.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Could not load your listings.");
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchMyListings();
  }, [router]);

  // DELETE PRODUCT FUNCTION
  async function handleDelete(
    productId: number,
    productTitle: string
  ) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${productTitle}"?`
    );

    if (!confirmed) return;

    const token = localStorage.getItem("campusloop_token");

    if (!token) {
      router.replace("/login");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/products/${productId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.detail || "Failed to delete product.");
      }

      setProducts((previousProducts) =>
        previousProducts.filter(
          (product) => product.id !== productId
        )
      );

      alert("Product deleted successfully!");
    } catch (err) {
      alert(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    }
  }

  return (
    <main className="my-listings-page">
      <header className="my-listings-header">
        <Link href="/" className="my-listings-logo">
          campus<span>loop</span>
        </Link>

        <nav>
          <Link href="/marketplace">Marketplace</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/products/new" className="my-listings-add">
            + Sell Product
          </Link>
        </nav>
      </header>

      <section className="my-listings-container">
        <div className="my-listings-heading">
          <div>
            <p className="my-listings-eyebrow">YOUR CAMPUSLOOP STORE</p>
            <h1>My Listings</h1>
            <p>Manage the products you have listed for students.</p>
          </div>

          <Link href="/products/new" className="my-listings-add">
            + Add Product
          </Link>
        </div>

        <div className="my-listings-count">
          <strong>{products.length}</strong>
          <span>Products Listed</span>
        </div>

        {loading && (
          <p className="my-listings-message">
            Loading your listings...
          </p>
        )}

        {error && (
          <p className="my-listings-error">{error}</p>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="my-listings-empty">
            <h2>No listings yet!</h2>
            <p>You haven't added any products to CampusLoop.</p>
            <Link href="/products/new" className="my-listings-add">
              Add Your First Product
            </Link>
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="my-listings-grid">
            {products.map((product) => (
              <article
                className="my-listing-card"
                key={product.id}
              >
                <div className="my-listing-image">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.title}
                    />
                  ) : (
                    <span>📚</span>
                  )}
                </div>

                <div className="my-listing-content">
                  <div className="my-listing-meta">
                    <span>{product.category}</span>
                    <span
                      className={
                        product.is_available
                          ? "listing-status available"
                          : "listing-status unavailable"
                      }
                    >
                      {product.is_available
                        ? "Available"
                        : "Unavailable"}
                    </span>
                  </div>

                  <h2>{product.title}</h2>

                  <p className="my-listing-description">
                    {product.description ||
                      "No description provided."}
                  </p>

                  <div className="my-listing-footer">
                    <strong>৳{product.price}</strong>
                    <span>{product.condition}</span>
                  </div>

                  <Link
                    href={`/products/edit/${product.id}`}
                    className="my-listing-edit-button"
                  >
                    Edit Product
                  </Link>

                  <button
                    type="button"
                    className="my-listing-delete-button"
                    onClick={() =>
                      handleDelete(product.id, product.title)
                    }
                  >
                    Delete Product
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}


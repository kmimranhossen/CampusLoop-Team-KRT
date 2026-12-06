
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  ArrowLeft,
  RefreshCw,
  Plus,
  Package,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

type Product = {
  id: number;
  title: string;
  description?: string | null;
  price: number;
  category: string;
  condition: string;
  image_url?: string | null;
  is_available: boolean;
  seller_id: number;
};

const categories = [
  "All",
  "Textbooks",
  "Electronics",
  "Stationery",
  "Clothing",
  "Accessories",
  "Others",
];

export default function MarketplacePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchProducts() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/products/`);

      if (!response.ok) {
        throw new Error("Unable to load products.");
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Unexpected product data received.");
      }

      setProducts(data);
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

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.title.toLowerCase().includes(search.toLowerCase()) ||
        (product.description || "")
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        product.category.toLowerCase() === category.toLowerCase();

      return (
        product.is_available &&
        matchesSearch &&
        matchesCategory
      );
    });
  }, [products, search, category]);

  return (
    <main className="marketplace-page">
      <header className="market-header">
        <div className="market-header-inner">
          <Link href="/" className="market-brand">
            <span className="market-brand-icon">
              <ShoppingBag size={21} />
            </span>
            campus<span>loop</span>
          </Link>

          <nav className="market-nav">
            <Link href="/">Home</Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/my-listings">My Listings</Link>
          </nav>

          <Link href="/products/new" className="market-add-btn">
            <Plus size={16} />
            Sell Product
          </Link>
        </div>
      </header>

      <section className="market-hero">
        <div className="market-container">
          <Link href="/dashboard" className="market-back">
            <ArrowLeft size={15} />
            Back to Dashboard
          </Link>

          <p className="market-eyebrow">
            CAMPUS COMMUNITY MARKETPLACE
          </p>

          <h1>
            Find your next
            <br />
            <span>good thing.</span>
          </h1>

          <p className="market-description">
            Discover books, electronics, study essentials and
            creative finds shared by fellow students.
          </p>

          <div className="market-search">
            <Search size={20} />
            <input
              type="search"
              placeholder="Search books, electronics, stationery..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="market-container market-content">
        <div className="market-section-heading">
          <div>
            <p className="market-eyebrow">EXPLORE CAMPUSLOOP</p>
            <h2>Marketplace</h2>
            <p>Find something useful. Give something another go.</p>
          </div>

          <button
            className="market-refresh"
            onClick={fetchProducts}
            disabled={loading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>

        <div className="market-categories">
          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item
                  ? "market-category active"
                  : "market-category"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="market-results">
          <span>
            {loading
              ? "Loading products..."
              : `${filteredProducts.length} products found`}
          </span>
        </div>

        {loading ? (
          <div className="market-message">
            <RefreshCw className="market-spinner" size={30} />
            <p>Loading marketplace...</p>
          </div>
        ) : error ? (
          <div className="market-message">
            <Package size={38} />
            <h3>Could not load products</h3>
            <p>{error}</p>
            <button onClick={fetchProducts} className="market-retry">
              Try Again
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="market-message">
            <Package size={42} />
            <h3>No products found</h3>
            <p>
              Try another search or category, or be the first to
              list a product.
            </p>
            <Link href="/products/new" className="market-retry">
              Add a Product
            </Link>
          </div>
        ) : (
          <div className="market-grid">
            {filteredProducts.map((product) => (
              <article className="market-card" key={product.id}>
                <Link
                  href={`/products/${product.id}`}
                  className="market-card-image"
                >
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.title}
                    />
                  ) : (
                    <div className="market-image-placeholder">
                      <ShoppingBag size={42} />
                      <span>CampusLoop</span>
                    </div>
                  )}
                </Link>

                <div className="market-card-body">
                  <div className="market-card-meta">
                    <span>{product.category}</span>
                    <span>{product.condition}</span>
                  </div>

                  <Link href={`/products/${product.id}`}>
                    <h3>{product.title}</h3>
                  </Link>

                  <p className="market-card-description">
                    {product.description || "No description provided."}
                  </p>

                  <div className="market-card-footer">
                    <strong>
                      ৳{Number(product.price).toLocaleString("en-BD")}
                    </strong>

                    <Link
                      href={`/products/${product.id}`}
                      className="market-view-btn"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="market-footer">
        <Link href="/" className="market-brand">
          campus<span>loop</span>
        </Link>
        <p>Give good things another go.</p>
        <span>© 2026 CampusLoop. Built for students.</span>
      </footer>
    </main>
  );
}

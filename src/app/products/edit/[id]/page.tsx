
"use client";

import { useEffect, useState } from "react";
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

  useEffect(() => {
    async function fetchProduct() {
      try {
        const response = await fetch(`${API_URL}/products/${id}`);

        if (!response.ok) {
          throw new Error("Product not found.");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading) {
    return (
      <main className="product-details-page">
        <p>Loading product details...</p>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="product-details-page">
        <h2>{error || "Product not found."}</h2>
        <Link href="/marketplace" className="details-back-btn">
          Back to Marketplace
        </Link>
      </main>
    );
  }

  return (
    <main className="product-details-page">
      <div className="product-details-container">
        <Link href="/marketplace" className="details-back-link">
          ← Back to Marketplace
        </Link>

        <div className="product-details-card">
          <div className="product-details-image">
            {product.image_url ? (
              <img src={product.image_url} alt={product.title} />
            ) : (
              <div className="product-no-image">
                No Image Available
              </div>
            )}
          </div>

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

            <div className="details-description">
              <h3>Product Description</h3>
              <p>
                {product.description || "No description provided."}
              </p>
            </div>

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
          </div>
        </div>
      </div>
    </main>
  );
}

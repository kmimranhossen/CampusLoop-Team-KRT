
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight, Recycle, BookOpen, Palette, Laptop,
  GraduationCap, ShieldCheck, Search, Plus, Heart,
  Menu, X, Sparkles
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

const fallbackProducts = [
  { id: "a", name: "Academic Textbooks", category: "BOOKS", price: "৳350", condition: "Good condition", icon: "book" },
  { id: "b", name: "Study Essentials", category: "STATIONERY", price: "৳180", condition: "Pre-loved", icon: "palette" },
  { id: "c", name: "Creative Finds", category: "CREATIVE", price: "৳450", condition: "Handmade", icon: "sparkles" },
  { id: "d", name: "Student Accessories", category: "ACCESSORIES", price: "৳600", condition: "Like new", icon: "laptop" },
];

export default function HomePage() {
  const [products, setProducts] = useState<any[]>(fallbackProducts);
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/products/`)
      .then((res) => res.ok ? res.json() : Promise.reject())
      .then((data) => {
        if (Array.isArray(data) && data.length) setProducts(data);
      })
      .catch(() => {});
  }, []);

  const filtered = products.filter((p) =>
    String(p.name || p.title || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="home-page">
      <div className="announcement">
        A BETTER KIND OF MARKETPLACE <span>✦</span> Made for campus life
      </div>

      <header className="site-header">
        <div className="site-header-inner">
          <Link href="/" className="brand">
            <span className="brand-icon"><Recycle size={23} /></span>
            <span>campus<span className="brand-gold">loop</span></span>
          </Link>

          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={menuOpen ? "main-nav nav-open" : "main-nav"}>
            <a href="#categories" onClick={() => setMenuOpen(false)}>Explore</a>
            <a href="#marketplace" onClick={() => setMenuOpen(false)}>Marketplace</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>Our story</a>
          </nav>

          <div className="header-actions">
            <Link href="/login" className="header-login">Sign in</Link>
            <Link href="/register" className="header-join">Join CampusLoop <ArrowRight size={15} /></Link>
          </div>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span /> THE STUDENT MARKETPLACE</div>
            <h1>Good things<br />find their <em>people.</em></h1>
            <p className="hero-description">
              Discover pre-loved essentials, find your next campus favourite
              and give great things another beginning.
            </p>
            <div className="hero-actions">
              <a href="#marketplace" className="btn-primary">Explore marketplace <ArrowRight size={17} /></a>
              <Link href="/register" className="btn-text">Become a member <ArrowRight size={15} /></Link>
            </div>
            <div className="hero-proof">
              <span><ShieldCheck size={16} /> Student community</span>
              <span><Recycle size={16} /> Reuse more, waste less</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-image-placeholder">
              <div className="hero-art-circle"><Recycle size={78} strokeWidth={1} /></div>
              <span className="hero-art-caption">A second life<br />for good things.</span>
              <span className="hero-art-number">01 / COMMUNITY</span>
            </div>
            <div className="floating-note">
              <span className="floating-icon"><Sparkles size={20} /></span>
              <span><b>Find something lovely.</b><small>Right here on campus.</small></span>
            </div>
            <div className="hero-stamp">GOOD THINGS<br /><span>GO</span><br />AROUND</div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="trust-inner">
          <span><GraduationCap /> Made for students</span>
          <span><Recycle /> Give things another go</span>
          <span><ShieldCheck /> Community first</span>
          <span><Heart /> Local campus connections</span>
        </div>
      </section>

      <section className="content-section" id="categories">
        <div className="section-heading">
          <div>
            <div className="eyebrow">A LITTLE BIT OF EVERYTHING</div>
            <h2>Find your next <em>favourite.</em></h2>
            <p>Good finds, useful things and creative discoveries.</p>
          </div>
          <a href="#marketplace" className="subtle-link">Browse all <ArrowRight size={15} /></a>
        </div>

        <div className="category-grid">
          <a href="#marketplace" className="category-card">
            <span className="category-icon"><BookOpen /></span>
            <span><b>Books & Notes</b><small>Learn something new</small></span><ArrowRight className="category-arrow" />
          </a>
          <a href="#marketplace" className="category-card">
            <span className="category-icon gold"><Palette /></span>
            <span><b>Creative Finds</b><small>Made with imagination</small></span><ArrowRight className="category-arrow" />
          </a>
          <a href="#marketplace" className="category-card">
            <span className="category-icon blue"><Laptop /></span>
            <span><b>Tech & Accessories</b><small>Little things that help</small></span><ArrowRight className="category-arrow" />
          </a>
          <a href="#marketplace" className="category-card">
            <span className="category-icon pink"><GraduationCap /></span>
            <span><b>Study Essentials</b><small>Ready for your next class</small></span><ArrowRight className="category-arrow" />
          </a>
        </div>
      </section>

      <section className="market-section" id="marketplace">
        <div className="content-section">
          <div className="section-heading">
            <div>
              <div className="eyebrow">THE CAMPUS EDIT</div>
              <h2>Worth a second <em>look.</em></h2>
              <p>Explore what's being shared by the community.</p>
            </div>
            <Link href="/login" className="subtle-link">Start selling <ArrowRight size={15} /></Link>
          </div>

          <div className="market-search">
            <Search size={18} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search books, stationery, accessories..." />
          </div>

          <div className="product-grid">
            {filtered.length ? filtered.map((product, index) => (
              <article className="product-card" key={product.id ?? index}>
                <div className={`product-art product-art-${index % 4}`}>
                  {product.image_url || product.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={product.image_url || product.image} alt={product.name || product.title || "Campus product"} />
                  ) : (
                    <div className="product-art-symbol">
                      {index % 4 === 0 ? <BookOpen /> : index % 4 === 1 ? <Palette /> : index % 4 === 2 ? <Laptop /> : <Sparkles />}
                    </div>
                  )}
                  <span className="product-tag">{product.category || fallbackProducts[index % 4].category}</span>
                  <span className="product-number">0{index + 1}</span>
                </div>
                <div className="product-info">
                  <span className="product-condition">{product.condition || "CAMPUS FIND"}</span>
                  <h3>{product.name || product.title || "Student marketplace find"}</h3>
                  <div className="product-bottom">
                    <b>{product.price != null ? (typeof product.price === "number" ? `৳${product.price}` : product.price) : product.price_str || fallbackProducts[index % 4].price}</b>
                    <span>View item <ArrowRight size={14} /></span>
                  </div>
                </div>
              </article>
            )) : <p className="empty-products">No matching products found. Try another search.</p>}
          </div>
          <p className="market-note">Product availability and details may change. Connect with the seller for more information.</p>
        </div>
      </section>

      <section className="story-section content-section" id="about">
        <div className="story-art"><Recycle size={100} strokeWidth={1} /><span>Reuse. Reconnect. Repeat.</span></div>
        <div className="story-copy">
          <div className="eyebrow">MORE THAN A MARKETPLACE</div>
          <h2>Small exchanges.<br /><em>Better beginnings.</em></h2>
          <p>CampusLoop brings students together to exchange useful things, discover creative finds and make campus life a little more connected.</p>
          <Link href="/register" className="btn-primary">Be part of the loop <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="join-banner content-section">
        <div><div className="eyebrow">YOUR CAMPUS. YOUR COMMUNITY.</div><h2>Have something good<br />to pass <em>along?</em></h2><p>Give your things a new story. Someone on campus might need them.</p></div>
        <Link href="/register" className="btn-light">Create your account <ArrowRight size={16} /></Link>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <Link href="/" className="brand footer-brand"><span className="brand-icon"><Recycle size={22} /></span><span>campus<span className="brand-gold">loop</span></span></Link>
            <p>A student-powered marketplace<br />for good things and new beginnings.</p>
          </div>
          <div className="footer-links"><b>EXPLORE</b><a href="#categories">Categories</a><a href="#marketplace">Marketplace</a><a href="#about">Our story</a></div>
          <div className="footer-links"><b>YOUR ACCOUNT</b><Link href="/login">Sign in</Link><Link href="/register">Create account</Link></div>
          <div className="footer-bottom">© 2026 CampusLoop · Made for campus life.</div>
        </div>
      </footer>
    </main>
  );
}

// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase, initError } from '../utils/supabaseClient';

const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500",
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=500",
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=500",
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=500"
];

const FIXED_CATEGORIES = [
  { name: "FEATURES", raw: "⚡ Features" },
  { name: "INDUSTRY INSIGHT", raw: "📈 Industry Insight" },
  { name: "ARTICLES", raw: "📝 Articles" },
  { name: "USE CASES", raw: "💼 Use Cases" }
];

const normalizeCategory = (cat) => {
  if (!cat) return "";
  return cat.replace(/^[^\w\s&]+/, '').trim();
};

export default function Home() {
  const [blogs, setBlogs] = useState([]);
  const [allHuzzlerBlogs, setAllHuzzlerBlogs] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [blogCount, setBlogCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [errorState, setErrorState] = useState(initError);

  useEffect(() => {
    fetchBlogs();
  }, []);

  useEffect(() => {
    applyFilterAndSearch();
  }, [selectedCategory, searchQuery, allHuzzlerBlogs]);

  async function fetchBlogs() {
    if (initError || !supabase) {
      setErrorState(initError || "Supabase configuration failure");
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('zuntra_blogs')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const cleaned = (data || []).map(b => {
        const normCat = normalizeCategory(b.category || "");
        return {
          ...b,
          topic: b.subtopics || b.tags || normCat || "General",
          cleanCategory: normCat
        };
      });

      setAllHuzzlerBlogs(cleaned);
    } catch (err) {
      console.error("Error fetching items:", err);
      setErrorState(err.message);
    } finally {
      setLoading(false);
    }
  }

  function applyFilterAndSearch() {
    let result = allHuzzlerBlogs;

    if (selectedCategory) {
      result = result.filter(b => b.cleanCategory.toLowerCase() === selectedCategory.toLowerCase());
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(b =>
        (b.title && b.title.toLowerCase().includes(q)) ||
        (b.subtitle && b.subtitle.toLowerCase().includes(q)) ||
        (b.topic && b.topic.toLowerCase().includes(q)) ||
        (b.tags && b.tags.toLowerCase().includes(q)) ||
        (b.author && b.author.toLowerCase().includes(q)) ||
        (b.cleanCategory && b.cleanCategory.toLowerCase().includes(q))
      );
    }

    setBlogs(result);
    setBlogCount(result.length);
  }

  const featuredBlog = allHuzzlerBlogs.find(b => b.featured) || allHuzzlerBlogs[0] || null;
  const featuredInitials = (featuredBlog?.author || "Huzzler Team")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join("");

  return (
    <div>
      {/* Hero Module Frame */}
      <div className="hero-wrapper">
        <main className="hero-container" id="home">
          <section className="hero-content">
            <div className="badge">⚡ Huzzler Insights</div>
            <h1>The Future of <br /><span className="highlight">Freelancing, AI &<br />Remote Work</span></h1>
            <p>
              Actionable insights, hiring trends, productivity guides,<br />
              freelance success stories, AI workflows, and expert advice.
            </p>

            <div className="search-bar">
              <input
                type="text"
                placeholder="Search articles, guides, trends..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                className="search-btn"
                onClick={() => {
                  const el = document.getElementById("blogs");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Search
              </button>
            </div>

            <div className="hero-tags">
              {FIXED_CATEGORIES.map(cat => (
                <span
                  key={cat.name}
                  className={`tag cursor-pointer ${selectedCategory === cat.name ? "active" : ""}`}
                  onClick={() => {
                    setSelectedCategory(selectedCategory === cat.name ? null : cat.name);
                    const el = document.getElementById("blogs");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {cat.name}
                </span>
              ))}
            </div>
          </section>

          <section className="hero-dashboard">
            {featuredBlog ? (
              <Link to={`/blog/${featuredBlog.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                <div className="hero-featured-card">
                  <div className="featured-img">
                    <h3>{featuredBlog.cleanCategory || "Featured"}</h3>
                    <p>{featuredBlog.subtitle || "Featured Article"}</p>
                  </div>
                  <div className="featured-info">
                    <span className="tag-sm">{featuredBlog.cleanCategory || "Featured"}</span>
                    <h4>{featuredBlog.title}</h4>
                    <div className="author-meta">
                      <div className="author-avatar">{featuredInitials || "HZ"}</div>
                      <div>
                        <p className="author-name">{featuredBlog.author || "Huzzler Team"}</p>
                        <p className="author-role">{featuredBlog.date || "Huzzler Editorial"}</p>
                      </div>
                    </div>
                    <div className="post-stats">
                      <span>🖊 {featuredBlog.time || "5 min read"}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ) : (
              <div className="hero-featured-card">
                <div className="featured-img">
                  <h3>AI Hiring 2026</h3>
                  <p>The definitive guide</p>
                </div>
                <div className="featured-info">
                  <span className="tag-sm">AI & Freelancing</span>
                  <h4>How AI Is Transforming Freelance Hiring in 2026</h4>
                  <div className="author-meta">
                    <div className="author-avatar">SJ</div>
                    <div>
                      <p className="author-name">Sarah Johnson</p>
                      <p className="author-role">Senior Editor · Huzzler</p>
                    </div>
                  </div>
                  <div className="post-stats">
                    <span>🖊 8 min read</span>
                    <span>👁 12.5K views</span>
                  </div>
                </div>
              </div>
            )}
          </section>
        </main>
      </div>

      {/* Dynamic Content Workspace */}
      <section className="blog-section" id="blogs">
        <h1>Published Articles</h1>
        <p className="subtitle">Read useful career tips and grow your opportunities</p>

        <div className="blog-layout">
          {/* Categories Navigation Sidebar Component */}
          <div className="blog-sidebar">
            <div
              className={`category ${selectedCategory === null ? 'active' : ''}`}
              onClick={() => setSelectedCategory(null)}
            >
              🌐 All Categories
            </div>
            {FIXED_CATEGORIES.map((cat) => (
              <div
                key={cat.name}
                className={`category ${selectedCategory === cat.name ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.name)}
              >
                {cat.raw}
              </div>
            ))}
          </div>

          {/* Core Content Layout Workspace Grid Feed */}
          <div className="blog-main">
            <h2>{selectedCategory || "All Categories"} - {blogCount} Blogs</h2>

            {errorState ? (
              <div style={{ color: '#ef4444', padding: '20px', background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: '16px' }}>
                <strong>Configuration Error:</strong> {errorState}
              </div>
            ) : loading ? (
              <div className="blog-loading" style={{ padding: '40px 0', color: '#64748b' }}>Loading articles...</div>
            ) : (
              <div className="blog-grid">
                {blogs.map((blog, idx) => {
                  const currentImage = blog.image_url || FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];
                  return (
                    <div className="blog-card" key={blog.id}>
                      <img src={currentImage} alt={blog.title} />
                      <div className="blog-card-content">
                        <h3>{blog.title || "Untitled Post"}</h3>
                        <p className="topic-text">
                          Topic: {blog.topic || 'General'}
                        </p>
                        <Link to={`/blog/${blog.id}`}>
                          <button>Read More</button>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA Element Area Banner */}
      <section className="join-section" id="download">
        <div className="join-card">
          <h2>Ready To Join Huzzler?</h2>
          <p>
            Join the platform built for modern freelancers, creators and businesses.
            Start discovering talent, managing work and growing smarter today.
          </p>
          <a
            href="https://play.google.com/store/apps/details?id=com.huzzler.app"
            target="_blank"
            rel="noopener noreferrer"
            className="join-btn"
          >
            Download Now
          </a>
        </div>
      </section>
    </div>
  );
}
// src/pages/BlogDetails.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase, initError } from '../utils/supabaseClient';

const SIDE_FALLBACKS = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200",
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200",
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200",
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200"
];

export default function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    async function fetchIndividualPost() {
      if (initError || !supabase) {
        setErrorMsg(initError || "Failed to initialize standard connection.");
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('blogs')
          .select('*')
          .eq('id', id)
          .single();

        if (error || !data) throw error || new Error("Blog element not encountered");

        setBlog(data);
      } catch (err) {
        console.error(err);
        setErrorMsg("We couldn't find the blog you're looking for.");
      } finally {
        setLoading(false);
      }
    }

    fetchIndividualPost();
  }, [id]);

  if (loading) {
    return <main className="blog-detail-container"><div className="blog-loading">Loading blog details...</div></main>;
  }

  if (errorMsg || !blog) {
    return (
      <main className="blog-detail-container">
        <div className="blog-error">
          <h2>Blog Not Found</h2>
          <p>{errorMsg || "No context data matching identifier index parameters."}</p>
          <Link to="/" style={{ color: '#6366f1', textDecoration: 'none', marginTop: '20px', display: 'inline-block' }}>&larr; Back to Home</Link>
        </div>
      </main>
    );
  }

  const charCode = id.toString().charCodeAt(0) || 0;
  const imageDisplayUrl = blog.image_url || SIDE_FALLBACKS[charCode % SIDE_FALLBACKS.length];

  const parsedDateString = new Date(blog.created_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  // Centered Premium Super UI Button Styles
  const wrapperStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    margin: '50px 0 30px 0',
  };

  const buttonStyle = {
    display: 'inline-block',
    background: '#4f46e5', // Dynamic modern brand indigo
    color: '#ffffff',
    padding: '14px 40px',
    borderRadius: '50px',
    fontSize: '1.05rem',
    fontWeight: '600',
    textDecoration: 'none',
    letterSpacing: '0.3px',
    boxShadow: '0 4px 18px rgba(79, 70, 229, 0.35)',
    transition: 'transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  };

  return (
    <main className="blog-detail-wrapper">
      <div className="blog-detail-hero">
        <div className="blog-header-inner">
          <div className="blog-badge-light">{blog.topic || 'General'}</div>
          <h1 className="blog-title-light">{blog.title}</h1>

          <div className="author-meta" style={{ marginBottom: '30px', color: '#cbd5e1' }}>
            <div className="author-avatar" style={{ background: '#3b82f6', color: 'white' }}>SJ</div>
            <div>
              <p className="author-name" style={{ color: 'white' }}>Sarah Johnson</p>
              <p className="author-role" style={{ color: '#94a3b8' }}>Senior Editor</p>
            </div>
            <div className="post-stats" style={{ marginLeft: 'auto', gap: '15px' }}>
              <span>📅 {parsedDateString}</span>
              <span>⏱️ 5 min read</span>
            </div>
          </div>

          <img src={imageDisplayUrl} alt={blog.title} className="blog-hero-img-inner" />
        </div>
      </div>

      <div className="blog-detail-container">
        {/* Renders your live blog content directly */}
        <div className="blog-content" dangerouslySetInnerHTML={{ __html: blog.content }} />

        {/* Centered Homepage-Style Super UI Button */}
        <div style={wrapperStyle}>
          <a
            href="https://play.google.com/store/apps/details?id=com.huzzler.app"
            target="_blank"
            rel="noopener noreferrer"
            style={buttonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#4338ca';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 22px rgba(79, 70, 229, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#4f46e5';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 18px rgba(79, 70, 229, 0.35)';
            }}
          >
            Get the blog on Huzzler
          </a>
        </div>
      </div>
    </main>
  );
}
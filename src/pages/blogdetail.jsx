// src/pages/BlogDetails.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { marked } from 'marked';
import { supabase, initError } from '../utils/supabaseClient';

const SIDE_FALLBACKS = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200",
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200",
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200",
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200"
];

function cleanBlogContent(raw) {
  if (!raw) return "";
  let clean = raw;

  // 1. Remove Markdown headers for Metadata / Meta Description / Keywords
  clean = clean.replace(/#{1,6}\s*(?:SEO\s*)?Metadata\s*:?\s*\n(?:[*-]\s*.*(?:\n|$))*/gi, '');
  clean = clean.replace(/#{1,6}\s*(?:Meta\s+Description|Keywords?|Search\s+Intent)\s*:?\s*\n(?:[^\n#]+(?:\n|$))*/gi, '');

  // 2. Remove Markdown / plain lines for Meta Description / Keywords / Search Intent / Metadata
  clean = clean.replace(/(?:^|\n)\s*(?:\*\*)?(?:Meta\s+Description|Keywords?|Search\s+Intent|Metadata)\s*:?\s*(?:\*\*)?\s*:[^\n]*/gi, '');
  clean = clean.replace(/(?:^|\n)\s*(?:\*\*)?(?:Meta\s+Description|Keywords?|Search\s+Intent)\s*:[^\n]*/gi, '');

  // 3. Remove HTML headings for Metadata / Meta Description / Keywords and following elements
  clean = clean.replace(/<h[1-6][^>]*>\s*(?:SEO\s*)?Metadata\s*:?\s*<\/h[1-6]>\s*(?:<(?:ul|ol|p|div)[^>]*>[\s\S]*?<\/(?:ul|ol|p|div)>)?/gi, '');
  clean = clean.replace(/<h[1-6][^>]*>\s*(?:Meta\s+Description|Keywords?|Search\s+Intent)\s*:?\s*<\/h[1-6]>\s*(?:<p[^>]*>[\s\S]*?<\/p>|<(?:ul|ol)[^>]*>[\s\S]*?<\/(?:ul|ol)>)?/gi, '');

  // 4. Remove HTML paragraphs with Meta Description, Keywords, Search Intent
  clean = clean.replace(/<p[^>]*>(?:\s*<strong[^>]*>)?\s*(?:Meta\s+Description|Keywords?|Search\s+Intent)\s*:?[\s\S]*?<\/p>/gi, '');
  clean = clean.replace(/<p[^>]*>[\s\S]*?(?:<strong>\s*Meta\s+Description\s*:?<\/strong>|<strong>\s*Keywords?\s*:?<\/strong>)[\s\S]*?<\/p>/gi, '');

  // 5. Remove HTML list items with Meta Description, Keywords, Search Intent
  clean = clean.replace(/<li[^>]*>[\s\S]*?(?:Meta\s+Description|Keywords?|Search\s+Intent)[\s\S]*?<\/li>/gi, '');

  // 6. Clean up empty tags
  clean = clean.replace(/<(?:ul|ol|p|div)[^>]*>\s*<\/(?:ul|ol|p|div)>/gi, '');

  // 7. Remove leading redundant h1 if present
  clean = clean.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/i, '');
  clean = clean.replace(/^\s*#\s+[^\n]+\n+/i, '');

  clean = clean.trim();

  // If content contains markdown markers (e.g. ##, **, etc.), parse through marked
  if (clean.includes('##') || clean.includes('**') || clean.startsWith('#')) {
    try {
      clean = marked.parse(clean);
    } catch (e) {
      console.warn("Markdown parsing fallback:", e);
    }
  }

  return clean;
}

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
        const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
        const query = supabase
          .from('zuntra_blogs')
          .select('*');

        const { data, error } = isUuid
          ? await query.eq('id', id).single()
          : await query.eq('slug', id).single();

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

  const sanitizedContent = useMemo(() => {
    if (!blog || !blog.content) return "";
    return cleanBlogContent(blog.content);
  }, [blog]);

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

  let displayBadge = blog.category || blog.topic || 'General';
  if (displayBadge.includes('|||')) {
    displayBadge = displayBadge.split('|||')[0].trim();
  }
  displayBadge = displayBadge.replace(/^[^\w\s&]+/, '').trim() || 'Freelancing';

  return (
    <main className="blog-detail-wrapper">
      <div className="blog-detail-hero">
        <div className="blog-header-inner">
          {/* Back Button */}
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#c7d2fe',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: '600',
              marginBottom: '20px',
              padding: '8px 16px',
              borderRadius: '12px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              backdropFilter: 'blur(8px)',
              transition: 'all 0.2s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.18)';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.transform = 'translateX(-3px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
              e.currentTarget.style.color = '#c7d2fe';
              e.currentTarget.style.transform = 'translateX(0)';
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            Back to Blogs
          </Link>

          <div>
            <div className="blog-badge-light">{displayBadge}</div>
          </div>
          <h1 className="blog-title-light">{blog.title}</h1>
          {blog.subtitle && (
            <p style={{ color: '#cbd5e1', fontSize: '1.05rem', marginBottom: '20px', lineHeight: 1.6 }}>
              {blog.subtitle}
            </p>
          )}

          <div className="author-meta" style={{ marginBottom: '30px', color: '#cbd5e1' }}>
            <div className="author-avatar" style={{ background: blog.color || '#3b82f6', color: 'white' }}>
              {(blog.author || 'Huzzler Team').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'HZ'}
            </div>
            <div>
              <p className="author-name" style={{ color: 'white' }}>{blog.author || 'Huzzler Team'}</p>
              <p className="author-role" style={{ color: '#94a3b8' }}>Editorial</p>
            </div>
            <div className="post-stats" style={{ marginLeft: 'auto', gap: '15px' }}>
              <span>📅 {blog.date || parsedDateString}</span>
              <span>⏱️ {blog.time || '5 min read'}</span>
            </div>
          </div>

          <img src={imageDisplayUrl} alt={blog.title} className="blog-hero-img-inner" />
        </div>
      </div>

      <div className="blog-detail-container">
        {/* Renders your live clean blog content */}
        <div className="blog-content" dangerouslySetInnerHTML={{ __html: sanitizedContent }} />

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
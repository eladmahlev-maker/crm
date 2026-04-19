import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';

export default function BlogPostPreview() {
  const params = new URLSearchParams(window.location.search);
  const websiteId = params.get('id');
  const postId = params.get('post');

  const [post, setPost] = useState(null);
  const [website, setWebsite] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [posts, sites] = await Promise.all([
        base44.entities.BlogPost.filter({ id: postId }),
        base44.entities.Website.filter({ id: websiteId }),
      ]);
      setPost(posts[0] || null);
      setWebsite(sites[0] || null);
      setLoading(false);
    };
    if (postId && websiteId) load();
    else setLoading(false);
  }, [postId, websiteId]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050818' }}>
        <div style={{ width: 36, height: 36, border: '3px solid rgba(99,102,241,0.2)', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );
  }

  if (!post) {
    return (
      <div style={{ minHeight: '100vh', background: '#050818', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', fontFamily: 'Heebo, sans-serif' }}>
        <div style={{ fontSize: '3rem' }}>📄</div>
        <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>פוסט לא נמצא</p>
        <button onClick={() => window.history.back()} style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: 10, padding: '0.6rem 1.5rem', fontWeight: 700, cursor: 'pointer', fontFamily: 'Heebo, sans-serif' }}>
          ← חזור
        </button>
      </div>
    );
  }

  const design = website?.global_design || {};
  const accent = design.accentColor || '#6366f1';
  const font = design.fontFamily || 'Heebo';
  const darkText = design.darkText || '#0f172a';
  const fontUrl = `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}:wght@300;400;500;600;700;800;900&display=swap`;

  return (
    <div dir="rtl" style={{ fontFamily: `'${font}', sans-serif`, background: '#fff', minHeight: '100vh', color: darkText }}>
      <link rel="stylesheet" href={fontUrl} />

      {/* Nav */}
      <nav style={{ background: '#fff', borderBottom: '1px solid #f1f5f9', padding: '0 40px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
        <button
          onClick={() => window.history.back()}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', color: accent, fontWeight: 700, fontSize: '0.9rem', fontFamily: `'${font}', sans-serif` }}
        >
          → חזור לבלוג
        </button>
        <div style={{ fontWeight: 900, fontSize: '1.1rem', color: darkText }}>{website?.name || ''}</div>
      </nav>

      {/* Hero */}
      <div style={{ maxWidth: 780, margin: '0 auto', padding: '60px 40px 0' }}>
        {post.category && (
          <div style={{ display: 'inline-block', background: `${accent}15`, color: accent, borderRadius: 8, padding: '4px 12px', fontSize: '0.78rem', fontWeight: 700, marginBottom: '1.25rem' }}>
            {post.category}
          </div>
        )}
        <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 900, color: darkText, lineHeight: 1.15, letterSpacing: '-0.03em', marginBottom: '1rem' }}>
          {post.title}
        </h1>
        {post.excerpt && (
          <p style={{ fontSize: '1.15rem', color: '#64748b', lineHeight: 1.75, marginBottom: '1.5rem' }}>{post.excerpt}</p>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
          {post.author_name && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              {post.author_avatar
                ? <img src={post.author_avatar} alt="" style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover' }} />
                : <div style={{ width: 36, height: 36, borderRadius: '50%', background: `${accent}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: accent, fontSize: '1rem' }}>{post.author_name[0]}</div>
              }
              <span style={{ fontWeight: 600, color: darkText, fontSize: '0.9rem' }}>{post.author_name}</span>
            </div>
          )}
          {post.published_date && (
            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{post.published_date}</span>
          )}
        </div>
      </div>

      {/* Cover image */}
      {post.cover_image && (
        <div style={{ maxWidth: 900, margin: '0 auto 3rem', padding: '0 40px' }}>
          <img src={post.cover_image} alt={post.title} style={{ width: '100%', borderRadius: 20, maxHeight: 480, objectFit: 'cover', boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }} />
        </div>
      )}

      {/* Content */}
      <div style={{ maxWidth: 780, margin: '0 auto', padding: '0 40px 100px' }}>
        {post.content ? (
          <div
            style={{ fontSize: '1.05rem', lineHeight: 1.9, color: '#334155' }}
            dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br/>') }}
          />
        ) : (
          <p style={{ color: '#94a3b8', fontStyle: 'italic' }}>אין תוכן לפוסט זה.</p>
        )}

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #f1f5f9' }}>
            {post.tags.map((tag, i) => (
              <span key={i} style={{ background: '#f1f5f9', color: '#64748b', borderRadius: 8, padding: '4px 12px', fontSize: '0.8rem', fontWeight: 600 }}>{tag}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';

export default function BlogBlock({ block, design, pageId }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';

  const [posts, setPosts] = useState([]);

  // Get websiteId from URL to fetch the right posts
  const websiteId = new URLSearchParams(window.location.search).get('id');

  useEffect(() => {
    if (!websiteId) return;
    base44.entities.BlogPost.filter({ website_id: websiteId, status: 'published' }, '-published_date', block.count || 4)
      .then(data => {
        if (data.length > 0) setPosts(data);
        else setPosts(PLACEHOLDER_POSTS.slice(0, block.count || 3));
      })
      .catch(() => setPosts(PLACEHOLDER_POSTS.slice(0, block.count || 3)));
  }, [websiteId, block.count]);

  const handlePostClick = (post) => {
    // If real post, navigate to blog post preview
    if (post.id) {
      window.open(`/blog-post-preview?id=${websiteId}&post=${post.id}`, '_blank');
    }
  };

  const displayPosts = posts.length > 0 ? posts : PLACEHOLDER_POSTS.slice(0, block.count || 3);

  if (block.variant === 'featured') {
    const [main, ...rest] = displayPosts;
    return (
      <section style={{ background: '#fff', padding: '96px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, marginBottom: '2.5rem', letterSpacing: '-0.025em' }}>{block.title}</h2>}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {/* Featured */}
            <div onClick={() => handlePostClick(main)} style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid #e2e8f0', cursor: 'pointer', transition: 'box-shadow 0.2s' }}
              onMouseOver={e => e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)'}
              onMouseOut={e => e.currentTarget.style.boxShadow = 'none'}
            >
              <div style={{ height: 240, overflow: 'hidden' }}>
                <img src={main.cover_image || main.image} alt={main.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'inline-block', background: `${accent}15`, color: accent, borderRadius: 8, padding: '3px 10px', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.75rem' }}>{main.category}</div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: darkText, marginBottom: '0.5rem', lineHeight: 1.3 }}>{main.title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1rem' }}>{main.excerpt}</p>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{main.published_date || main.date}</span>
              </div>
            </div>
            {/* Side posts */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {rest.map((post, i) => (
                <div key={i} onClick={() => handlePostClick(post)} style={{ display: 'flex', gap: '1rem', borderRadius: 14, overflow: 'hidden', border: '1px solid #e2e8f0', cursor: 'pointer', transition: 'box-shadow 0.2s' }}
                  onMouseOver={e => e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.08)'}
                  onMouseOut={e => e.currentTarget.style.boxShadow = 'none'}
                >
                  <div style={{ width: 100, flexShrink: 0 }}>
                    <img src={post.cover_image || post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '1rem', flex: 1 }}>
                    <div style={{ display: 'inline-block', background: `${accent}15`, color: accent, borderRadius: 6, padding: '2px 8px', fontSize: '0.7rem', fontWeight: 700, marginBottom: '0.5rem' }}>{post.category}</div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: darkText, marginBottom: '0.25rem', lineHeight: 1.3 }}>{post.title}</h4>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{post.published_date || post.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Default: grid
  return (
    <section style={{ background: lightBg, padding: '96px 40px', fontFamily: `'${font}', sans-serif` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {(block.title || block.subtitle) && (
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            {block.title && <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, marginBottom: '0.75rem', letterSpacing: '-0.025em' }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {displayPosts.map((post, i) => (
            <article key={i} onClick={() => handlePostClick(post)}
              style={{ background: '#fff', borderRadius: 20, overflow: 'hidden', border: '1px solid #e2e8f0', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }}
              onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)'; }}
              onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ height: 200, overflow: 'hidden' }}>
                <img src={post.cover_image || post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'inline-block', background: `${accent}15`, color: accent, borderRadius: 8, padding: '3px 10px', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.75rem' }}>{post.category}</div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: darkText, marginBottom: '0.5rem', lineHeight: 1.4 }}>{post.title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.7, marginBottom: '1rem' }}>{post.excerpt}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{post.published_date || post.date}</span>
                  <span style={{ fontSize: '0.82rem', color: accent, fontWeight: 700 }}>קרא עוד ←</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const PLACEHOLDER_POSTS = [
  { id: null, title: 'כותרת פוסט לדוגמה', excerpt: 'תיאור קצר של הפוסט מופיע כאן עם מידע מעניין לקוראים.', date: '19 אפריל 2026', category: 'טיפים', image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600' },
  { id: null, title: 'עוד פוסט מעניין מהבלוג', excerpt: 'תיאור נוסף שמסביר על מה הפוסט ומה הקורא ילמד.', date: '15 אפריל 2026', category: 'עדכונים', image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600' },
  { id: null, title: 'מדריך מקיף לעסקים', excerpt: 'כל מה שצריך לדעת כדי להצליח בעסק שלך בשנת 2026.', date: '10 אפריל 2026', category: 'מדריכים', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600' },
  { id: null, title: 'פוסט רביעי לדוגמה', excerpt: 'תוכן נוסף שממלא את הגריד ומציג את יכולות הבלוג.', date: '5 אפריל 2026', category: 'כללי', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600' },
];
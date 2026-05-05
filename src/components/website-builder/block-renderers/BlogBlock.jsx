import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { getHoverGlowProps } from './hoverGlow.jsx';
import { injectBlockAnimations } from './blockAnimations.jsx';

export default function BlogBlock({ block, design, pageId }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';
  const glow = getHoverGlowProps(block);

  useEffect(() => { injectBlockAnimations(); }, []);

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

  // ─── PREMIUM_GRADIENT — dark cards with gradient overlay & big typography ───
  if (block.variant === 'premium_gradient') {
    return (
      <section style={{ background: '#0a0118', padding: '110px 40px', fontFamily: `'${font}', sans-serif`, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '15%', right: '-5%', width: 450, height: 450, borderRadius: '50%', background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`, filter: 'blur(80px)' }} />
        <div style={{ position: 'absolute', bottom: '15%', left: '-5%', width: 450, height: 450, borderRadius: '50%', background: 'radial-gradient(circle, #ec489933 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-block', background: `${accent}22`, border: `1px solid ${accent}55`, borderRadius: 100, padding: '5px 16px', fontSize: '0.72rem', fontWeight: 800, color: accent, marginBottom: '1.25rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Latest Articles</div>
            {block.title && <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '0.75rem', letterSpacing: '-0.04em', lineHeight: 1.05 }}>
              <span style={{ background: `linear-gradient(135deg, #fff 0%, ${accent} 70%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{block.title}</span>
            </h2>}
            {block.subtitle && <p style={{ color: '#94a3b8', fontSize: '1.15rem' }}>{block.subtitle}</p>}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.75rem' }}>
            {displayPosts.map((post, i) => (
              <article key={i} onClick={() => handlePostClick(post)} className={glow.className}
                style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)', borderRadius: 24, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer', ...glow.style }}
              >
                <div style={{ height: 240, position: 'relative', overflow: 'hidden' }}>
                  <img src={post.cover_image || post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,1,24,0.95) 0%, transparent 60%)' }} />
                  <div style={{ position: 'absolute', top: 16, right: 16, background: `linear-gradient(135deg, ${accent}, #ec4899)`, color: '#fff', borderRadius: 8, padding: '5px 12px', fontSize: '0.72rem', fontWeight: 800, boxShadow: `0 4px 16px ${accent}77`, letterSpacing: '0.04em' }}>{post.category}</div>
                </div>
                <div style={{ padding: '1.75rem' }}>
                  <h3 style={{ fontWeight: 800, color: '#fff', fontSize: '1.25rem', lineHeight: 1.35, marginBottom: '0.75rem', letterSpacing: '-0.02em' }}>{post.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.92rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>{post.excerpt}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                    <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)' }}>{post.published_date || post.date}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', color: accent, fontWeight: 700 }}>קרא <span style={{ fontSize: '1.1rem' }}>←</span></span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── PREMIUM_LUXURY — large hero image with floating card ───
  if (block.variant === 'premium_luxury') {
    return (
      <section style={{ background: '#fff', padding: '110px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: accent, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>— מהבלוג —</div>
            {block.title && <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 300, color: darkText, marginBottom: '0.75rem', letterSpacing: '-0.04em' }}>{block.title}</h2>}
            <div style={{ width: 60, height: 2, background: accent, margin: '1rem auto' }} />
            {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.1rem', fontWeight: 300 }}>{block.subtitle}</p>}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2.5rem' }}>
            {displayPosts.map((post, i) => (
              <article key={i} onClick={() => handlePostClick(post)} className={glow.className}
                style={{ cursor: 'pointer', ...glow.style }}
              >
                <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 8, marginBottom: '1.5rem', aspectRatio: '4/3' }}>
                  <img src={post.cover_image || post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.85rem' }}>
                  <span style={{ fontSize: '0.7rem', color: accent, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase' }}>{post.category}</span>
                  <span style={{ width: 30, height: 1, background: '#cbd5e1' }} />
                  <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{post.published_date || post.date}</span>
                </div>
                <h3 style={{ fontSize: '1.6rem', fontWeight: 700, color: darkText, lineHeight: 1.25, marginBottom: '0.75rem', letterSpacing: '-0.02em' }}>{post.title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.98rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>{post.excerpt}</p>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: darkText, fontSize: '0.88rem', fontWeight: 700, borderBottom: `2px solid ${darkText}`, paddingBottom: 4 }}>קרא את המאמר <span style={{ fontSize: '1.1rem' }}>←</span></span>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── MAGAZINE: large hero post + side stack ───
  if (block.variant === 'magazine') {
    const [main, ...rest] = displayPosts;
    if (!main) return null;
    return (
      <section style={{ background: '#fff', padding: '96px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '3rem', borderBottom: `2px solid ${darkText}`, paddingBottom: '1.5rem' }}>
            <div>
              {block.title && <h2 style={{ fontSize: '2.75rem', fontWeight: 900, color: darkText, letterSpacing: '-0.04em', lineHeight: 1 }}>{block.title}</h2>}
              {block.subtitle && <p style={{ color: '#64748b', fontSize: '1rem', marginTop: '0.5rem' }}>{block.subtitle}</p>}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>גיליון {new Date().getMonth() + 1}/{new Date().getFullYear()}</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '2.5rem' }}>
            {/* Hero post */}
            <article onClick={() => handlePostClick(main)} style={{ cursor: 'pointer', position: 'relative', borderRadius: 20, overflow: 'hidden', minHeight: 480 }}>
              <img src={main.cover_image || main.image} alt={main.title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '2.5rem' }}>
                <div style={{ display: 'inline-block', background: accent, color: '#fff', borderRadius: 8, padding: '4px 12px', fontSize: '0.7rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '0.05em' }}>{main.category}</div>
                <h3 style={{ fontSize: '2rem', fontWeight: 900, color: '#fff', marginBottom: '0.75rem', lineHeight: 1.2, letterSpacing: '-0.025em' }}>{main.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '1rem' }}>{main.excerpt}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>
                  <span>{main.author_name || 'מערכת הבלוג'}</span>
                  <span>•</span>
                  <span>{main.published_date || main.date}</span>
                </div>
              </div>
            </article>
            {/* Side posts */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {rest.slice(0, 4).map((post, i) => (
                <article key={i} onClick={() => handlePostClick(post)} style={{ cursor: 'pointer', display: 'flex', gap: '1rem', paddingBottom: '1.25rem', borderBottom: i < rest.slice(0, 4).length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                  <span style={{ fontSize: '2rem', fontWeight: 900, color: '#e2e8f0', lineHeight: 1, flexShrink: 0, width: 40 }}>0{i + 1}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.7rem', color: accent, fontWeight: 800, marginBottom: '0.4rem', letterSpacing: '0.05em' }}>{post.category}</div>
                    <h4 style={{ fontWeight: 700, color: darkText, fontSize: '1rem', lineHeight: 1.4, marginBottom: '0.4rem' }}>{post.title}</h4>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{post.published_date || post.date}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
        <style>{`@media (max-width: 768px) { [data-blog-mag] { grid-template-columns: 1fr !important; } }`}</style>
      </section>
    );
  }

  // ─── LIST: horizontal cards ───
  if (block.variant === 'list') {
    return (
      <section style={{ background: lightBg, padding: '96px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 880, margin: '0 auto' }}>
          <div style={{ marginBottom: '3rem' }}>
            {block.title && <h2 style={{ fontSize: '2.25rem', fontWeight: 900, color: darkText, marginBottom: '0.5rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {displayPosts.map((post, i) => (
              <article key={i} onClick={() => handlePostClick(post)}
                style={{ display: 'grid', gridTemplateColumns: '160px 1fr auto', gap: '1.5rem', alignItems: 'center', background: '#fff', borderRadius: 16, padding: '1rem', cursor: 'pointer', border: '1px solid rgba(0,0,0,0.04)', transition: 'all 0.25s ease' }}
                onMouseOver={e => { e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.08)'; e.currentTarget.style.transform = 'translateX(-4px)'; }}
                onMouseOut={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateX(0)'; }}
              >
                <div style={{ width: 160, height: 110, borderRadius: 12, overflow: 'hidden', flexShrink: 0 }}>
                  <img src={post.cover_image || post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div>
                  <div style={{ display: 'inline-block', background: `${accent}15`, color: accent, borderRadius: 6, padding: '2px 8px', fontSize: '0.7rem', fontWeight: 700, marginBottom: '0.5rem' }}>{post.category}</div>
                  <h3 style={{ fontWeight: 800, color: darkText, fontSize: '1.15rem', lineHeight: 1.35, marginBottom: '0.4rem' }}>{post.title}</h3>
                  <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '0.5rem' }}>{post.excerpt}</p>
                  <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{post.published_date || post.date}</span>
                </div>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: `${accent}15`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 900 }}>←</div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── MINIMAL: text-focused with thin separator lines ───
  if (block.variant === 'minimal') {
    return (
      <section style={{ background: '#fff', padding: '120px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: darkText, marginBottom: '4rem', letterSpacing: '-0.04em', textAlign: 'center' }}>{block.title}</h2>}
          <div>
            {displayPosts.map((post, i) => (
              <article key={i} onClick={() => handlePostClick(post)}
                style={{ padding: '2rem 0', borderTop: '1px solid #f1f5f9', cursor: 'pointer', transition: 'all 0.3s ease', display: 'block' }}
                onMouseOver={e => e.currentTarget.style.paddingRight = '1rem'}
                onMouseOut={e => e.currentTarget.style.paddingRight = '0'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.75rem', color: accent, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{post.category}</span>
                  <span style={{ width: 20, height: 1, background: '#e2e8f0' }} />
                  <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{post.published_date || post.date}</span>
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: darkText, lineHeight: 1.3, marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>{post.title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.7 }}>{post.excerpt}</p>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: accent, fontSize: '0.85rem', fontWeight: 700, marginTop: '0.75rem', borderBottom: `1px solid ${accent}`, paddingBottom: 2 }}>קרא את המאמר ←</span>
              </article>
            ))}
            <div style={{ borderBottom: '1px solid #f1f5f9' }} />
          </div>
        </div>
      </section>
    );
  }

  // ─── DARK CARDS ───
  if (block.variant === 'dark_cards') {
    return (
      <section style={{ background: '#09090b', padding: '96px 40px', fontFamily: `'${font}', sans-serif`, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 50% 0%, ${accent}22 0%, transparent 55%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            {block.title && <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', marginBottom: '0.75rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>{block.subtitle}</p>}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {displayPosts.map((post, i) => (
              <article key={i} onClick={() => handlePostClick(post)}
                style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)', borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer', transition: 'all 0.3s ease' }}
                onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.borderColor = `${accent}66`; e.currentTarget.style.boxShadow = `0 20px 40px ${accent}22`; }}
                onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
                  <img src={post.cover_image || post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', top: 12, right: 12, background: accent, color: '#fff', borderRadius: 8, padding: '4px 10px', fontSize: '0.7rem', fontWeight: 800, boxShadow: `0 4px 12px ${accent}66` }}>{post.category}</div>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontWeight: 700, color: '#fff', fontSize: '1.15rem', lineHeight: 1.4, marginBottom: '0.5rem' }}>{post.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.88rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>{post.excerpt}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)' }}>{post.published_date || post.date}</span>
                    <span style={{ fontSize: '0.82rem', color: accent, fontWeight: 700 }}>קרא ←</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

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
            <article key={i} onClick={() => handlePostClick(post)} className={glow.className}
              style={{ background: '#fff', borderRadius: 20, overflow: 'hidden', border: '1px solid #e2e8f0', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s', ...glow.style }}
              onMouseOver={e => { if (!block.enable_hover_glow) { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)'; } }}
              onMouseOut={e => { if (!block.enable_hover_glow) { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; } }}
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
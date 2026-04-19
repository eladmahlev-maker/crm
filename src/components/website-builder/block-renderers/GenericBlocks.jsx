// About, FAQ, Team, CTA, Gallery, Steps, LogoBar, Video blocks
import { useState } from 'react';

export function AboutBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';

  if (block.variant === 'values') {
    return (
      <section style={{ background: '#fff', padding: '96px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          {block.title && <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, marginBottom: '0.75rem', letterSpacing: '-0.025em' }}>{block.title}</h2>}
          {block.subtitle && <p style={{ color: '#64748b', marginBottom: '3rem', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {(block.values || []).map((v, i) => (
              <div key={i} style={{ background: lightBg, borderRadius: 20, padding: '2rem', border: '1px solid rgba(0,0,0,0.05)' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{v.icon}</div>
                <h3 style={{ fontWeight: 700, color: darkText, marginBottom: '0.5rem' }}>{v.title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section style={{ background: '#fff', padding: '96px 40px', fontFamily: `'${font}', sans-serif` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', gap: '4rem', alignItems: 'center', flexWrap: 'wrap' }}>
        {block.image && (
          <div style={{ flex: 1, minWidth: 260 }}>
            <img src={block.image} alt="" style={{ width: '100%', borderRadius: 20, boxShadow: '0 20px 60px rgba(0,0,0,0.1)' }} />
          </div>
        )}
        <div style={{ flex: 1, minWidth: 260 }}>
          {block.title && <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, marginBottom: '1rem', letterSpacing: '-0.025em' }}>{block.title}</h2>}
          {block.content && <p style={{ color: '#64748b', lineHeight: 1.8, fontSize: '1.02rem', marginBottom: '2rem' }}>{block.content}</p>}
          {block.stats && (
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              {block.stats.map((s, i) => (
                <div key={i}>
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: accent, letterSpacing: '-0.03em' }}>{s.value}</div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600 }}>{s.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function FAQBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';

  if (block.variant === 'two_col') {
    return (
      <section style={{ background: '#fff', padding: '96px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, textAlign: 'center', marginBottom: '3rem', letterSpacing: '-0.025em' }}>{block.title}</h2>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} style={{ background: lightBg, borderRadius: 16, padding: '1.75rem', border: '1px solid rgba(0,0,0,0.05)' }}>
                <h3 style={{ fontWeight: 700, color: darkText, marginBottom: '0.75rem', fontSize: '1rem' }}>{item.q}</h3>
                <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.7 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section style={{ background: lightBg, padding: '96px 40px', fontFamily: `'${font}', sans-serif` }}>
      <div style={{ maxWidth: 780, margin: '0 auto' }}>
        {block.title && (
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, letterSpacing: '-0.025em', marginBottom: '0.75rem' }}>{block.title}</h2>
            {block.subtitle && <p style={{ color: '#64748b' }}>{block.subtitle}</p>}
          </div>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {(block.items || []).map((item, i) => (
            <details key={i} style={{ background: '#fff', borderRadius: 14, padding: '1.25rem 1.5rem', border: '1px solid rgba(0,0,0,0.06)', cursor: 'pointer' }}>
              <summary style={{ fontWeight: 700, color: darkText, fontSize: '0.98rem', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {item.q}
                <span style={{ color: accent, fontWeight: 900, fontSize: '1.25rem' }}>+</span>
              </summary>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.75, marginTop: '0.75rem' }}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TeamBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';

  return (
    <section style={{ background: lightBg, padding: '96px 40px', fontFamily: `'${font}', sans-serif` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {block.title && (
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, letterSpacing: '-0.025em', marginBottom: '0.75rem' }}>{block.title}</h2>
            {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {(block.members || []).map((m, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 20, padding: '2rem', textAlign: 'center', boxShadow: '0 4px 24px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.05)' }}>
              {m.image ? (
                <img src={m.image} alt={m.name} style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', margin: '0 auto 1rem', display: 'block', border: `3px solid ${accent}25` }} />
              ) : (
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}25, ${accent}10)`, border: `2px solid ${accent}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 800, color: accent, margin: '0 auto 1rem' }}>
                  {m.name?.[0]}
                </div>
              )}
              <h3 style={{ fontWeight: 700, color: darkText, marginBottom: '0.25rem' }}>{m.name}</h3>
              <p style={{ color: accent, fontSize: '0.82rem', fontWeight: 600 }}>{m.role}</p>
              {m.bio && <p style={{ color: '#94a3b8', fontSize: '0.82rem', marginTop: '0.5rem', lineHeight: 1.6 }}>{m.bio}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTABlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';

  const bgMap = {
    accent: `linear-gradient(135deg, ${accent} 0%, ${accent}cc 100%)`,
    dark: '#09090b',
    light: '#f8fafc',
  };
  const bg = bgMap[block.bg] || bgMap.accent;
  const isDark = block.bg === 'accent' || block.bg === 'dark';
  const titleColor = block.bg === 'light' ? darkText : '#fff';
  const subtitleColor = block.bg === 'light' ? '#64748b' : 'rgba(255,255,255,0.75)';

  if (block.variant === 'banner') {
    return (
      <section style={{ background: bg, padding: '48px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: titleColor, marginBottom: '0.3rem' }}>{block.title}</h2>
            {block.subtitle && <p style={{ color: subtitleColor, fontSize: '0.95rem' }}>{block.subtitle}</p>}
          </div>
          {block.cta_primary && (
            <a href="#lead-form" style={{ display: 'inline-block', background: '#fff', color: accent, borderRadius: 12, padding: '0.85rem 2rem', fontWeight: 700, textDecoration: 'none', whiteSpace: 'nowrap', fontSize: '0.95rem', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
              {block.cta_primary}
            </a>
          )}
        </div>
      </section>
    );
  }

  return (
    <section style={{ background: bg, padding: '96px 40px', textAlign: 'center', fontFamily: `'${font}', sans-serif`, position: 'relative', overflow: 'hidden' }}>
      {isDark && <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.08) 0%, transparent 60%)', pointerEvents: 'none' }} />}
      <div style={{ maxWidth: 680, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: titleColor, marginBottom: '1rem', letterSpacing: '-0.03em', lineHeight: 1.15 }}>{block.title}</h2>
        {block.subtitle && <p style={{ color: subtitleColor, fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>{block.subtitle}</p>}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {block.cta_primary && (
            <a href="#lead-form" style={{ display: 'inline-block', background: isDark ? '#fff' : `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: isDark ? accent : '#fff', borderRadius: 14, padding: '1rem 2.5rem', fontWeight: 700, fontSize: '1rem', textDecoration: 'none', boxShadow: isDark ? '0 8px 30px rgba(0,0,0,0.2)' : `0 8px 30px ${accent}44` }}>
              {block.cta_primary}
            </a>
          )}
          {block.cta_secondary && (
            <a href="#" style={{ display: 'inline-block', background: 'transparent', color: titleColor, border: `2px solid ${isDark ? 'rgba(255,255,255,0.3)' : accent}`, borderRadius: 14, padding: '1rem 2.5rem', fontWeight: 600, fontSize: '1rem', textDecoration: 'none' }}>
              {block.cta_secondary}
            </a>
          )}
        </div>
        {block.phone && <p style={{ marginTop: '1.5rem', color: subtitleColor, fontSize: '0.9rem' }}>📞 {block.phone}</p>}
      </div>
    </section>
  );
}

export function GalleryBlock({ block, design }) {
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const images = block.images || [];

  const galleryCss = `
    .gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; }
    @media (max-width: 767px) {
      .gallery-grid { grid-template-columns: 1fr 1fr !important; gap: 0.5rem; }
    }
    .gallery-item { border-radius: 14px; overflow: hidden; aspect-ratio: 4/3; background: #e2e8f0; cursor: pointer; position: relative; }
    .gallery-item img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.35s ease; }
    .gallery-item:hover img { transform: scale(1.06); }
    .gallery-item-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0); transition: background 0.3s; display: flex; align-items: center; justify-content: center; }
    .gallery-item:hover .gallery-item-overlay { background: rgba(0,0,0,0.25); }
    .gallery-zoom-icon { opacity: 0; transition: opacity 0.3s; color: #fff; font-size: 1.5rem; }
    .gallery-item:hover .gallery-zoom-icon { opacity: 1; }
    .gallery-lightbox { position: fixed; inset: 0; z-index: 9999; background: rgba(0,0,0,0.92); display: flex; align-items: center; justify-content: center; padding: 1rem; }
    .gallery-lightbox img { max-width: 100%; max-height: 90vh; border-radius: 12px; object-fit: contain; }
    .gallery-lb-close { position: absolute; top: 1rem; right: 1rem; width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,0.15); border: none; cursor: pointer; color: #fff; font-size: 1.25rem; display: flex; align-items: center; justify-content: center; }
    .gallery-lb-prev, .gallery-lb-next { position: absolute; top: 50%; transform: translateY(-50%); width: 44px; height: 44px; border-radius: 50%; background: rgba(255,255,255,0.15); border: none; cursor: pointer; color: #fff; font-size: 1.25rem; display: flex; align-items: center; justify-content: center; }
    .gallery-lb-prev { right: 1rem; }
    .gallery-lb-next { left: 1rem; }
  `;

  return (
    <section style={{ background: lightBg, padding: '4rem 20px', fontFamily: `'${font}', sans-serif` }}>
      <style>{galleryCss}</style>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {block.title && <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, textAlign: 'center', marginBottom: '2rem', letterSpacing: '-0.025em' }}>{block.title}</h2>}
        <div className="gallery-grid">
          {images.map((img, i) => (
            <div key={i} className="gallery-item" onClick={() => img.src && setLightboxIdx(i)}>
              {img.src ? (
                <>
                  <img src={img.src} alt={img.alt || ''} loading="lazy" />
                  <div className="gallery-item-overlay">
                    <span className="gallery-zoom-icon">🔍</span>
                  </div>
                </>
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: '2rem' }}>🖼️</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div className="gallery-lightbox" onClick={() => setLightboxIdx(null)}>
          <button className="gallery-lb-close" onClick={() => setLightboxIdx(null)}>✕</button>
          {lightboxIdx > 0 && (
            <button className="gallery-lb-prev" onClick={e => { e.stopPropagation(); setLightboxIdx(i => i - 1); }}>‹</button>
          )}
          {lightboxIdx < images.length - 1 && (
            <button className="gallery-lb-next" onClick={e => { e.stopPropagation(); setLightboxIdx(i => i + 1); }}>›</button>
          )}
          <img src={images[lightboxIdx]?.src} alt={images[lightboxIdx]?.alt || ''} onClick={e => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}

export function StepsBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';

  return (
    <section style={{ background: lightBg, padding: '96px 40px', fontFamily: `'${font}', sans-serif` }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        {block.title && (
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, letterSpacing: '-0.025em', marginBottom: '0.75rem' }}>{block.title}</h2>
            {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', position: 'relative' }}>
          {(block.items || []).map((item, i) => (
            <div key={i} style={{ textAlign: 'center', position: 'relative' }}>
              <div style={{ width: 72, height: 72, borderRadius: '50%', background: `linear-gradient(135deg, ${accent} 0%, ${accent}cc 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: `0 8px 30px ${accent}44` }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#fff' }}>{item.number}</span>
              </div>
              <h3 style={{ fontWeight: 700, color: darkText, marginBottom: '0.5rem', fontSize: '1.1rem' }}>{item.title}</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.7 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LogoBarBlock({ block, design }) {
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';

  return (
    <section style={{ background: '#fff', padding: '56px 40px', fontFamily: `'${font}', sans-serif`, borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {block.title && <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '2rem' }}>{block.title}</p>}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '2.5rem' }}>
          {(block.logos || []).map((logo, i) => (
            logo.image ? (
              <img key={i} src={logo.image} alt={logo.name} style={{ height: 40, maxWidth: 120, objectFit: 'contain', opacity: 0.5, filter: 'grayscale(1)' }} />
            ) : (
              <div key={i} style={{ fontSize: '1rem', fontWeight: 800, color: '#cbd5e1', letterSpacing: '-0.02em' }}>{logo.name}</div>
            )
          ))}
        </div>
      </div>
    </section>
  );
}

export function VideoBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';

  return (
    <section style={{ background: lightBg, padding: '80px 40px', fontFamily: `'${font}', sans-serif` }}>
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        {block.title && <h2 style={{ fontSize: '2rem', fontWeight: 800, color: darkText, marginBottom: '0.75rem', letterSpacing: '-0.025em' }}>{block.title}</h2>}
        {block.subtitle && <p style={{ color: '#64748b', marginBottom: '2rem', fontSize: '1.02rem' }}>{block.subtitle}</p>}
        {block.video_url ? (
          <div style={{ borderRadius: 20, overflow: 'hidden', aspectRatio: '16/9', boxShadow: '0 30px 80px rgba(0,0,0,0.15)' }}>
            <iframe src={block.video_url} width="100%" height="100%" frameBorder="0" allowFullScreen style={{ display: 'block' }} />
          </div>
        ) : (
          <div style={{ borderRadius: 20, background: '#e2e8f0', aspectRatio: '16/9', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
            <div style={{ width: 60, height: 60, borderRadius: '50%', background: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>▶</div>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>הוסף קישור לוידאו</p>
          </div>
        )}
      </div>
    </section>
  );
}
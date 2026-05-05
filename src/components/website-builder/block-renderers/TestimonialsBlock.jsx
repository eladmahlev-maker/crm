import { useState } from 'react';

export default function TestimonialsBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const lightBg = design?.lightBg || '#f8fafc';
  const darkText = design?.darkText || '#0f172a';
  const baseFont = `'${font}', sans-serif`;

  const Stars = ({ n = 5, size = '1rem' }) => (
    <div style={{ display: 'flex', gap: 2 }}>
      {Array.from({ length: n }).map((_, i) => <span key={i} style={{ color: '#fbbf24', fontSize: size }}>★</span>)}
    </div>
  );

  // ─── 1. CARDS — light cards grid (default) ───
  if (block.variant === 'cards' || !block.variant) {
    return (
      <section style={{ background: lightBg, padding: '96px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {block.title && (
            <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em' }}>{block.title}</h2>
              {block.subtitle && <p style={{ color: '#64748b', marginTop: '0.75rem', fontSize: '1.05rem' }}>{block.subtitle}</p>}
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: 20, padding: '2rem', boxShadow: '0 4px 24px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.05)', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${accent}, ${accent}55)` }} />
                <Stars n={item.stars || 5} />
                <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.75, margin: '1rem 0 1.5rem', fontStyle: 'italic' }}>"{item.content}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 42, height: 42, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}30, ${accent}10)`, border: `1px solid ${accent}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: accent }}>
                    {item.avatar ? <img src={item.avatar} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> : item.name?.[0]}
                  </div>
                  <div>
                    <p style={{ fontWeight: 700, color: darkText, fontSize: '0.9rem' }}>{item.name}</p>
                    {item.role && <p style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{item.role}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── 2. SINGLE — large quote spotlight ───
  if (block.variant === 'single') {
    return (
      <section style={{ background: darkText, padding: '110px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 30% 50%, ${accent}22 0%, transparent 55%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}><Stars n={block.stars || 5} size="1.4rem" /></div>
          <div style={{ fontSize: '6rem', lineHeight: 0.5, color: accent, opacity: 0.3, marginBottom: '1.5rem', fontFamily: 'Georgia, serif' }}>"</div>
          <blockquote style={{ fontSize: '1.5rem', color: '#e2e8f0', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '2.5rem', fontWeight: 400 }}>{block.content}</blockquote>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}, ${accent}88)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', fontWeight: 800, color: '#fff' }}>{block.name?.[0] || '?'}</div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontWeight: 700, color: '#fff' }}>{block.name}</p>
              {block.role && <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{block.role}</p>}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ─── 3. WALL — masonry columns ───
  if (block.variant === 'wall') {
    return (
      <section style={{ background: lightBg, padding: '96px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, textAlign: 'center', marginBottom: '3rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
          <div style={{ columns: '3 240px', gap: '1.25rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} style={{ breakInside: 'avoid', background: '#fff', borderRadius: 16, padding: '1.5rem', marginBottom: '1.25rem', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.05)' }}>
                <Stars n={item.stars || 5} size="0.85rem" />
                <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.6, margin: '0.75rem 0' }}>"{item.content}"</p>
                <p style={{ fontWeight: 700, color: darkText, fontSize: '0.85rem' }}>{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── 4. GLASS — glassmorphism on accent gradient ───
  if (block.variant === 'glass') {
    return (
      <section style={{ background: `linear-gradient(135deg, ${accent} 0%, #ec4899 100%)`, padding: '110px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-15%', left: '-5%', width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', filter: 'blur(80px)' }} />
        <div style={{ position: 'absolute', bottom: '-15%', right: '-5%', width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', filter: 'blur(80px)' }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', textShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: 'rgba(255,255,255,0.9)', marginTop: '0.75rem', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(20px) saturate(180%)', WebkitBackdropFilter: 'blur(20px) saturate(180%)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 20, padding: '2rem' }}>
                <Stars n={item.stars || 5} />
                <p style={{ color: '#fff', fontSize: '0.95rem', lineHeight: 1.7, margin: '1rem 0 1.5rem' }}>"{item.content}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#fff' }}>{item.name?.[0]}</div>
                  <div>
                    <p style={{ fontWeight: 700, color: '#fff', fontSize: '0.9rem' }}>{item.name}</p>
                    {item.role && <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)' }}>{item.role}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── 5. CAROUSEL — with arrows ───
  if (block.variant === 'carousel') {
    return <Carousel block={block} accent={accent} font={font} darkText={darkText} lightBg={lightBg} />;
  }

  // ─── 6. MINIMAL — clean list with subtle border ───
  if (block.variant === 'minimal') {
    return (
      <section style={{ background: '#fff', padding: '110px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2.2rem', fontWeight: 300, color: darkText, textAlign: 'center', marginBottom: '4rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} style={{ paddingBottom: '2.5rem', borderBottom: i < (block.items?.length - 1) ? '1px solid #f1f5f9' : 'none' }}>
                <p style={{ fontSize: '1.3rem', color: darkText, lineHeight: 1.6, fontWeight: 300, marginBottom: '1.25rem', fontStyle: 'italic' }}>{item.content}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 4, height: 32, background: accent }} />
                  <div>
                    <p style={{ fontWeight: 700, color: darkText, fontSize: '0.95rem' }}>{item.name}</p>
                    {item.role && <p style={{ fontSize: '0.82rem', color: '#94a3b8' }}>{item.role}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── 7. VIDEO — large image+quote alternating ───
  if (block.variant === 'video') {
    return (
      <section style={{ background: lightBg, padding: '96px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em' }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: '#64748b', marginTop: '0.75rem', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '2.5rem', flexDirection: i % 2 === 0 ? 'row' : 'row-reverse', flexWrap: 'wrap', alignItems: 'center' }}>
                <div style={{ flex: '1 1 300px' }}>
                  {item.image && <img src={item.image} alt="" style={{ width: '100%', borderRadius: 20, boxShadow: '0 20px 60px rgba(0,0,0,0.12)', aspectRatio: '4/3', objectFit: 'cover' }} />}
                </div>
                <div style={{ flex: '1 1 300px' }}>
                  <Stars n={item.stars || 5} size="1.1rem" />
                  <p style={{ fontSize: '1.15rem', color: darkText, lineHeight: 1.7, margin: '1rem 0 1.5rem', fontStyle: 'italic' }}>"{item.content}"</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    {item.avatar && <img src={item.avatar} alt="" style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover' }} />}
                    <div>
                      <p style={{ fontWeight: 800, color: darkText, fontSize: '1rem' }}>{item.name}</p>
                      {item.role && <p style={{ fontSize: '0.85rem', color: accent, fontWeight: 600 }}>{item.role}</p>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── 8. STATS — stats banner + testimonial cards ───
  if (block.variant === 'stats') {
    return (
      <section style={{ background: '#fff', padding: '96px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, textAlign: 'center', marginBottom: '3rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
          {/* Stats banner */}
          <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '2rem', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, borderRadius: 24, padding: '2.5rem', marginBottom: '3rem', boxShadow: `0 20px 50px ${accent}33` }}>
            {(block.stats || []).map((s, i) => (
              <div key={i} style={{ textAlign: 'center', color: '#fff', flex: '1 1 150px' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: '0.85rem', opacity: 0.9, marginTop: '0.4rem', fontWeight: 600 }}>{s.label}</div>
              </div>
            ))}
          </div>
          {/* Testimonials */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} style={{ background: lightBg, borderRadius: 16, padding: '1.75rem', border: '1px solid rgba(0,0,0,0.04)' }}>
                <Stars n={item.stars || 5} />
                <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.7, margin: '0.75rem 0 1rem' }}>"{item.content}"</p>
                <p style={{ fontWeight: 700, color: darkText, fontSize: '0.9rem' }}>{item.name}</p>
                {item.role && <p style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{item.role}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── 9. QUOTES — large quotation marks, classy ───
  if (block.variant === 'quotes') {
    return (
      <section style={{ background: '#fff', padding: '110px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, textAlign: 'center', marginBottom: '4rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} style={{ position: 'relative', padding: '2rem 1.5rem 1.5rem' }}>
                <div style={{ position: 'absolute', top: -8, right: 0, fontSize: '5rem', color: accent, opacity: 0.2, fontFamily: 'Georgia, serif', lineHeight: 0.8 }}>"</div>
                <p style={{ color: darkText, fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '1.5rem', fontWeight: 500, position: 'relative' }}>{item.content}</p>
                <div style={{ borderTop: `2px solid ${accent}`, paddingTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontWeight: 800, color: darkText, fontSize: '0.95rem' }}>{item.name}</p>
                    {item.role && <p style={{ fontSize: '0.82rem', color: '#94a3b8' }}>{item.role}</p>}
                  </div>
                  <Stars n={item.stars || 5} size="0.85rem" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── 10. DARK_GRID — dark cards 4-column ───
  if (block.variant === 'dark_grid') {
    return (
      <section style={{ background: '#09090b', padding: '110px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '60px 60px', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.03em' }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: '#94a3b8', marginTop: '0.75rem' }}>{block.subtitle}</p>}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '1.75rem' }}>
                <Stars n={item.stars || 5} size="0.9rem" />
                <p style={{ color: '#cbd5e1', fontSize: '0.92rem', lineHeight: 1.7, margin: '1rem 0 1.25rem' }}>"{item.content}"</p>
                <div>
                  <p style={{ fontWeight: 700, color: '#fff', fontSize: '0.9rem' }}>{item.name}</p>
                  {item.role && <p style={{ fontSize: '0.78rem', color: accent }}>{item.role}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return null;
}

function Carousel({ block, accent, font, darkText, lightBg }) {
  const [idx, setIdx] = useState(0);
  const items = block.items || [];
  if (items.length === 0) return null;
  const item = items[idx];
  return (
    <section style={{ background: lightBg, padding: '110px 40px', fontFamily: `'${font}', sans-serif` }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, textAlign: 'center', marginBottom: '3rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
        <div style={{ background: '#fff', borderRadius: 24, padding: '3rem 2.5rem', boxShadow: '0 20px 60px rgba(0,0,0,0.08)', textAlign: 'center', position: 'relative', minHeight: 280 }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            {Array.from({ length: item.stars || 5 }).map((_, i) => <span key={i} style={{ color: '#fbbf24', fontSize: '1.2rem' }}>★</span>)}
          </div>
          <p style={{ fontSize: '1.2rem', color: darkText, lineHeight: 1.7, fontStyle: 'italic', marginBottom: '2rem' }}>"{item.content}"</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center' }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}, ${accent}88)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800 }}>{item.name?.[0]}</div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontWeight: 800, color: darkText, fontSize: '0.95rem' }}>{item.name}</p>
              {item.role && <p style={{ fontSize: '0.82rem', color: '#94a3b8' }}>{item.role}</p>}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '2rem', alignItems: 'center' }}>
          <button onClick={() => setIdx(i => (i - 1 + items.length) % items.length)} style={{ width: 40, height: 40, borderRadius: '50%', background: '#fff', border: '1px solid #e2e8f0', cursor: 'pointer', fontSize: '1.1rem', color: darkText }}>›</button>
          <div style={{ display: 'flex', gap: 6 }}>
            {items.map((_, i) => <button key={i} onClick={() => setIdx(i)} style={{ width: i === idx ? 28 : 8, height: 8, borderRadius: 4, border: 'none', background: i === idx ? accent : '#cbd5e1', cursor: 'pointer', transition: 'all 0.3s' }} />)}
          </div>
          <button onClick={() => setIdx(i => (i + 1) % items.length)} style={{ width: 40, height: 40, borderRadius: '50%', background: '#fff', border: '1px solid #e2e8f0', cursor: 'pointer', fontSize: '1.1rem', color: darkText }}>‹</button>
        </div>
      </div>
    </section>
  );
}
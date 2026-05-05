// About, FAQ, Team, CTA, Gallery, Steps, LogoBar, Video blocks
import { useState, useEffect } from 'react';
import { injectBlockAnimations } from './blockAnimations.jsx';
import { getButtonAnimClass } from './buttonAnimations';
import { getHoverGlowProps } from './hoverGlow.jsx';

// ═══════════════════════════════════════════
// ABOUT
// ═══════════════════════════════════════════
export function AboutBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';
  const baseFont = `'${font}', sans-serif`;
  const glow = getHoverGlowProps(block);
  useEffect(() => { injectBlockAnimations(); }, []);

  if (block.variant === 'values') {
    return (
      <section style={{ background: '#fff', padding: '96px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, marginBottom: '0.75rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
          {block.subtitle && <p style={{ color: '#64748b', marginBottom: '3rem', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {(block.values || []).map((v, i) => (
              <div key={i} className={glow.className} style={{ background: lightBg, borderRadius: 20, padding: '2rem', border: '1px solid rgba(0,0,0,0.05)', ...glow.style }}>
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

  if (block.variant === 'vision_mission') {
    return (
      <section style={{ background: '#fff', padding: '96px 0 0', fontFamily: baseFont }}>
        {block.title && <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: darkText, textAlign: 'center', marginBottom: '4rem', letterSpacing: '-0.03em', padding: '0 40px' }}>{block.title}</h2>}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 0 }}>
          {[
            { title: block.vision_title, text: block.vision_text, image: block.vision_image, label: 'חזון', color: accent },
            { title: block.mission_title, text: block.mission_text, image: block.mission_image, label: 'שליחות', color: '#ec4899' },
          ].map((item, i) => (
            <div key={i} style={{ position: 'relative', minHeight: 460, padding: '4rem 3rem', background: item.image ? `linear-gradient(135deg, rgba(15,23,42,0.85), rgba(15,23,42,0.6)), url(${item.image}) center/cover` : `linear-gradient(135deg, ${item.color}, ${item.color}cc)`, color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ display: 'inline-block', alignSelf: 'flex-start', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', borderRadius: 100, padding: '6px 16px', fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.1em', marginBottom: '1.5rem', textTransform: 'uppercase' }}>{item.label}</div>
              <h3 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '1.25rem', letterSpacing: '-0.025em' }}>{item.title}</h3>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.8, opacity: 0.95, maxWidth: 500 }}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (block.variant === 'timeline') {
    return (
      <section style={{ background: lightBg, padding: '96px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            {block.title && <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: darkText, marginBottom: '0.75rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.1rem' }}>{block.subtitle}</p>}
          </div>
          <div style={{ position: 'relative', paddingRight: 40 }}>
            <div style={{ position: 'absolute', right: 18, top: 8, bottom: 8, width: 2, background: `linear-gradient(to bottom, ${accent}, ${accent}33)` }} />
            {(block.milestones || []).map((m, i) => (
              <div key={i} style={{ position: 'relative', marginBottom: i < (block.milestones?.length || 0) - 1 ? '2.5rem' : 0 }}>
                <div style={{ position: 'absolute', right: -28, top: 4, width: 40, height: 40, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, boxShadow: `0 4px 16px ${accent}55`, border: '4px solid #fff' }}>✓</div>
                <div style={{ background: '#fff', borderRadius: 16, padding: '1.5rem 1.75rem', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.04)', marginRight: 28 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: accent, marginBottom: '0.4rem' }}>{m.year}</div>
                  <h3 style={{ fontWeight: 700, color: darkText, marginBottom: '0.5rem', fontSize: '1.15rem' }}>{m.title}</h3>
                  <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.7 }}>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (block.variant === 'stats_focus') {
    return (
      <section style={{ background: '#fff', padding: '96px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            {block.title && <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: darkText, marginBottom: '1rem', letterSpacing: '-0.03em', lineHeight: 1.15 }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: accent, fontSize: '1rem', fontWeight: 700, marginBottom: '1.5rem' }}>{block.subtitle}</p>}
            {block.content && <p style={{ color: '#475569', fontSize: '1rem', lineHeight: 1.8, marginBottom: '2.5rem' }}>{block.content}</p>}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
              {(block.stats || []).map((s, i) => (
                <div key={i} style={{ borderRight: `3px solid ${accent}`, paddingRight: '1rem' }}>
                  <div style={{ fontSize: '2.5rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em', lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600, marginTop: '0.4rem' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          {block.image && (
            <div style={{ position: 'relative' }}>
              <img src={block.image} alt="" style={{ width: '100%', borderRadius: 24, boxShadow: '0 30px 80px rgba(0,0,0,0.15)' }} />
              <div style={{ position: 'absolute', inset: -8, borderRadius: 28, border: `2px solid ${accent}`, opacity: 0.3, pointerEvents: 'none', transform: 'translate(12px, 12px)' }} />
            </div>
          )}
        </div>
      </section>
    );
  }

  if (block.variant === 'quote_card') {
    return (
      <section style={{ position: 'relative', padding: '120px 40px', fontFamily: baseFont, background: block.bg_image ? `linear-gradient(135deg, rgba(5,8,24,0.85), rgba(30,27,75,0.85)), url(${block.bg_image}) center/cover fixed` : `linear-gradient(135deg, #050818, #1e1b4b)`, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 50% 50%, ${accent}33 0%, transparent 60%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 880, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          {block.title && <p style={{ color: accent, fontSize: '0.85rem', fontWeight: 800, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>{block.title}</p>}
          <div style={{ fontSize: '5rem', color: accent, lineHeight: 0.5, marginBottom: '1rem', fontFamily: 'serif' }}>"</div>
          <blockquote style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.85rem)', fontWeight: 500, color: '#fff', lineHeight: 1.5, marginBottom: '2.5rem', fontStyle: 'italic' }}>{block.quote}</blockquote>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(12px)', borderRadius: 100, padding: '0.7rem 1.5rem 0.7rem 0.7rem', border: '1px solid rgba(255,255,255,0.1)' }}>
            {block.avatar ? <img src={block.avatar} alt={block.author} style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${accent}` }} /> : <div style={{ width: 48, height: 48, borderRadius: '50%', background: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900 }}>{block.author?.[0]}</div>}
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.95rem' }}>{block.author}</div>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>{block.role}</div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Default: simple
  return (
    <section style={{ background: '#fff', padding: '96px 40px', fontFamily: baseFont }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', gap: '4rem', alignItems: 'center', flexWrap: 'wrap' }}>
        {block.image && <div style={{ flex: 1, minWidth: 260 }}><img src={block.image} alt="" style={{ width: '100%', borderRadius: 20, boxShadow: '0 20px 60px rgba(0,0,0,0.1)' }} /></div>}
        <div style={{ flex: 1, minWidth: 260 }}>
          {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, marginBottom: '1rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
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

// ═══════════════════════════════════════════
// FAQ
// ═══════════════════════════════════════════
export function FAQBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';
  const baseFont = `'${font}', sans-serif`;
  const glow = getHoverGlowProps(block);
  useEffect(() => { injectBlockAnimations(); }, []);

  // ─── TWO COL — cards layout ───
  if (block.variant === 'two_col') {
    return (
      <section style={{ background: '#fff', padding: '96px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, textAlign: 'center', marginBottom: '3rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} className={glow.className} style={{ background: lightBg, borderRadius: 16, padding: '1.75rem', border: '1px solid rgba(0,0,0,0.05)', position: 'relative', paddingRight: '3rem', ...glow.style }}>
                <div style={{ position: 'absolute', top: '1.75rem', right: '1rem', width: 28, height: 28, borderRadius: '50%', background: accent, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 900 }}>?</div>
                <h3 style={{ fontWeight: 700, color: darkText, marginBottom: '0.75rem', fontSize: '1rem' }}>{item.q}</h3>
                <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.7 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── DARK GLASS — dark bg, glassmorphic cards ───
  if (block.variant === 'dark_glass') {
    return (
      <section style={{ background: '#0a0118', padding: '110px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '15%', right: '-5%', width: 400, height: 400, borderRadius: '50%', background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`, filter: 'blur(60px)' }} />
        <div style={{ maxWidth: 820, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            {block.title && <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: '#94a3b8', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {(block.items || []).map((item, i) => (
              <details key={i} className={glow.className} style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)', borderRadius: 16, padding: '1.4rem 1.75rem', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer', ...glow.style }}>
                <summary style={{ fontWeight: 700, color: '#fff', fontSize: '1rem', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                  <span>{item.q}</span>
                  <span style={{ width: 28, height: 28, borderRadius: '50%', background: `${accent}33`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1rem', flexShrink: 0 }}>+</span>
                </summary>
                <p style={{ color: '#cbd5e1', fontSize: '0.92rem', lineHeight: 1.8, marginTop: '0.85rem' }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── SPLIT — title left, FAQ right ───
  if (block.variant === 'split') {
    return (
      <section style={{ background: '#fff', padding: '110px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'flex-start' }}>
          <div style={{ position: 'sticky', top: 100 }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: accent, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem' }}>שאלות נפוצות</div>
            {block.title && <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: '1rem' }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.05rem', lineHeight: 1.7 }}>{block.subtitle}</p>}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {(block.items || []).map((item, i) => (
              <details key={i} className={glow.className} style={{ borderBottom: '1px solid #f1f5f9', padding: '1.25rem 0', cursor: 'pointer', borderRadius: 8, ...glow.style }}>
                <summary style={{ fontWeight: 700, color: darkText, fontSize: '1.05rem', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {item.q}
                  <span style={{ color: accent, fontWeight: 900, fontSize: '1.4rem' }}>+</span>
                </summary>
                <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.75, marginTop: '0.75rem' }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── BOXED — premium boxed cards with subtle shadow ───
  if (block.variant === 'boxed') {
    return (
      <section style={{ background: lightBg, padding: '110px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {(block.items || []).map((item, i) => (
              <details key={i} className={glow.className} style={{ background: '#fff', borderRadius: 18, padding: '1.5rem 1.75rem', border: '1px solid rgba(0,0,0,0.04)', boxShadow: '0 4px 16px rgba(0,0,0,0.04)', cursor: 'pointer', ...glow.style }}>
                <summary style={{ fontWeight: 700, color: darkText, fontSize: '1.02rem', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <span style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.85rem', flexShrink: 0, boxShadow: `0 4px 12px ${accent}55` }}>{i + 1}</span>
                    {item.q}
                  </span>
                  <span style={{ color: accent, fontWeight: 900, fontSize: '1.5rem' }}>+</span>
                </summary>
                <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.8, marginTop: '0.85rem', paddingRight: '3rem' }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Default — accordion
  return (
    <section style={{ background: lightBg, padding: '96px 40px', fontFamily: baseFont }}>
      <div style={{ maxWidth: 780, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>}
          {block.subtitle && <p style={{ color: '#64748b' }}>{block.subtitle}</p>}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {(block.items || []).map((item, i) => (
            <details key={i} className={glow.className} style={{ background: '#fff', borderRadius: 14, padding: '1.25rem 1.5rem', border: '1px solid rgba(0,0,0,0.06)', cursor: 'pointer', ...glow.style }}>
              <summary style={{ fontWeight: 700, color: darkText, fontSize: '0.98rem', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {item.q}
                <span style={{ color: accent, fontWeight: 900, fontSize: '1.5rem', lineHeight: 1 }}>+</span>
              </summary>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.75, marginTop: '0.75rem' }}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════
// TEAM
// ═══════════════════════════════════════════
export function TeamBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';
  const baseFont = `'${font}', sans-serif`;
  const glow = getHoverGlowProps(block);
  useEffect(() => { injectBlockAnimations(); }, []);

  // ─── PORTRAITS — large square photos with overlay text ───
  if (block.variant === 'portraits') {
    return (
      <section style={{ background: '#fff', padding: '96px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          {block.title && (
            <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>
              {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.1rem' }}>{block.subtitle}</p>}
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {(block.members || []).map((m, i) => (
              <div key={i} className={glow.className} style={{ position: 'relative', borderRadius: 24, overflow: 'hidden', aspectRatio: '3/4', boxShadow: '0 20px 50px rgba(0,0,0,0.12)', ...glow.style }}>
                {m.image ? (
                  <img src={m.image} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem', color: '#fff', fontWeight: 900 }}>{m.name?.[0]}</div>
                )}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 50%)' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.75rem', color: '#fff' }}>
                  <h3 style={{ fontWeight: 900, fontSize: '1.3rem', marginBottom: '0.25rem', letterSpacing: '-0.02em' }}>{m.name}</h3>
                  <p style={{ fontSize: '0.9rem', opacity: 0.9, fontWeight: 600 }}>{m.role}</p>
                  {m.bio && <p style={{ fontSize: '0.82rem', opacity: 0.75, marginTop: '0.5rem', lineHeight: 1.5 }}>{m.bio}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── DARK CARDS — premium dark theme with glow ───
  if (block.variant === 'dark_cards') {
    return (
      <section style={{ background: '#09090b', padding: '110px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 50% 0%, ${accent}22 0%, transparent 60%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {block.title && (
            <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>
              {block.subtitle && <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>{block.subtitle}</p>}
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {(block.members || []).map((m, i) => (
              <div key={i} className={glow.className} style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '2rem', textAlign: 'center', ...glow.style }}>
                {m.image ? (
                  <img src={m.image} alt={m.name} style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover', margin: '0 auto 1rem', display: 'block', border: `3px solid ${accent}66`, boxShadow: `0 0 30px ${accent}44` }} />
                ) : (
                  <div style={{ width: 100, height: 100, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}, ${accent}88)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 800, color: '#fff', margin: '0 auto 1rem', boxShadow: `0 0 30px ${accent}66` }}>{m.name?.[0]}</div>
                )}
                <h3 style={{ fontWeight: 800, color: '#fff', marginBottom: '0.3rem', fontSize: '1.1rem' }}>{m.name}</h3>
                <p style={{ color: accent, fontSize: '0.85rem', fontWeight: 700 }}>{m.role}</p>
                {m.bio && <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '0.85rem', lineHeight: 1.6 }}>{m.bio}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── MINIMAL ROW — horizontal photo row, simple ───
  if (block.variant === 'minimal') {
    return (
      <section style={{ background: '#fff', padding: '110px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 300, color: darkText, textAlign: 'center', marginBottom: '4rem', letterSpacing: '-0.04em' }}>{block.title}</h2>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
            {(block.members || []).map((m, i) => (
              <div key={i} className={glow.className} style={{ textAlign: 'center', padding: '1rem', borderRadius: 16, ...glow.style }}>
                {m.image ? (
                  <img src={m.image} alt={m.name} style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', margin: '0 auto 1.25rem', display: 'block' }} />
                ) : (
                  <div style={{ width: 120, height: 120, borderRadius: '50%', background: `${accent}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 800, color: accent, margin: '0 auto 1.25rem' }}>{m.name?.[0]}</div>
                )}
                <h3 style={{ fontWeight: 700, color: darkText, fontSize: '1.05rem', marginBottom: '0.25rem' }}>{m.name}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Default — cards
  return (
    <section style={{ background: lightBg, padding: '96px 40px', fontFamily: baseFont }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {block.title && (
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>
            {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {(block.members || []).map((m, i) => (
            <div key={i} className={glow.className} style={{ background: '#fff', borderRadius: 20, padding: '2rem', textAlign: 'center', boxShadow: '0 4px 24px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.05)', ...glow.style }}>
              {m.image ? (
                <img src={m.image} alt={m.name} style={{ width: 96, height: 96, borderRadius: '50%', objectFit: 'cover', margin: '0 auto 1rem', display: 'block', border: `3px solid ${accent}33` }} />
              ) : (
                <div style={{ width: 96, height: 96, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}30, ${accent}10)`, border: `2px solid ${accent}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.25rem', fontWeight: 800, color: accent, margin: '0 auto 1rem' }}>{m.name?.[0]}</div>
              )}
              <h3 style={{ fontWeight: 800, color: darkText, marginBottom: '0.25rem', fontSize: '1.05rem' }}>{m.name}</h3>
              <p style={{ color: accent, fontSize: '0.85rem', fontWeight: 700 }}>{m.role}</p>
              {m.bio && <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '0.75rem', lineHeight: 1.6 }}>{m.bio}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════
// CTA
// ═══════════════════════════════════════════
export function CTABlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const animClass = getButtonAnimClass(block.button_animation);
  const baseFont = `'${font}', sans-serif`;
  useEffect(() => { injectBlockAnimations(); }, []);

  // ─── BANNER — horizontal banner ───
  if (block.variant === 'banner') {
    const bg = block.bg === 'dark' ? '#09090b' : block.bg === 'light' ? '#f8fafc' : `linear-gradient(135deg, ${accent}, ${accent}cc)`;
    const isDark = block.bg !== 'light';
    return (
      <section style={{ background: bg, padding: '40px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        {isDark && <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)' }} />}
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 400px' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: isDark ? '#fff' : darkText, marginBottom: '0.4rem', letterSpacing: '-0.02em' }}>{block.title}</h2>
            {block.subtitle && <p style={{ color: isDark ? 'rgba(255,255,255,0.85)' : '#64748b', fontSize: '0.95rem' }}>{block.subtitle}</p>}
          </div>
          {block.cta_primary && (
            <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}aa`, display: 'inline-block', background: '#fff', color: block.bg === 'light' ? accent : darkText, borderRadius: 12, padding: '0.95rem 2.25rem', fontWeight: 800, textDecoration: 'none', whiteSpace: 'nowrap', fontSize: '0.95rem', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>{block.cta_primary}</a>
          )}
        </div>
      </section>
    );
  }

  // ─── SPLIT — light bg with two CTAs ───
  if (block.variant === 'split') {
    return (
      <section style={{ background: '#fff', padding: '90px 40px', fontFamily: baseFont, borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '3rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 380px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 900, color: darkText, marginBottom: '0.5rem', letterSpacing: '-0.03em' }}>{block.title}</h2>
            {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.05rem', lineHeight: 1.6 }}>{block.subtitle}</p>}
            {block.phone && <p style={{ marginTop: '1rem', color: accent, fontWeight: 700, fontSize: '1.1rem' }}>📞 {block.phone}</p>}
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {block.cta_primary && <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}aa`, display: 'inline-block', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 14, padding: '1rem 2.25rem', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none', boxShadow: `0 8px 24px ${accent}44` }}>{block.cta_primary}</a>}
            {block.cta_secondary && <a href="#" className={animClass} style={{ display: 'inline-block', background: 'transparent', color: accent, border: `2px solid ${accent}`, borderRadius: 14, padding: '1rem 2.25rem', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>{block.cta_secondary}</a>}
          </div>
        </div>
      </section>
    );
  }

  // ─── GLOW — premium dark with animated orbs ───
  if (block.variant === 'glow') {
    return (
      <section style={{ background: 'radial-gradient(ellipse at top, #1e1b4b 0%, #0a0118 70%)', padding: '130px 40px', textAlign: 'center', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '10%', left: '10%', width: 350, height: 350, borderRadius: '50%', background: `radial-gradient(circle, ${accent}77 0%, transparent 70%)`, filter: 'blur(70px)', animation: 'wb-orb-float 8s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, #ec489977 0%, transparent 70%)', filter: 'blur(70px)', animation: 'wb-orb-float 10s ease-in-out infinite reverse' }} />
        <div className="wb-grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 820, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', fontWeight: 900, marginBottom: '1.25rem', letterSpacing: '-0.04em', lineHeight: 1.05 }}>
            <span style={{ background: `linear-gradient(135deg, #fff 0%, ${accent} 60%, #ec4899 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{block.title}</span>
          </h2>
          {block.subtitle && <p style={{ color: '#cbd5e1', fontSize: '1.2rem', lineHeight: 1.7, marginBottom: '2.5rem', maxWidth: 600, margin: '0 auto 2.5rem' }}>{block.subtitle}</p>}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {block.cta_primary && <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}cc`, display: 'inline-block', background: `linear-gradient(135deg, ${accent} 0%, #ec4899 100%)`, color: '#fff', borderRadius: 100, padding: '1.1rem 3rem', fontWeight: 800, fontSize: '1.05rem', textDecoration: 'none', boxShadow: `0 16px 50px ${accent}77` }}>{block.cta_primary}</a>}
            {block.cta_secondary && <a href="#" className={animClass} style={{ display: 'inline-block', background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(10px)', color: '#fff', borderRadius: 100, padding: '1.1rem 3rem', fontWeight: 600, fontSize: '1.05rem', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.15)' }}>{block.cta_secondary}</a>}
          </div>
        </div>
      </section>
    );
  }

  // ─── CARD — premium floating card with gradient ───
  if (block.variant === 'card') {
    return (
      <section style={{ background: '#fff', padding: '110px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ background: `linear-gradient(135deg, ${accent} 0%, #ec4899 100%)`, borderRadius: 32, padding: '4.5rem 3rem', textAlign: 'center', position: 'relative', overflow: 'hidden', boxShadow: `0 30px 80px ${accent}44` }}>
            <div style={{ position: 'absolute', top: '-30%', right: '-10%', width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', filter: 'blur(60px)' }} />
            <div style={{ position: 'absolute', bottom: '-30%', left: '-10%', width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', filter: 'blur(60px)' }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3rem)', fontWeight: 900, color: '#fff', marginBottom: '1rem', letterSpacing: '-0.03em', lineHeight: 1.1, textShadow: '0 4px 30px rgba(0,0,0,0.2)' }}>{block.title}</h2>
              {block.subtitle && <p style={{ color: 'rgba(255,255,255,0.95)', fontSize: '1.15rem', lineHeight: 1.7, marginBottom: '2.5rem', maxWidth: 600, margin: '0 auto 2.5rem' }}>{block.subtitle}</p>}
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                {block.cta_primary && <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': '#ffffffaa', display: 'inline-block', background: '#fff', color: accent, borderRadius: 14, padding: '1.05rem 2.75rem', fontWeight: 800, fontSize: '1.05rem', textDecoration: 'none', boxShadow: '0 12px 40px rgba(0,0,0,0.2)' }}>{block.cta_primary}</a>}
                {block.cta_secondary && <a href="#" className={animClass} style={{ display: 'inline-block', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', color: '#fff', borderRadius: 14, padding: '1.05rem 2.75rem', fontWeight: 600, fontSize: '1.05rem', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.3)' }}>{block.cta_secondary}</a>}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ─── CENTERED (default) — accent gradient with big text ───
  const bg = block.bg === 'dark' ? '#09090b' : block.bg === 'light' ? '#f8fafc' : `linear-gradient(135deg, ${accent} 0%, ${accent}cc 100%)`;
  const isDark = block.bg !== 'light';
  return (
    <section style={{ background: bg, padding: '110px 40px', textAlign: 'center', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
      {isDark && <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.12) 0%, transparent 60%)', pointerEvents: 'none' }} />}
      {isDark && <div style={{ position: 'absolute', top: '-30%', left: '20%', width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', filter: 'blur(60px)' }} />}
      <div style={{ maxWidth: 720, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <h2 style={{ fontSize: '2.75rem', fontWeight: 900, color: isDark ? '#fff' : darkText, marginBottom: '1rem', letterSpacing: '-0.04em', lineHeight: 1.1 }}>{block.title}</h2>
        {block.subtitle && <p style={{ color: isDark ? 'rgba(255,255,255,0.85)' : '#64748b', fontSize: '1.15rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>{block.subtitle}</p>}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {block.cta_primary && <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': isDark ? '#ffffffaa' : `${accent}aa`, display: 'inline-block', background: isDark ? '#fff' : `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: isDark ? accent : '#fff', borderRadius: 14, padding: '1.05rem 2.75rem', fontWeight: 800, fontSize: '1.05rem', textDecoration: 'none', boxShadow: isDark ? '0 12px 40px rgba(0,0,0,0.2)' : `0 12px 40px ${accent}55` }}>{block.cta_primary}</a>}
          {block.cta_secondary && <a href="#" className={animClass} style={{ display: 'inline-block', background: 'transparent', color: isDark ? '#fff' : darkText, border: `2px solid ${isDark ? 'rgba(255,255,255,0.4)' : accent}`, borderRadius: 14, padding: '1.05rem 2.75rem', fontWeight: 600, fontSize: '1.05rem', textDecoration: 'none' }}>{block.cta_secondary}</a>}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════
// GALLERY
// ═══════════════════════════════════════════
export function GalleryBlock({ block, design }) {
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';
  const accent = design?.accentColor || '#6366f1';
  const baseFont = `'${font}', sans-serif`;
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const images = block.images || [];

  const isMasonry = block.variant === 'masonry';

  const css = `
    .gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; }
    .gallery-masonry { columns: 3 240px; gap: 1rem; }
    .gallery-masonry > * { break-inside: avoid; margin-bottom: 1rem; border-radius: 14px; overflow: hidden; cursor: pointer; }
    @media (max-width: 767px) { .gallery-grid { grid-template-columns: 1fr 1fr !important; gap: 0.5rem; } .gallery-masonry { columns: 2 !important; } }
    .gallery-item { border-radius: 14px; overflow: hidden; aspect-ratio: 4/3; background: #e2e8f0; cursor: pointer; position: relative; }
    .gallery-item img, .gallery-masonry img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.35s ease; }
    .gallery-masonry img { height: auto; aspect-ratio: auto; }
    .gallery-item:hover img, .gallery-masonry > *:hover img { transform: scale(1.06); }
    .gallery-item-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0); transition: background 0.3s; display: flex; align-items: center; justify-content: center; }
    .gallery-item:hover .gallery-item-overlay { background: rgba(0,0,0,0.25); }
    .gallery-zoom-icon { opacity: 0; transition: opacity 0.3s; color: #fff; font-size: 1.5rem; }
    .gallery-item:hover .gallery-zoom-icon { opacity: 1; }
    .gallery-lightbox { position: fixed; inset: 0; z-index: 9999; background: rgba(0,0,0,0.92); display: flex; align-items: center; justify-content: center; padding: 1rem; }
    .gallery-lightbox img { max-width: 100%; max-height: 90vh; border-radius: 12px; object-fit: contain; }
    .gallery-lb-close { position: absolute; top: 1rem; right: 1rem; width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,0.15); border: none; cursor: pointer; color: #fff; font-size: 1.25rem; }
    .gallery-lb-prev, .gallery-lb-next { position: absolute; top: 50%; transform: translateY(-50%); width: 44px; height: 44px; border-radius: 50%; background: rgba(255,255,255,0.15); border: none; cursor: pointer; color: #fff; font-size: 1.25rem; }
    .gallery-lb-prev { right: 1rem; }
    .gallery-lb-next { left: 1rem; }
  `;

  return (
    <section style={{ background: lightBg, padding: '5rem 20px', fontFamily: baseFont }}>
      <style>{css}</style>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, textAlign: 'center', marginBottom: '2.5rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
        {isMasonry ? (
          <div className="gallery-masonry">
            {images.map((img, i) => (
              <div key={i} onClick={() => img.src && setLightboxIdx(i)}>
                {img.src ? <img src={img.src} alt={img.alt || ''} loading="lazy" /> : <div style={{ aspectRatio: '4/3', background: `${accent}11`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>🖼️</div>}
              </div>
            ))}
          </div>
        ) : (
          <div className="gallery-grid">
            {images.map((img, i) => (
              <div key={i} className="gallery-item" onClick={() => img.src && setLightboxIdx(i)}>
                {img.src ? (
                  <>
                    <img src={img.src} alt={img.alt || ''} loading="lazy" />
                    <div className="gallery-item-overlay"><span className="gallery-zoom-icon">🔍</span></div>
                  </>
                ) : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: '2rem' }}>🖼️</div>}
              </div>
            ))}
          </div>
        )}
      </div>
      {lightboxIdx !== null && (
        <div className="gallery-lightbox" onClick={() => setLightboxIdx(null)}>
          <button className="gallery-lb-close" onClick={() => setLightboxIdx(null)}>✕</button>
          {lightboxIdx > 0 && <button className="gallery-lb-prev" onClick={e => { e.stopPropagation(); setLightboxIdx(i => i - 1); }}>‹</button>}
          {lightboxIdx < images.length - 1 && <button className="gallery-lb-next" onClick={e => { e.stopPropagation(); setLightboxIdx(i => i + 1); }}>›</button>}
          <img src={images[lightboxIdx]?.src} alt="" onClick={e => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}

// ═══════════════════════════════════════════
// STEPS
// ═══════════════════════════════════════════
export function StepsBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';
  const baseFont = `'${font}', sans-serif`;
  const glow = getHoverGlowProps(block);
  useEffect(() => { injectBlockAnimations(); }, []);

  // ─── TIMELINE — vertical timeline with connecting line ───
  if (block.variant === 'timeline') {
    return (
      <section style={{ background: '#fff', padding: '110px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          {block.title && (
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>
              {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.1rem' }}>{block.subtitle}</p>}
            </div>
          )}
          <div style={{ position: 'relative', paddingRight: 60 }}>
            <div style={{ position: 'absolute', right: 28, top: 8, bottom: 8, width: 3, background: `linear-gradient(to bottom, ${accent}, ${accent}33)`, borderRadius: 2 }} />
            {(block.items || []).map((item, i) => (
              <div key={i} className={glow.className} style={{ position: 'relative', marginBottom: '2rem', background: lightBg, borderRadius: 18, padding: '1.75rem 2rem', border: '1px solid rgba(0,0,0,0.05)', ...glow.style }}>
                <div style={{ position: 'absolute', right: -42, top: 24, width: 56, height: 56, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.1rem', boxShadow: `0 8px 24px ${accent}55`, border: '4px solid #fff' }}>{item.number}</div>
                <h3 style={{ fontWeight: 800, color: darkText, marginBottom: '0.5rem', fontSize: '1.2rem' }}>{item.title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.75 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── DARK CARDS — premium dark with glowing numbers ───
  if (block.variant === 'dark_cards') {
    return (
      <section style={{ background: '#09090b', padding: '110px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 50% 0%, ${accent}22 0%, transparent 60%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {block.title && (
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>
              {block.subtitle && <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>{block.subtitle}</p>}
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} className={glow.className} style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '2.5rem 2rem', position: 'relative', ...glow.style }}>
                <div style={{ fontSize: '4rem', fontWeight: 900, background: `linear-gradient(135deg, ${accent}, #ec4899)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 0.9, marginBottom: '1rem', letterSpacing: '-0.05em' }}>{item.number}</div>
                <h3 style={{ fontWeight: 800, color: '#fff', marginBottom: '0.6rem', fontSize: '1.2rem' }}>{item.title}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.75 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── HORIZONTAL — connected horizontal flow with arrows ───
  if (block.variant === 'horizontal') {
    return (
      <section style={{ background: '#fff', padding: '110px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          {block.title && (
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>
              {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.1rem' }}>{block.subtitle}</p>}
            </div>
          )}
          <div style={{ display: 'flex', gap: '0', alignItems: 'stretch', flexWrap: 'wrap', justifyContent: 'center' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} className={glow.className} style={{ flex: '1 1 220px', minWidth: 220, padding: '2rem 1.5rem', background: i % 2 === 0 ? lightBg : '#fff', borderRadius: 20, position: 'relative', textAlign: 'center', margin: '0 0.5rem 1rem', border: '1px solid rgba(0,0,0,0.04)', ...glow.style }}>
                <div style={{ position: 'absolute', top: -16, right: '50%', transform: 'translateX(50%)', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 100, padding: '4px 14px', fontSize: '0.7rem', fontWeight: 800, boxShadow: `0 4px 12px ${accent}55`, letterSpacing: '0.05em' }}>שלב {item.number}</div>
                <h3 style={{ fontWeight: 800, color: darkText, marginBottom: '0.6rem', fontSize: '1.05rem', marginTop: '0.5rem' }}>{item.title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Default — circular numbered
  return (
    <section style={{ background: lightBg, padding: '96px 40px', fontFamily: baseFont }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        {block.title && (
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>
            {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
          {(block.items || []).map((item, i) => (
            <div key={i} className={glow.className} style={{ textAlign: 'center', padding: '1rem', borderRadius: 16, ...glow.style }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: `linear-gradient(135deg, ${accent} 0%, ${accent}cc 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: `0 8px 30px ${accent}55`, position: 'relative' }}>
                <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#fff' }}>{item.number}</span>
                <div style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: `2px dashed ${accent}55` }} />
              </div>
              <h3 style={{ fontWeight: 800, color: darkText, marginBottom: '0.5rem', fontSize: '1.15rem' }}>{item.title}</h3>
              <p style={{ color: '#64748b', fontSize: '0.92rem', lineHeight: 1.7 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════
// LOGO BAR
// ═══════════════════════════════════════════
export function LogoBarBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';
  const baseFont = `'${font}', sans-serif`;
  const glow = getHoverGlowProps(block);
  useEffect(() => { injectBlockAnimations(); }, []);

  // ─── MARQUEE — infinite horizontal scroll ───
  if (block.variant === 'marquee') {
    const logos = block.logos || [];
    const doubled = [...logos, ...logos];
    return (
      <section style={{ background: lightBg, padding: '64px 0', fontFamily: baseFont, overflow: 'hidden' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 40px' }}>
          {block.title && <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '2.5rem' }}>{block.title}</p>}
        </div>
        <div style={{ display: 'flex', gap: '4rem', animation: 'wb-marquee 28s linear infinite', whiteSpace: 'nowrap', alignItems: 'center' }}>
          {doubled.map((logo, i) => (
            logo.image
              ? <img key={i} src={logo.image} alt={logo.name} style={{ height: 44, maxWidth: 140, objectFit: 'contain', opacity: 0.6, filter: 'grayscale(1)', flexShrink: 0 }} />
              : <div key={i} style={{ fontSize: '1.25rem', fontWeight: 800, color: '#cbd5e1', letterSpacing: '-0.02em', flexShrink: 0 }}>{logo.name}</div>
          ))}
        </div>
        <style>{`@keyframes wb-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </section>
    );
  }

  // ─── CARDS — boxed logos with hover glow ───
  if (block.variant === 'cards') {
    return (
      <section style={{ background: '#fff', padding: '90px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {block.title && (
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: darkText, letterSpacing: '-0.02em' }}>{block.title}</h2>
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
            {(block.logos || []).map((logo, i) => (
              <div key={i} className={glow.className} style={{ background: lightBg, borderRadius: 16, padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 100, border: '1px solid rgba(0,0,0,0.04)', ...glow.style }}>
                {logo.image
                  ? <img src={logo.image} alt={logo.name} style={{ height: 36, maxWidth: 100, objectFit: 'contain', opacity: 0.7 }} />
                  : <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#94a3b8', letterSpacing: '-0.02em' }}>{logo.name}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── DARK — premium dark logo bar ───
  if (block.variant === 'dark') {
    return (
      <section style={{ background: '#09090b', padding: '80px 40px', fontFamily: baseFont, position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 50% 50%, ${accent}15 0%, transparent 70%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          {block.title && <p style={{ textAlign: 'center', color: accent, fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '2.5rem' }}>{block.title}</p>}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '3rem' }}>
            {(block.logos || []).map((logo, i) => (
              logo.image
                ? <img key={i} src={logo.image} alt={logo.name} style={{ height: 40, maxWidth: 140, objectFit: 'contain', opacity: 0.5, filter: 'brightness(0) invert(1)' }} />
                : <div key={i} style={{ fontSize: '1.1rem', fontWeight: 800, color: 'rgba(255,255,255,0.4)', letterSpacing: '-0.02em' }}>{logo.name}</div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Default — simple
  return (
    <section style={{ background: '#fff', padding: '56px 40px', fontFamily: baseFont, borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {block.title && <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '2rem' }}>{block.title}</p>}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '2.5rem' }}>
          {(block.logos || []).map((logo, i) => (
            logo.image
              ? <img key={i} src={logo.image} alt={logo.name} style={{ height: 40, maxWidth: 120, objectFit: 'contain', opacity: 0.5, filter: 'grayscale(1)' }} />
              : <div key={i} style={{ fontSize: '1rem', fontWeight: 800, color: '#cbd5e1', letterSpacing: '-0.02em' }}>{logo.name}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════
// VIDEO
// ═══════════════════════════════════════════
export function VideoBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';
  const baseFont = `'${font}', sans-serif`;
  const glow = getHoverGlowProps(block);
  useEffect(() => { injectBlockAnimations(); }, []);

  // ─── DARK GLOW — premium dark with halo effect ───
  if (block.variant === 'dark_glow') {
    return (
      <section style={{ background: 'radial-gradient(ellipse at center, #1a0033 0%, #000 80%)', padding: '110px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '20%', left: '20%', width: 400, height: 400, borderRadius: '50%', background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)`, filter: 'blur(80px)', animation: 'wb-orb-float 8s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: '20%', right: '20%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, #ec489955 0%, transparent 70%)', filter: 'blur(80px)', animation: 'wb-orb-float 10s ease-in-out infinite reverse' }} />
        <div style={{ maxWidth: 980, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          {block.title && <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 900, color: '#fff', marginBottom: '0.75rem', letterSpacing: '-0.04em' }}>{block.title}</h2>}
          {block.subtitle && <p style={{ color: '#cbd5e1', marginBottom: '3rem', fontSize: '1.15rem' }}>{block.subtitle}</p>}
          <div className={glow.className} style={{ position: 'relative', borderRadius: 24, overflow: 'hidden', aspectRatio: '16/9', boxShadow: `0 0 80px ${accent}66, 0 30px 80px rgba(0,0,0,0.5)`, border: `1px solid ${accent}44`, ...glow.style }}>
            {block.video_url ? (
              <iframe src={block.video_url} width="100%" height="100%" frameBorder="0" allowFullScreen style={{ display: 'block' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, ${accent}22, #000)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                <div style={{ width: 88, height: 88, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}, #ec4899)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', color: '#fff', boxShadow: `0 0 50px ${accent}88` }}>▶</div>
                <p style={{ color: '#cbd5e1', fontSize: '0.95rem' }}>הוסף קישור לוידאו</p>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // ─── SPLIT — text left, video right ───
  if (block.variant === 'split') {
    return (
      <section style={{ background: '#fff', padding: '100px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-block', background: `${accent}15`, color: accent, borderRadius: 100, padding: '5px 14px', fontSize: '0.75rem', fontWeight: 800, marginBottom: '1.25rem', letterSpacing: '0.05em' }}>🎬 צפה בסרטון</div>
            {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, marginBottom: '1rem', letterSpacing: '-0.03em', lineHeight: 1.15 }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '2rem' }}>{block.subtitle}</p>}
            {block.cta_primary && <a href="#lead-form" style={{ display: 'inline-block', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 14, padding: '0.95rem 2.5rem', fontWeight: 700, textDecoration: 'none', boxShadow: `0 8px 24px ${accent}55` }}>{block.cta_primary}</a>}
          </div>
          <div className={glow.className} style={{ borderRadius: 24, overflow: 'hidden', aspectRatio: '16/9', boxShadow: '0 30px 80px rgba(0,0,0,0.15)', ...glow.style }}>
            {block.video_url ? (
              <iframe src={block.video_url} width="100%" height="100%" frameBorder="0" allowFullScreen style={{ display: 'block' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.3)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', color: '#fff' }}>▶</div>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // ─── FRAMED — video with decorative frame ───
  if (block.variant === 'framed') {
    return (
      <section style={{ background: lightBg, padding: '100px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          {block.title && <h2 style={{ fontSize: '2.3rem', fontWeight: 900, color: darkText, marginBottom: '0.75rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
          {block.subtitle && <p style={{ color: '#64748b', marginBottom: '2.5rem', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          <div style={{ position: 'relative', padding: '1rem', background: `linear-gradient(135deg, ${accent}, ${accent}cc, #ec4899)`, borderRadius: 28, boxShadow: `0 30px 80px ${accent}33` }}>
            <div className={glow.className} style={{ borderRadius: 20, overflow: 'hidden', aspectRatio: '16/9', background: '#000', ...glow.style }}>
              {block.video_url ? (
                <iframe src={block.video_url} width="100%" height="100%" frameBorder="0" allowFullScreen style={{ display: 'block' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexDirection: 'column' }}>
                  <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', color: accent }}>▶</div>
                  <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>הוסף קישור לוידאו</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Default — centered
  return (
    <section style={{ background: lightBg, padding: '90px 40px', fontFamily: baseFont }}>
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        {block.title && <h2 style={{ fontSize: '2.2rem', fontWeight: 900, color: darkText, marginBottom: '0.75rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
        {block.subtitle && <p style={{ color: '#64748b', marginBottom: '2.5rem', fontSize: '1.05rem' }}>{block.subtitle}</p>}
        <div className={glow.className} style={{ borderRadius: 24, overflow: 'hidden', aspectRatio: '16/9', boxShadow: '0 30px 80px rgba(0,0,0,0.15)', ...glow.style }}>
          {block.video_url ? (
            <iframe src={block.video_url} width="100%" height="100%" frameBorder="0" allowFullScreen style={{ display: 'block' }} />
          ) : (
            <div style={{ background: `linear-gradient(135deg, ${accent}15, ${accent}05)`, border: `2px dashed ${accent}33`, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
              <div style={{ width: 72, height: 72, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', color: '#fff', boxShadow: `0 12px 30px ${accent}55` }}>▶</div>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>הוסף קישור לוידאו</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
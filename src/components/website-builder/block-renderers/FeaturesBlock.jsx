import { useEffect } from 'react';
import { getHoverGlowProps } from './hoverGlow.jsx';
import { injectBlockAnimations } from './blockAnimations.jsx';
import { resolveTypography, ensureFontLoaded } from '@/lib/typography';

function FeaturesBlockInner({ block, design, typo }) {
  const accent = design?.accentColor || '#6366f1';
  const lightBg = design?.lightBg || '#f8fafc';
  const darkText = design?.darkText || '#0f172a';
  const baseFont = typo.baseFont;
  const glow = getHoverGlowProps(block);
  useEffect(() => { injectBlockAnimations(); }, []);

  const Header = ({ light = false, center = true }) => (
    <div style={{ textAlign: center ? 'center' : 'right', marginBottom: '3.5rem' }}>
      {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: typo.headingWeight, color: light ? '#fff' : darkText, letterSpacing: '-0.03em', marginBottom: '0.75rem', lineHeight: 1.1 }}>{block.title}</h2>}
      {block.subtitle && <p style={{ color: light ? 'rgba(255,255,255,0.7)' : '#64748b', fontSize: '1.1rem', fontWeight: typo.bodyWeight }}>{block.subtitle}</p>}
    </div>
  );

  // ─── 1. GRID — classic light cards with top accent border ───
  if (block.variant === 'grid') {
    return (
      <section style={{ background: lightBg, padding: '96px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <Header />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} className={glow.className} style={{ background: '#fff', borderRadius: 20, padding: '2rem', boxShadow: '0 4px 24px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.05)', position: 'relative', overflow: 'hidden', ...glow.style }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${accent}, ${accent}44)` }} />
                <div style={{ fontSize: '2rem', marginBottom: '1.25rem' }}>{item.icon}</div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: darkText, marginBottom: '0.5rem' }}>{item.title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── 2. ALTERNATING — text+image rows zigzag ───
  if (block.variant === 'alternating') {
    return (
      <section style={{ background: '#fff', padding: '96px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, textAlign: 'center', marginBottom: '4rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
          {(block.items || []).map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '4rem', marginBottom: '5rem', flexDirection: i % 2 === 0 ? 'row' : 'row-reverse', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 260 }}>
                <div style={{ width: 44, height: 3, background: `linear-gradient(90deg, ${accent}, ${accent}55)`, borderRadius: 2, marginBottom: '1.25rem' }} />
                <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: darkText, marginBottom: '0.75rem', letterSpacing: '-0.02em' }}>{item.title}</h3>
                <p style={{ color: '#64748b', lineHeight: 1.8, fontSize: '1.02rem' }}>{item.desc}</p>
              </div>
              <div style={{ flex: 1, minWidth: 260 }}>
                {item.image ? <img src={item.image} alt={item.title} style={{ width: '100%', borderRadius: 20, boxShadow: '0 20px 60px rgba(0,0,0,0.1)' }} /> : <div style={{ width: '100%', aspectRatio: '4/3', borderRadius: 20, background: `linear-gradient(135deg, ${accent}12, ${accent}06)`, border: `1px solid ${accent}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: accent, opacity: 0.4, fontSize: '3rem' }}>🖼️</div>}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // ─── 3. LIST — simple checklist ───
  if (block.variant === 'list') {
    return (
      <section style={{ background: lightBg, padding: '80px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2rem', fontWeight: 800, color: darkText, textAlign: 'center', marginBottom: '2.5rem', letterSpacing: '-0.025em' }}>{block.title}</h2>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} className={glow.className} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: '#fff', borderRadius: 12, padding: '0.9rem 1.25rem', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', ...glow.style }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: `${accent}15`, border: `1px solid ${accent}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: accent, fontWeight: 900, fontSize: '0.85rem', flexShrink: 0 }}>✓</div>
                <span style={{ color: darkText, fontSize: '0.92rem', fontWeight: 500 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── 4. GLASS — glassmorphism on gradient ───
  if (block.variant === 'glass') {
    return (
      <section style={{ background: `linear-gradient(135deg, ${accent} 0%, #ec4899 100%)`, padding: '110px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-10%', left: '-5%', width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', filter: 'blur(80px)' }} />
        <div style={{ position: 'absolute', bottom: '-10%', right: '-5%', width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', filter: 'blur(80px)' }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <Header light />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} className={glow.className} style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(20px) saturate(180%)', WebkitBackdropFilter: 'blur(20px) saturate(180%)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 20, padding: '2rem', boxShadow: '0 8px 30px rgba(0,0,0,0.1)', ...glow.style }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: '1rem' }}>{item.icon}</div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', marginBottom: '0.5rem' }}>{item.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── 5. BENTO — varying card sizes ───
  if (block.variant === 'bento') {
    const items = block.items || [];
    return (
      <section style={{ background: lightBg, padding: '96px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <Header />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridAutoRows: '180px', gap: '1rem' }}>
            {items.map((item, i) => {
              const isLarge = item.size === 'large';
              return (
                <div key={i} className={glow.className} style={{
                  gridColumn: isLarge ? 'span 2' : 'span 1',
                  background: i % 3 === 0 ? `linear-gradient(135deg, ${accent}, ${accent}cc)` : '#fff',
                  color: i % 3 === 0 ? '#fff' : darkText,
                  borderRadius: 20, padding: '1.75rem',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.06)',
                  border: i % 3 === 0 ? 'none' : '1px solid rgba(0,0,0,0.05)',
                  display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  position: 'relative', overflow: 'hidden',
                  ...glow.style,
                }}>
                  {i % 3 === 0 && <div style={{ position: 'absolute', top: '-30%', left: '-20%', width: 200, height: 200, background: 'rgba(255,255,255,0.15)', borderRadius: '50%', filter: 'blur(40px)' }} />}
                  <div style={{ fontSize: '2rem', position: 'relative' }}>{item.icon}</div>
                  <div style={{ position: 'relative' }}>
                    <h3 style={{ fontSize: isLarge ? '1.3rem' : '1rem', fontWeight: 800, marginBottom: '0.4rem' }}>{item.title}</h3>
                    <p style={{ fontSize: '0.85rem', opacity: 0.85, lineHeight: 1.5 }}>{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <style>{`@media (max-width: 768px) { [style*="grid-template-columns: repeat(4"] { grid-template-columns: 1fr 1fr !important; } [style*="span 2"] { grid-column: span 2 !important; } }`}</style>
        </div>
      </section>
    );
  }

  // ─── 6. ICONS_DARK — dark bg with glowing icons ───
  if (block.variant === 'icons_dark') {
    return (
      <section style={{ background: '#09090b', padding: '110px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 50% 0%, ${accent}22 0%, transparent 60%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <Header light />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} className={glow.className} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '2rem', textAlign: 'center', ...glow.style }}>
                <div style={{ width: 64, height: 64, borderRadius: 16, background: `linear-gradient(135deg, ${accent}, ${accent}66)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', margin: '0 auto 1.25rem', boxShadow: `0 8px 30px ${accent}55` }}>{item.icon}</div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', marginBottom: '0.5rem' }}>{item.title}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── 7. NUMBERED — large numbers in left column, text right ───
  if (block.variant === 'numbered') {
    return (
      <section style={{ background: '#fff', padding: '110px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <Header />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} className={glow.className} style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', paddingBottom: '2rem', borderBottom: i < (block.items?.length - 1) ? '1px solid #f1f5f9' : 'none', borderRadius: 12, ...glow.style }}>
                <div style={{ fontSize: '4rem', fontWeight: 900, color: accent, letterSpacing: '-0.05em', lineHeight: 0.9, flexShrink: 0, opacity: 0.9, fontFamily: 'Georgia, serif' }}>0{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: darkText, marginBottom: '0.6rem', letterSpacing: '-0.02em' }}>{item.title}</h3>
                  <p style={{ color: '#64748b', fontSize: '1rem', lineHeight: 1.75 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── 8. CENTERED_GRID — circular icon caps, very symmetrical ───
  if (block.variant === 'centered_grid') {
    return (
      <section style={{ background: lightBg, padding: '110px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <Header />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} className={glow.className} style={{ textAlign: 'center', padding: '1.5rem', borderRadius: 16, ...glow.style }}>
                <div style={{ width: 84, height: 84, borderRadius: '50%', background: `radial-gradient(circle, ${accent}22 0%, ${accent}05 100%)`, border: `2px solid ${accent}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 1.25rem' }}>{item.icon}</div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: darkText, marginBottom: '0.5rem' }}>{item.title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── 9. CARDS_GLOW — dark cards with colored glow on hover ───
  if (block.variant === 'cards_glow') {
    return (
      <section style={{ background: '#0a0118', padding: '120px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '20%', left: '10%', width: 300, height: 300, borderRadius: '50%', background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`, filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', bottom: '20%', right: '10%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, #ec489933 0%, transparent 70%)', filter: 'blur(60px)' }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <Header light />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} className={glow.className} style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24, padding: '2.5rem', position: 'relative', overflow: 'hidden', ...glow.style }}>
                <div style={{ position: 'absolute', top: '-30%', right: '-30%', width: 200, height: 200, borderRadius: '50%', background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)`, filter: 'blur(40px)' }} />
                <div style={{ position: 'relative' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '1.25rem', filter: `drop-shadow(0 0 20px ${accent}88)` }}>{item.icon}</div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', marginBottom: '0.6rem', letterSpacing: '-0.02em' }}>{item.title}</h3>
                  <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── 10. SPLIT_IMAGE — image on one side, list on the other ───
  if (block.variant === 'split_image') {
    return (
      <section style={{ background: '#fff', padding: '100px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', gap: '4rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 380px' }}>
            {block.image ? <img src={block.image} alt="" style={{ width: '100%', borderRadius: 24, boxShadow: '0 30px 80px rgba(0,0,0,0.15)' }} /> : <div style={{ width: '100%', aspectRatio: '4/3', borderRadius: 24, background: `linear-gradient(135deg, ${accent}22, ${accent}05)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem', color: accent }}>🖼️</div>}
          </div>
          <div style={{ flex: '1 1 380px' }}>
            {block.title && <h2 style={{ fontSize: '2.2rem', fontWeight: 900, color: darkText, marginBottom: '2rem', letterSpacing: '-0.03em', lineHeight: 1.15 }}>{block.title}</h2>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {(block.items || []).map((item, i) => (
                <div key={i} className={glow.className} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', borderRadius: 12, padding: '0.5rem', ...glow.style }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 900, flexShrink: 0, boxShadow: `0 4px 12px ${accent}55` }}>{item.icon || '✓'}</div>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: darkText, marginBottom: '0.25rem' }}>{item.title}</h3>
                    <p style={{ color: '#64748b', fontSize: '0.92rem', lineHeight: 1.7 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Fallback
  return (
    <section style={{ background: lightBg, padding: '96px 40px', fontFamily: baseFont }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Header />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {(block.items || []).map((item, i) => (
            <div key={i} className={glow.className} style={{ background: '#fff', borderRadius: 20, padding: '2rem', boxShadow: '0 4px 24px rgba(0,0,0,0.07)', ...glow.style }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{item.icon}</div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: typo.headingWeight, color: darkText, marginBottom: '0.5rem' }}>{item.title}</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.7, fontWeight: typo.bodyWeight }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Wrapper that applies the typography scale via em-based font-size on the outer div.
// All inner rem/em/clamp font sizes scale automatically.
export default function FeaturesBlock({ block, design }) {
  const typo = resolveTypography(design, block);
  useEffect(() => { ensureFontLoaded(typo.font); }, [typo.font]);
  return (
    <div style={{ fontSize: `${typo.scaleFactor}em`, fontFamily: typo.baseFont }}>
      <FeaturesBlockInner block={block} design={design} typo={typo} />
    </div>
  );
}
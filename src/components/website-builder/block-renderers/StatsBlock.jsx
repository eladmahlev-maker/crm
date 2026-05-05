import { getHoverGlowProps } from './hoverGlow.jsx';
import { injectBlockAnimations } from './blockAnimations.jsx';
import { useEffect } from 'react';

export default function StatsBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';
  const baseFont = `'${font}', sans-serif`;
  const glow = getHoverGlowProps(block);
  useEffect(() => { injectBlockAnimations(); }, []);

  const css = `
    .stats-cards-grid { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); }
    .stats-row-inner { display: flex; justify-content: center; flex-wrap: wrap; gap: 0; }
    .stats-row-item { text-align: center; color: #fff; padding: 0 2.5rem; }
    @media (max-width: 767px) {
      .stats-cards-grid { grid-template-columns: 1fr 1fr !important; }
      .stats-row-inner { flex-direction: row; flex-wrap: wrap; }
      .stats-row-item { flex: 0 0 50%; padding: 1.25rem 1rem; border-right: none !important; }
    }
  `;

  // ─── DARK GLOW — premium dark with gradient numbers ───
  if (block.variant === 'dark_glow') {
    return (
      <section style={{ background: '#09090b', padding: '110px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <style>{css}</style>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 50% 0%, ${accent}33 0%, transparent 60%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: '#fff', textAlign: 'center', marginBottom: '3rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
          <div className="stats-cards-grid">
            {(block.items || []).map((item, i) => (
              <div key={i} className={glow.className} style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '2.5rem 1.5rem', textAlign: 'center', ...glow.style }}>
                {item.icon && <div style={{ fontSize: '2rem', marginBottom: '0.75rem', filter: `drop-shadow(0 0 20px ${accent}88)` }}>{item.icon}</div>}
                <div style={{ fontSize: '3rem', fontWeight: 900, background: `linear-gradient(135deg, ${accent}, #ec4899)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', letterSpacing: '-0.04em', lineHeight: 1 }}>{item.value}</div>
                <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '0.6rem', fontWeight: 600 }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── BIG NUMBERS — huge numbers with subtle background ───
  if (block.variant === 'big_numbers') {
    return (
      <section style={{ background: '#fff', padding: '110px 40px', fontFamily: baseFont }}>
        <style>{css}</style>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, textAlign: 'center', marginBottom: '4rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0' }}>
            {(block.items || []).map((item, i, arr) => (
              <div key={i} className={glow.className} style={{ textAlign: 'center', padding: '2rem 1.5rem', borderLeft: i > 0 ? '1px solid #f1f5f9' : 'none', borderRadius: 12, ...glow.style }}>
                <div style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', fontWeight: 900, color: accent, letterSpacing: '-0.05em', lineHeight: 0.9, marginBottom: '0.75rem' }}>{item.value}</div>
                <div style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: 600 }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── GRADIENT BOXES — colorful gradient cards ───
  if (block.variant === 'gradient_boxes') {
    const gradients = [
      'linear-gradient(135deg, #6366f1, #8b5cf6)',
      'linear-gradient(135deg, #ec4899, #f43f5e)',
      'linear-gradient(135deg, #06b6d4, #3b82f6)',
      'linear-gradient(135deg, #f59e0b, #ef4444)',
    ];
    return (
      <section style={{ background: lightBg, padding: '96px 40px', fontFamily: baseFont }}>
        <style>{css}</style>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, textAlign: 'center', marginBottom: '3rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
          <div className="stats-cards-grid">
            {(block.items || []).map((item, i) => (
              <div key={i} className={glow.className} style={{ background: gradients[i % gradients.length], borderRadius: 24, padding: '2.5rem 1.5rem', textAlign: 'center', color: '#fff', boxShadow: '0 20px 50px rgba(0,0,0,0.12)', position: 'relative', overflow: 'hidden', ...glow.style }}>
                <div style={{ position: 'absolute', top: '-30%', right: '-30%', width: 150, height: 150, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', filter: 'blur(30px)' }} />
                <div style={{ position: 'relative' }}>
                  {item.icon && <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{item.icon}</div>}
                  <div style={{ fontSize: '2.75rem', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1, textShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>{item.value}</div>
                  <div style={{ fontSize: '0.85rem', marginTop: '0.5rem', opacity: 0.95, fontWeight: 600 }}>{item.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── CARDS — light bg, individual cards ───
  if (block.variant === 'cards') {
    return (
      <section style={{ background: lightBg, padding: '4rem 20px', fontFamily: baseFont }}>
        <style>{css}</style>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2rem', fontWeight: 900, color: darkText, textAlign: 'center', marginBottom: '2.5rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
          <div className="stats-cards-grid">
            {(block.items || []).map((item, i) => (
              <div key={i} className={glow.className} style={{ background: '#fff', borderRadius: 20, padding: '2rem 1.5rem', textAlign: 'center', boxShadow: '0 8px 30px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)', position: 'relative', overflow: 'hidden', ...glow.style }}>
                <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)` }} />
                {item.icon && <div style={{ fontSize: '2.25rem', marginBottom: '0.75rem', position: 'relative' }}>{item.icon}</div>}
                <div style={{ fontSize: '2.5rem', fontWeight: 900, color: accent, letterSpacing: '-0.04em', lineHeight: 1, position: 'relative' }}>{item.value}</div>
                <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.5rem', fontWeight: 600, position: 'relative' }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── ROW — accent gradient banner with dividers ───
  return (
    <section style={{ background: `linear-gradient(135deg, ${accent} 0%, ${accent}dd 100%)`, padding: '3.5rem 20px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
      <style>{css}</style>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 50% 120%, rgba(255,255,255,0.18) 0%, transparent 55%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }} />
      <div style={{ maxWidth: 1000, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="stats-row-inner">
          {(block.items || []).map((item, i, arr) => (
            <div key={i} className="stats-row-item" style={{ borderRight: i < arr.length - 1 ? '1px solid rgba(255,255,255,0.25)' : 'none' }}>
              <div style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.04em', textShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>{item.value}</div>
              <div style={{ fontSize: '0.78rem', marginTop: '0.5rem', opacity: 0.9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
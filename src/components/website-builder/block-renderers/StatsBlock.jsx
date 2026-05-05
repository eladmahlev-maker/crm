export default function StatsBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';
  const baseFont = `'${font}', sans-serif`;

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

  // ─── CARDS — light bg, individual cards ───
  if (block.variant === 'cards') {
    return (
      <section style={{ background: lightBg, padding: '4rem 20px', fontFamily: baseFont }}>
        <style>{css}</style>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2rem', fontWeight: 900, color: darkText, textAlign: 'center', marginBottom: '2.5rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
          <div className="stats-cards-grid">
            {(block.items || []).map((item, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: 20, padding: '2rem 1.5rem', textAlign: 'center', boxShadow: '0 8px 30px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)', position: 'relative', overflow: 'hidden' }}>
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
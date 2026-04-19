export default function TestimonialsBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const lightBg = design?.lightBg || '#f8fafc';
  const darkText = design?.darkText || '#0f172a';

  if (block.variant === 'single') {
    return (
      <section style={{ background: darkText, padding: '96px 40px', fontFamily: `'${font}', sans-serif`, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 20% 50%, ${accent}12 0%, transparent 55%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 3, marginBottom: '2rem' }}>
            {Array.from({ length: block.stars || 5 }).map((_, i) => <span key={i} style={{ color: '#fbbf24', fontSize: '1.25rem' }}>★</span>)}
          </div>
          <div style={{ fontSize: '5rem', lineHeight: 0.5, color: accent, opacity: 0.2, marginBottom: '1.5rem', fontFamily: 'Georgia, serif' }}>"</div>
          <blockquote style={{ fontSize: '1.3rem', color: '#e2e8f0', lineHeight: 1.85, fontStyle: 'italic', marginBottom: '2.5rem' }}>{block.content}</blockquote>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center' }}>
            <div style={{ width: 52, height: 52, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}, ${accent}88)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', fontWeight: 800, color: '#fff' }}>
              {block.name?.[0] || '?'}
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontWeight: 700, color: '#fff', fontSize: '1rem' }}>{block.name}</p>
              {block.role && <p style={{ fontSize: '0.82rem', color: '#64748b' }}>{block.role}</p>}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (block.variant === 'wall') {
    return (
      <section style={{ background: lightBg, padding: '96px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, textAlign: 'center', marginBottom: '3rem', letterSpacing: '-0.025em' }}>{block.title}</h2>}
          <div style={{ columns: '3 200px', gap: '1.25rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} style={{ breakInside: 'avoid', background: '#fff', borderRadius: 16, padding: '1.5rem', marginBottom: '1.25rem', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'flex', gap: 2, marginBottom: '0.75rem' }}>
                  {Array.from({ length: item.stars || 5 }).map((_, j) => <span key={j} style={{ color: '#fbbf24', fontSize: '0.85rem' }}>★</span>)}
                </div>
                <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '0.75rem' }}>"{item.content}"</p>
                <p style={{ fontWeight: 700, color: darkText, fontSize: '0.85rem' }}>{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Default: cards
  return (
    <section style={{ background: lightBg, padding: '96px 40px', fontFamily: `'${font}', sans-serif` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {block.title && (
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, letterSpacing: '-0.025em' }}>{block.title}</h2>
            {block.subtitle && <p style={{ color: '#64748b', marginTop: '0.75rem', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {(block.items || []).map((item, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 20, padding: '2rem', boxShadow: '0 4px 24px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.05)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${accent}, ${accent}55)` }} />
              <div style={{ display: 'flex', gap: 2, marginBottom: '1.25rem' }}>
                {Array.from({ length: item.stars || 5 }).map((_, j) => <span key={j} style={{ color: '#fbbf24', fontSize: '1rem' }}>★</span>)}
              </div>
              <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.75, marginBottom: '1.5rem', fontStyle: 'italic' }}>"{item.content}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: 42, height: 42, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}30, ${accent}10)`, border: `1px solid ${accent}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: accent, fontSize: '1rem' }}>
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
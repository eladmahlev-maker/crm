export default function FeaturesBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const lightBg = design?.lightBg || '#f8fafc';
  const darkText = design?.darkText || '#0f172a';

  if (block.variant === 'alternating') {
    return (
      <section style={{ background: '#fff', padding: '96px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, textAlign: 'center', marginBottom: '4rem', letterSpacing: '-0.025em' }}>{block.title}</h2>}
          {(block.items || []).map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '4rem', marginBottom: '5rem', flexDirection: i % 2 === 0 ? 'row' : 'row-reverse', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 260 }}>
                <div style={{ width: 44, height: 3, background: `linear-gradient(90deg, ${accent}, ${accent}55)`, borderRadius: 2, marginBottom: '1.25rem' }} />
                <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: darkText, marginBottom: '0.75rem', letterSpacing: '-0.02em' }}>{item.title}</h3>
                <p style={{ color: '#64748b', lineHeight: 1.8, fontSize: '1.02rem' }}>{item.desc}</p>
              </div>
              <div style={{ flex: 1, minWidth: 260 }}>
                {item.image ? (
                  <img src={item.image} alt={item.title} style={{ width: '100%', borderRadius: 20, boxShadow: '0 20px 60px rgba(0,0,0,0.1)' }} />
                ) : (
                  <div style={{ width: '100%', aspectRatio: '4/3', borderRadius: 20, background: `linear-gradient(135deg, ${accent}12, ${accent}06)`, border: `1px solid ${accent}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: accent, opacity: 0.4, fontSize: '3rem' }}>🖼️</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (block.variant === 'list') {
    return (
      <section style={{ background: lightBg, padding: '80px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2rem', fontWeight: 800, color: darkText, textAlign: 'center', marginBottom: '2.5rem', letterSpacing: '-0.025em' }}>{block.title}</h2>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
            {(block.items || []).map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: '#fff', borderRadius: 12, padding: '0.9rem 1.25rem', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: `${accent}15`, border: `1px solid ${accent}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: accent, fontWeight: 900, fontSize: '0.85rem', flexShrink: 0 }}>✓</div>
                <span style={{ color: darkText, fontSize: '0.92rem', fontWeight: 500 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Default: grid
  return (
    <section style={{ background: lightBg, padding: '96px 40px', fontFamily: `'${font}', sans-serif` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {block.title && (
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, letterSpacing: '-0.025em', marginBottom: '0.75rem' }}>{block.title}</h2>
            {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {(block.items || []).map((item, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 20, padding: '2rem', boxShadow: '0 4px 24px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.05)', position: 'relative', overflow: 'hidden' }}>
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
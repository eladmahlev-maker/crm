export default function PricingBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';

  if (block.variant === 'simple') {
    return (
      <section style={{ background: lightBg, padding: '80px 40px', textAlign: 'center', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 480, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2rem', fontWeight: 800, color: darkText, marginBottom: '2rem', letterSpacing: '-0.025em' }}>{block.title}</h2>}
          <div style={{ background: '#fff', borderRadius: 24, padding: '3rem', boxShadow: '0 8px 48px rgba(0,0,0,0.1)', border: `2px solid ${accent}` }}>
            <div style={{ fontSize: '3.5rem', fontWeight: 900, color: accent, letterSpacing: '-0.05em' }}>{block.price}</div>
            <div style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{block.period}</div>
            <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>{block.description}</p>
            <div style={{ marginBottom: '2rem', textAlign: 'right' }}>
              {(block.features || []).map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 0', borderBottom: '1px solid #f1f5f9' }}>
                  <span style={{ color: accent, fontWeight: 900 }}>✓</span>
                  <span style={{ color: darkText, fontSize: '0.9rem' }}>{f}</span>
                </div>
              ))}
            </div>
            <a href="#lead-form" style={{ display: 'block', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 12, padding: '0.9rem', fontWeight: 700, fontSize: '1rem', textDecoration: 'none', boxShadow: `0 6px 24px ${accent}44` }}>
              {block.cta}
            </a>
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
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, letterSpacing: '-0.025em', marginBottom: '0.75rem' }}>{block.title}</h2>
            {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', alignItems: 'start' }}>
          {(block.plans || []).map((plan, i) => (
            <div key={i} style={{
              background: plan.highlighted ? `linear-gradient(135deg, ${accent} 0%, ${accent}cc 100%)` : '#fff',
              borderRadius: 24, padding: '2.5rem',
              boxShadow: plan.highlighted ? `0 20px 60px ${accent}44` : '0 4px 24px rgba(0,0,0,0.07)',
              border: plan.highlighted ? 'none' : '1px solid rgba(0,0,0,0.05)',
              transform: plan.highlighted ? 'scale(1.04)' : 'none',
              position: 'relative',
            }}>
              {plan.highlighted && <div style={{ position: 'absolute', top: -12, right: '50%', transform: 'translateX(50%)', background: '#fff', color: accent, borderRadius: 100, padding: '4px 14px', fontSize: '0.72rem', fontWeight: 800, boxShadow: '0 4px 16px rgba(0,0,0,0.12)' }}>הכי פופולרי</div>}
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: plan.highlighted ? '#fff' : darkText, marginBottom: '0.5rem' }}>{plan.name}</h3>
              <div style={{ fontSize: '2.75rem', fontWeight: 900, color: plan.highlighted ? '#fff' : accent, letterSpacing: '-0.04em', lineHeight: 1 }}>{plan.price}</div>
              {plan.period && <div style={{ color: plan.highlighted ? 'rgba(255,255,255,0.7)' : '#94a3b8', fontSize: '0.85rem', marginBottom: '1.5rem' }}>{plan.period}</div>}
              <div style={{ marginBottom: '2rem' }}>
                {(plan.features || []).map((f, j) => (
                  <div key={j} style={{ display: 'flex', gap: '0.5rem', padding: '0.45rem 0', borderBottom: `1px solid ${plan.highlighted ? 'rgba(255,255,255,0.15)' : '#f1f5f9'}` }}>
                    <span style={{ color: plan.highlighted ? 'rgba(255,255,255,0.8)' : accent, fontWeight: 900, fontSize: '0.85rem' }}>✓</span>
                    <span style={{ color: plan.highlighted ? 'rgba(255,255,255,0.9)' : '#475569', fontSize: '0.88rem' }}>{f}</span>
                  </div>
                ))}
              </div>
              <a href="#lead-form" style={{
                display: 'block', textAlign: 'center', textDecoration: 'none',
                background: plan.highlighted ? '#fff' : `linear-gradient(135deg, ${accent}, ${accent}cc)`,
                color: plan.highlighted ? accent : '#fff',
                borderRadius: 12, padding: '0.8rem', fontWeight: 700, fontSize: '0.9rem',
              }}>
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default function FooterBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';

  const columns = block.columns || [
    { title: 'המוצר', links: [{ label: 'תכונות', href: '#' }, { label: 'מחירים', href: '#' }, { label: 'בלוג', href: '#' }] },
    { title: 'חברה', links: [{ label: 'אודות', href: '#' }, { label: 'צוות', href: '#' }, { label: 'קריירה', href: '#' }] },
    { title: 'תמיכה', links: [{ label: 'צור קשר', href: '#' }, { label: 'מדריכים', href: '#' }, { label: 'שאלות נפוצות', href: '#' }] },
  ];

  // Minimal
  if (block.variant === 'minimal') {
    return (
      <footer style={{ background: '#f8fafc', borderTop: '1px solid #e2e8f0', padding: '40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ fontWeight: 900, fontSize: '1.1rem', color: '#0f172a' }}>{block.brand || 'המותג שלך'}</div>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {(block.links || [{ label: 'ראשי' }, { label: 'אודות' }, { label: 'צור קשר' }, { label: 'מדיניות פרטיות' }]).map((l, i) => (
              <a key={i} href={l.href || '#'} style={{ color: '#64748b', fontSize: '0.88rem', textDecoration: 'none', fontWeight: 500 }}>{l.label}</a>
            ))}
          </div>
          <p style={{ color: '#94a3b8', fontSize: '0.82rem' }}>© {new Date().getFullYear()} {block.brand || 'המותג שלך'}. כל הזכויות שמורות.</p>
        </div>
      </footer>
    );
  }

  // Dark
  if (block.variant === 'dark') {
    return (
      <footer style={{ background: '#09090b', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '80px 40px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr repeat(3, 1fr)', gap: '3rem', marginBottom: '4rem', flexWrap: 'wrap' }}>
            {/* Brand col */}
            <div>
              <div style={{ fontWeight: 900, fontSize: '1.25rem', color: '#fff', marginBottom: '1rem' }}>{block.brand || 'המותג שלך'}</div>
              <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>
                {block.description || 'תיאור קצר של החברה ומה שהיא מציעה ללקוחות.'}
              </p>
              {block.email && <p style={{ color: '#475569', fontSize: '0.85rem' }}>✉ {block.email}</p>}
              {block.phone && <p style={{ color: '#475569', fontSize: '0.85rem', marginTop: '0.25rem' }}>📞 {block.phone}</p>}
            </div>
            {/* Link cols */}
            {columns.map((col, i) => (
              <div key={i}>
                <h4 style={{ color: '#fff', fontWeight: 700, fontSize: '0.88rem', marginBottom: '1.25rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{col.title}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {col.links.map((l, j) => (
                    <a key={j} href={l.href || '#'} style={{ color: '#64748b', fontSize: '0.88rem', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseOver={e => e.target.style.color = '#e2e8f0'}
                      onMouseOut={e => e.target.style.color = '#64748b'}
                    >{l.label}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <p style={{ color: '#334155', fontSize: '0.8rem' }}>© {new Date().getFullYear()} {block.brand || 'המותג שלך'}. כל הזכויות שמורות.</p>
            <div style={{ display: 'flex', gap: '1.25rem' }}>
              {['מדיניות פרטיות', 'תנאי שימוש'].map((t, i) => (
                <a key={i} href="#" style={{ color: '#334155', fontSize: '0.8rem', textDecoration: 'none' }}>{t}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // Default: columns (light)
  return (
    <footer style={{ background: '#f8fafc', borderTop: '1px solid #e2e8f0', padding: '72px 40px 40px', fontFamily: `'${font}', sans-serif` }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr repeat(3, 1fr)', gap: '3rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontWeight: 900, fontSize: '1.2rem', color: '#0f172a', marginBottom: '1rem' }}>{block.brand || 'המותג שלך'}</div>
            <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>
              {block.description || 'תיאור קצר של החברה ומה שהיא מציעה ללקוחות.'}
            </p>
            {block.email && <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>✉ {block.email}</p>}
            {block.phone && <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '0.25rem' }}>📞 {block.phone}</p>}
          </div>
          {columns.map((col, i) => (
            <div key={i}>
              <h4 style={{ color: '#0f172a', fontWeight: 700, fontSize: '0.88rem', marginBottom: '1.25rem', letterSpacing: '0.03em' }}>{col.title}</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {col.links.map((l, j) => (
                  <a key={j} href={l.href || '#'} style={{ color: '#64748b', fontSize: '0.88rem', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseOver={e => e.target.style.color = accent}
                    onMouseOut={e => e.target.style.color = '#64748b'}
                  >{l.label}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>© {new Date().getFullYear()} {block.brand || 'המותג שלך'}. כל הזכויות שמורות.</p>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            {['מדיניות פרטיות', 'תנאי שימוש', 'נגישות'].map((t, i) => (
              <a key={i} href="#" style={{ color: '#94a3b8', fontSize: '0.8rem', textDecoration: 'none' }}>{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
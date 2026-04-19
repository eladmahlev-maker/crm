export default function FooterBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';

  const columns = block.columns || [
    { title: 'המוצר', links: [{ label: 'תכונות', href: '#' }, { label: 'מחירים', href: '#' }, { label: 'בלוג', href: '#' }] },
    { title: 'חברה', links: [{ label: 'אודות', href: '#' }, { label: 'צוות', href: '#' }, { label: 'קריירה', href: '#' }] },
    { title: 'תמיכה', links: [{ label: 'צור קשר', href: '#' }, { label: 'מדריכים', href: '#' }, { label: 'שאלות נפוצות', href: '#' }] },
  ];

  const css = `
    .fb-wrap { max-width: 1200px; margin: 0 auto; }
    .fb-grid { display: grid; gap: 2rem; margin-bottom: 2.5rem; }
    .fb-cols { grid-template-columns: 2fr repeat(${columns.length}, 1fr); }
    .fb-cols-dark { grid-template-columns: 2fr repeat(${columns.length}, 1fr); }
    .fb-bottom { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; }
    .fb-bottom-links { display: flex; gap: 1.25rem; flex-wrap: wrap; }
    .fb-minimal { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
    .fb-minimal-links { display: flex; gap: 1.5rem; flex-wrap: wrap; justify-content: center; }
    @media (max-width: 767px) {
      .fb-cols, .fb-cols-dark {
        grid-template-columns: 1fr 1fr !important;
      }
      .fb-brand-col { grid-column: 1 / -1; }
      .fb-bottom { flex-direction: column; text-align: center; align-items: center; }
      .fb-minimal { flex-direction: column; text-align: center; align-items: center; }
    }
  `;

  // Minimal
  if (block.variant === 'minimal') {
    return (
      <footer style={{ background: '#f8fafc', borderTop: '1px solid #e2e8f0', padding: '2.5rem 20px', fontFamily: `'${font}', sans-serif` }}>
        <style>{css}</style>
        <div className="fb-wrap">
          <div className="fb-minimal">
            <div style={{ fontWeight: 900, fontSize: '1.1rem', color: '#0f172a' }}>{block.brand || 'המותג שלך'}</div>
            <div className="fb-minimal-links">
              {(block.links || [{ label: 'ראשי' }, { label: 'אודות' }, { label: 'צור קשר' }, { label: 'מדיניות פרטיות' }]).map((l, i) => (
                <a key={i} href={l.href || '#'} style={{ color: '#64748b', fontSize: '0.88rem', textDecoration: 'none', fontWeight: 500 }}>{l.label}</a>
              ))}
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.82rem' }}>© {new Date().getFullYear()} {block.brand || 'המותג שלך'}. כל הזכויות שמורות.</p>
          </div>
        </div>
      </footer>
    );
  }

  // Dark
  if (block.variant === 'dark') {
    return (
      <footer style={{ background: '#09090b', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '3.5rem 20px 2rem', fontFamily: `'${font}', sans-serif` }}>
        <style>{css}</style>
        <div className="fb-wrap">
          <div className="fb-grid fb-cols-dark">
            <div className="fb-brand-col">
              <div style={{ fontWeight: 900, fontSize: '1.2rem', color: '#fff', marginBottom: '0.875rem' }}>{block.brand || 'המותג שלך'}</div>
              <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.75, marginBottom: '1.25rem', maxWidth: 260 }}>
                {block.description || 'תיאור קצר של החברה.'}
              </p>
              {block.email && <p style={{ color: '#475569', fontSize: '0.85rem', marginBottom: '0.25rem' }}>✉ {block.email}</p>}
              {block.phone && <p style={{ color: '#475569', fontSize: '0.85rem' }}>📞 {block.phone}</p>}
            </div>
            {columns.map((col, i) => (
              <div key={i}>
                <h4 style={{ color: '#fff', fontWeight: 700, fontSize: '0.82rem', marginBottom: '1rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{col.title}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {col.links.map((l, j) => (
                    <a key={j} href={l.href || '#'}
                      style={{ color: '#64748b', fontSize: '0.88rem', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseOver={e => e.target.style.color = '#e2e8f0'}
                      onMouseOut={e => e.target.style.color = '#64748b'}
                    >{l.label}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1.5rem' }}>
            <div className="fb-bottom">
              <p style={{ color: '#334155', fontSize: '0.8rem' }}>© {new Date().getFullYear()} {block.brand || 'המותג שלך'}. כל הזכויות שמורות.</p>
              <div className="fb-bottom-links">
                {['מדיניות פרטיות', 'תנאי שימוש'].map((t, i) => (
                  <a key={i} href="#" style={{ color: '#334155', fontSize: '0.8rem', textDecoration: 'none' }}>{t}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // Default: columns (light)
  return (
    <footer style={{ background: '#f8fafc', borderTop: '1px solid #e2e8f0', padding: '3.5rem 20px 2rem', fontFamily: `'${font}', sans-serif` }}>
      <style>{css}</style>
      <div className="fb-wrap">
        <div className="fb-grid fb-cols">
          <div className="fb-brand-col">
            <div style={{ fontWeight: 900, fontSize: '1.2rem', color: '#0f172a', marginBottom: '0.875rem' }}>{block.brand || 'המותג שלך'}</div>
            <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.75, marginBottom: '1.25rem', maxWidth: 260 }}>
              {block.description || 'תיאור קצר של החברה.'}
            </p>
            {block.email && <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '0.25rem' }}>✉ {block.email}</p>}
            {block.phone && <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>📞 {block.phone}</p>}
          </div>
          {columns.map((col, i) => (
            <div key={i}>
              <h4 style={{ color: '#0f172a', fontWeight: 700, fontSize: '0.82rem', marginBottom: '1rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{col.title}</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {col.links.map((l, j) => (
                  <a key={j} href={l.href || '#'}
                    style={{ color: '#64748b', fontSize: '0.88rem', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseOver={e => e.target.style.color = accent}
                    onMouseOut={e => e.target.style.color = '#64748b'}
                  >{l.label}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
          <div className="fb-bottom">
            <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>© {new Date().getFullYear()} {block.brand || 'המותג שלך'}. כל הזכויות שמורות.</p>
            <div className="fb-bottom-links">
              {['מדיניות פרטיות', 'תנאי שימוש', 'נגישות'].map((t, i) => (
                <a key={i} href="#" style={{ color: '#94a3b8', fontSize: '0.8rem', textDecoration: 'none' }}>{t}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
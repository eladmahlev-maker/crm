export default function FooterBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const baseFont = `'${font}', sans-serif`;

  const columns = block.columns || [];

  const css = `
    .fb-wrap { max-width: 1200px; margin: 0 auto; }
    .fb-grid { display: grid; gap: 2rem; margin-bottom: 2.5rem; }
    .fb-cols { grid-template-columns: 2fr repeat(${columns.length}, 1fr); }
    .fb-bottom { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; }
    .fb-bottom-links { display: flex; gap: 1.25rem; flex-wrap: wrap; }
    .fb-minimal { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
    .fb-minimal-links { display: flex; gap: 1.5rem; flex-wrap: wrap; justify-content: center; }
    @media (max-width: 767px) {
      .fb-cols { grid-template-columns: 1fr 1fr !important; }
      .fb-brand-col { grid-column: 1 / -1; }
      .fb-bottom { flex-direction: column; text-align: center; align-items: center; }
      .fb-minimal { flex-direction: column; text-align: center; align-items: center; }
    }
  `;

  // ─── MINIMAL — single line ───
  if (block.variant === 'minimal') {
    return (
      <footer style={{ background: '#f8fafc', borderTop: '1px solid #e2e8f0', padding: '2.5rem 20px', fontFamily: baseFont }}>
        <style>{css}</style>
        <div className="fb-wrap">
          <div className="fb-minimal">
            <div style={{ fontWeight: 900, fontSize: '1.1rem', color: '#0f172a' }}>{block.brand || 'המותג שלך'}</div>
            <div className="fb-minimal-links">
              {(block.links || [{ label: 'ראשי' }, { label: 'אודות' }, { label: 'צור קשר' }, { label: 'מדיניות פרטיות' }]).map((l, i) => (
                <a key={i} href={l.href || '#'} style={{ color: '#64748b', fontSize: '0.88rem', textDecoration: 'none', fontWeight: 500 }}>{l.label}</a>
              ))}
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.82rem' }}>© {new Date().getFullYear()} {block.brand || 'המותג שלך'}</p>
          </div>
        </div>
      </footer>
    );
  }

  // ─── DARK — multi-column dark ───
  if (block.variant === 'dark') {
    return (
      <footer style={{ background: '#09090b', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '4rem 20px 2rem', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <style>{css}</style>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${accent}66, transparent)` }} />
        <div className="fb-wrap">
          <div className="fb-grid fb-cols">
            <div className="fb-brand-col">
              <div style={{ fontWeight: 900, fontSize: '1.3rem', color: '#fff', marginBottom: '1rem', letterSpacing: '-0.02em' }}>{block.brand || 'המותג שלך'}</div>
              <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.75, marginBottom: '1.5rem', maxWidth: 280 }}>{block.description || 'תיאור קצר של החברה.'}</p>
              {block.email && <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '0.4rem' }}>✉ {block.email}</p>}
              {block.phone && <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>📞 {block.phone}</p>}
            </div>
            {columns.map((col, i) => (
              <div key={i}>
                <h4 style={{ color: '#fff', fontWeight: 700, fontSize: '0.82rem', marginBottom: '1.25rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{col.title}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  {col.links.map((l, j) => (
                    <a key={j} href={l.href || '#'} style={{ color: '#64748b', fontSize: '0.88rem', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = accent} onMouseOut={e => e.target.style.color = '#64748b'}>{l.label}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1.5rem' }}>
            <div className="fb-bottom">
              <p style={{ color: '#475569', fontSize: '0.8rem' }}>© {new Date().getFullYear()} {block.brand || 'המותג שלך'}. כל הזכויות שמורות.</p>
              <div className="fb-bottom-links">
                {['מדיניות פרטיות', 'תנאי שימוש'].map((t, i) => <a key={i} href="#" style={{ color: '#475569', fontSize: '0.8rem', textDecoration: 'none' }}>{t}</a>)}
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // ─── GRADIENT — premium with gradient top accent ───
  if (block.variant === 'gradient') {
    return (
      <footer style={{ background: '#0f172a', padding: '4rem 20px 2rem', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <style>{css}</style>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg, ${accent}, #ec4899, #06b6d4, ${accent})` }} />
        <div style={{ position: 'absolute', top: '20%', left: '-5%', width: 350, height: 350, borderRadius: '50%', background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`, filter: 'blur(80px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '0%', right: '-5%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, #ec489922 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none' }} />
        <div className="fb-wrap" style={{ position: 'relative', zIndex: 1 }}>
          <div className="fb-grid fb-cols">
            <div className="fb-brand-col">
              <div style={{ fontWeight: 900, fontSize: '1.5rem', background: `linear-gradient(135deg, #fff, ${accent})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: '1rem', letterSpacing: '-0.02em' }}>{block.brand || 'המותג שלך'}</div>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '1.5rem', maxWidth: 280 }}>{block.description || 'תיאור קצר של החברה.'}</p>
              {block.email && <p style={{ color: '#cbd5e1', fontSize: '0.85rem', marginBottom: '0.4rem' }}>✉ {block.email}</p>}
              {block.phone && <p style={{ color: '#cbd5e1', fontSize: '0.85rem' }}>📞 {block.phone}</p>}
            </div>
            {columns.map((col, i) => (
              <div key={i}>
                <h4 style={{ color: '#fff', fontWeight: 700, fontSize: '0.82rem', marginBottom: '1.25rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{col.title}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  {col.links.map((l, j) => (
                    <a key={j} href={l.href || '#'} style={{ color: '#94a3b8', fontSize: '0.88rem', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = accent} onMouseOut={e => e.target.style.color = '#94a3b8'}>{l.label}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1.5rem' }}>
            <div className="fb-bottom">
              <p style={{ color: '#64748b', fontSize: '0.8rem' }}>© {new Date().getFullYear()} {block.brand || 'המותג שלך'}. כל הזכויות שמורות.</p>
              <div className="fb-bottom-links">
                {['מדיניות פרטיות', 'תנאי שימוש'].map((t, i) => <a key={i} href="#" style={{ color: '#64748b', fontSize: '0.8rem', textDecoration: 'none' }}>{t}</a>)}
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // ─── CENTERED — large centered logo with social links ───
  if (block.variant === 'centered') {
    return (
      <footer style={{ background: '#fff', padding: '5rem 20px 2rem', fontFamily: baseFont, borderTop: '1px solid #e2e8f0', textAlign: 'center' }}>
        <style>{css}</style>
        <div className="fb-wrap">
          <div style={{ fontWeight: 900, fontSize: '2rem', color: '#0f172a', marginBottom: '1rem', letterSpacing: '-0.03em' }}>{block.brand || 'המותג שלך'}</div>
          <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.75, marginBottom: '2rem', maxWidth: 480, margin: '0 auto 2rem' }}>{block.description || 'תיאור קצר של החברה ומה שאנחנו מציעים.'}</p>
          <div style={{ display: 'flex', gap: '1.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            {(block.links || [{ label: 'ראשי' }, { label: 'אודות' }, { label: 'שירותים' }, { label: 'בלוג' }, { label: 'צור קשר' }]).map((l, i) => (
              <a key={i} href={l.href || '#'} style={{ color: '#475569', fontSize: '0.92rem', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = accent} onMouseOut={e => e.target.style.color = '#475569'}>{l.label}</a>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginBottom: '2rem' }}>
            {['📷', '𝕏', '𝓕', '◉'].map((icon, i) => (
              <a key={i} href="#" style={{ width: 40, height: 40, borderRadius: '50%', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', textDecoration: 'none', fontSize: '1rem', transition: 'all 0.2s' }} onMouseOver={e => { e.target.style.background = accent; e.target.style.color = '#fff'; }} onMouseOut={e => { e.target.style.background = '#f1f5f9'; e.target.style.color = '#64748b'; }}>{icon}</a>
            ))}
          </div>
          <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem', color: '#94a3b8', fontSize: '0.82rem' }}>© {new Date().getFullYear()} {block.brand || 'המותג שלך'}. כל הזכויות שמורות.</div>
        </div>
      </footer>
    );
  }

  // ─── COLUMNS (default light) ───
  return (
    <footer style={{ background: '#f8fafc', borderTop: '1px solid #e2e8f0', padding: '4rem 20px 2rem', fontFamily: baseFont }}>
      <style>{css}</style>
      <div className="fb-wrap">
        <div className="fb-grid fb-cols">
          <div className="fb-brand-col">
            <div style={{ fontWeight: 900, fontSize: '1.3rem', color: '#0f172a', marginBottom: '1rem', letterSpacing: '-0.02em' }}>{block.brand || 'המותג שלך'}</div>
            <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.75, marginBottom: '1.5rem', maxWidth: 280 }}>{block.description || 'תיאור קצר של החברה.'}</p>
            {block.email && <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '0.4rem' }}>✉ {block.email}</p>}
            {block.phone && <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>📞 {block.phone}</p>}
          </div>
          {columns.map((col, i) => (
            <div key={i}>
              <h4 style={{ color: '#0f172a', fontWeight: 700, fontSize: '0.82rem', marginBottom: '1.25rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{col.title}</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {col.links.map((l, j) => (
                  <a key={j} href={l.href || '#'} style={{ color: '#64748b', fontSize: '0.88rem', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = accent} onMouseOut={e => e.target.style.color = '#64748b'}>{l.label}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
          <div className="fb-bottom">
            <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>© {new Date().getFullYear()} {block.brand || 'המותג שלך'}. כל הזכויות שמורות.</p>
            <div className="fb-bottom-links">
              {['מדיניות פרטיות', 'תנאי שימוש', 'נגישות'].map((t, i) => <a key={i} href="#" style={{ color: '#94a3b8', fontSize: '0.8rem', textDecoration: 'none' }}>{t}</a>)}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
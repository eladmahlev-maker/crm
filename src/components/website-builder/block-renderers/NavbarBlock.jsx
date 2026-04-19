import { useState } from 'react';

export default function NavbarBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = block.links || [
    { label: 'ראשי', href: '#' },
    { label: 'אודות', href: '#' },
    { label: 'שירותים', href: '#' },
    { label: 'צור קשר', href: '#' },
  ];

  if (block.variant === 'dark') {
    return (
      <nav style={{ background: '#09090b', borderBottom: '1px solid rgba(255,255,255,0.07)', fontFamily: `'${font}', sans-serif`, position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontWeight: 900, fontSize: '1.25rem', color: '#fff', letterSpacing: '-0.02em' }}>
            {block.logo ? <img src={block.logo} alt="logo" style={{ height: 36, objectFit: 'contain' }} /> : block.brand || 'המותג שלך'}
          </div>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {links.map((l, i) => (
              <a key={i} href={l.href} style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseOver={e => e.target.style.color = '#fff'}
                onMouseOut={e => e.target.style.color = 'rgba(255,255,255,0.7)'}
              >{l.label}</a>
            ))}
            {block.cta && (
              <a href="#lead-form" style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 10, padding: '0.5rem 1.25rem', fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none', boxShadow: `0 4px 16px ${accent}44` }}>
                {block.cta}
              </a>
            )}
          </div>
        </div>
      </nav>
    );
  }

  if (block.variant === 'transparent') {
    return (
      <nav style={{
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(0,0,0,0.06)',
        fontFamily: `'${font}', sans-serif`,
        position: 'sticky', top: 0, zIndex: 50,
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontWeight: 900, fontSize: '1.2rem', color: '#0f172a', letterSpacing: '-0.02em' }}>
            {block.logo ? <img src={block.logo} alt="logo" style={{ height: 34, objectFit: 'contain' }} /> : block.brand || 'המותג שלך'}
          </div>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {links.map((l, i) => (
              <a key={i} href={l.href} style={{ color: '#475569', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none' }}
                onMouseOver={e => e.target.style.color = accent}
                onMouseOut={e => e.target.style.color = '#475569'}
              >{l.label}</a>
            ))}
            {block.cta && (
              <a href="#lead-form" style={{ background: accent, color: '#fff', borderRadius: 10, padding: '0.5rem 1.25rem', fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none' }}>
                {block.cta}
              </a>
            )}
          </div>
        </div>
      </nav>
    );
  }

  // Default: light
  return (
    <nav style={{ background: '#fff', borderBottom: '1px solid #f1f5f9', fontFamily: `'${font}', sans-serif`, position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontWeight: 900, fontSize: '1.25rem', color: '#0f172a', letterSpacing: '-0.02em' }}>
          {block.logo ? <img src={block.logo} alt="logo" style={{ height: 36, objectFit: 'contain' }} /> : block.brand || 'המותג שלך'}
        </div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {links.map((l, i) => (
            <a key={i} href={l.href} style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseOver={e => e.target.style.color = accent}
              onMouseOut={e => e.target.style.color = '#64748b'}
            >{l.label}</a>
          ))}
          {block.cta && (
            <a href="#lead-form" style={{ background: accent, color: '#fff', borderRadius: 10, padding: '0.5rem 1.25rem', fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none', boxShadow: `0 4px 16px ${accent}33` }}>
              {block.cta}
            </a>
          )}
        </div>
      </div>
    </nav>
  );
}
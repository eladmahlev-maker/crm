import { useState } from 'react';

export default function NavbarBlock({ block, design, isEditing }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = block.links || [
    { label: 'ראשי', href: '#' },
    { label: 'אודות', href: '#' },
    { label: 'שירותים', href: '#' },
    { label: 'צור קשר', href: '#' },
  ];

  const variants = {
    dark: {
      bg: '#09090b',
      border: 'rgba(255,255,255,0.07)',
      brandColor: '#fff',
      linkColor: 'rgba(255,255,255,0.7)',
      linkHover: '#fff',
      mobileBg: '#111113',
      mobileLinkColor: 'rgba(255,255,255,0.85)',
      hamColor: '#fff',
    },
    transparent: {
      bg: 'rgba(255,255,255,0.9)',
      border: 'rgba(0,0,0,0.06)',
      brandColor: '#0f172a',
      linkColor: '#475569',
      linkHover: accent,
      mobileBg: '#fff',
      mobileLinkColor: '#334155',
      hamColor: '#334155',
      backdropFilter: 'blur(20px)',
    },
    light: {
      bg: '#fff',
      border: '#f1f5f9',
      brandColor: '#0f172a',
      linkColor: '#64748b',
      linkHover: accent,
      mobileBg: '#fff',
      mobileLinkColor: '#334155',
      hamColor: '#334155',
    },
  };

  const v = variants[block.variant] || variants.light;

  return (
    <nav style={{
      background: v.bg,
      backdropFilter: v.backdropFilter,
      WebkitBackdropFilter: v.backdropFilter,
      borderBottom: `1px solid ${v.border}`,
      fontFamily: `'${font}', sans-serif`,
      position: isEditing ? 'relative' : 'sticky',
      top: isEditing ? undefined : 0,
      zIndex: isEditing ? 10 : 50,
    }}>
      {/* Responsive styles */}
      <style>{`
        .nb-links { display: flex; gap: 1.75rem; align-items: center; }
        .nb-ham { display: none; }
        .nb-mobile-menu { display: none; }
        @media (max-width: 767px) {
          .nb-links { display: none !important; }
          .nb-ham { display: flex !important; }
          .nb-mobile-menu.open { display: flex !important; }
        }
      `}</style>

      {/* Main bar */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        {/* Brand */}
        <div style={{ fontWeight: 900, fontSize: '1.2rem', color: v.brandColor, letterSpacing: '-0.02em', flexShrink: 0 }}>
          {block.logo
            ? <img src={block.logo} alt="logo" style={{ height: 34, objectFit: 'contain' }} />
            : block.brand || 'המותג שלך'
          }
        </div>

        {/* Desktop links */}
        <div className="nb-links" style={{ flexWrap: 'nowrap' }}>
          {links.map((l, i) => (
            <a key={i} href={l.href || '#'}
              style={{ color: v.linkColor, fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none', transition: 'color 0.2s', whiteSpace: 'nowrap' }}
              onMouseOver={e => e.target.style.color = v.linkHover}
              onMouseOut={e => e.target.style.color = v.linkColor}
            >{l.label}</a>
          ))}
          {block.cta && (
            <a href="#lead-form" style={{
              background: `linear-gradient(135deg, ${accent}, ${accent}cc)`,
              color: '#fff', borderRadius: 10, padding: '0.5rem 1.25rem',
              fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none',
              boxShadow: `0 4px 16px ${accent}44`, whiteSpace: 'nowrap',
            }}>{block.cta}</a>
          )}
        </div>

        {/* Hamburger */}
        <button
          className="nb-ham"
          onClick={() => setMobileOpen(o => !o)}
          style={{ flexDirection: 'column', gap: 5, cursor: 'pointer', padding: 8, background: 'none', border: 'none', alignItems: 'center', justifyContent: 'center' }}
          aria-label="תפריט"
        >
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: 'block', width: 22, height: 2, borderRadius: 2,
              background: v.hamColor,
              transform: mobileOpen && i === 0 ? 'rotate(45deg) translate(5px, 5px)' :
                         mobileOpen && i === 1 ? 'scaleX(0)' :
                         mobileOpen && i === 2 ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
              transition: 'all 0.25s ease',
              opacity: mobileOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`nb-mobile-menu${mobileOpen ? ' open' : ''}`}
        style={{
          flexDirection: 'column',
          background: v.mobileBg,
          borderTop: `1px solid ${v.border}`,
          padding: '1rem 20px 1.5rem',
          gap: '0.25rem',
        }}
      >
        {links.map((l, i) => (
          <a key={i} href={l.href || '#'}
            onClick={() => setMobileOpen(false)}
            style={{
              display: 'block', color: v.mobileLinkColor,
              fontSize: '1rem', fontWeight: 600, textDecoration: 'none',
              padding: '0.75rem 0',
              borderBottom: `1px solid ${v.border}`,
            }}
          >{l.label}</a>
        ))}
        {block.cta && (
          <a href="#lead-form"
            onClick={() => setMobileOpen(false)}
            style={{
              display: 'block', marginTop: '1rem',
              background: `linear-gradient(135deg, ${accent}, ${accent}cc)`,
              color: '#fff', borderRadius: 10, padding: '0.75rem 1.25rem',
              fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none',
              textAlign: 'center', boxShadow: `0 4px 16px ${accent}44`,
            }}
          >{block.cta}</a>
        )}
      </div>
    </nav>
  );
}
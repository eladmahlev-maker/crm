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
    glass: {
      bg: 'rgba(15,23,42,0.4)',
      border: 'rgba(255,255,255,0.15)',
      brandColor: '#fff',
      linkColor: 'rgba(255,255,255,0.75)',
      linkHover: '#fff',
      mobileBg: 'rgba(15,23,42,0.95)',
      mobileLinkColor: 'rgba(255,255,255,0.9)',
      hamColor: '#fff',
      backdropFilter: 'blur(20px) saturate(180%)',
    },
    pill: {
      bg: '#fff',
      border: 'transparent',
      brandColor: '#0f172a',
      linkColor: '#475569',
      linkHover: accent,
      mobileBg: '#fff',
      mobileLinkColor: '#334155',
      hamColor: '#334155',
      isPill: true,
    },
    centered: {
      bg: '#fff',
      border: '#f1f5f9',
      brandColor: '#0f172a',
      linkColor: '#64748b',
      linkHover: accent,
      mobileBg: '#fff',
      mobileLinkColor: '#334155',
      hamColor: '#334155',
    },
    minimal: {
      bg: '#fff',
      border: 'transparent',
      brandColor: '#0f172a',
      linkColor: '#0f172a',
      linkHover: accent,
      mobileBg: '#fff',
      mobileLinkColor: '#0f172a',
      hamColor: '#0f172a',
    },
    gradient: {
      bg: 'linear-gradient(135deg, #0f172a 0%, ' + accent + ' 100%)',
      border: 'rgba(255,255,255,0.1)',
      brandColor: '#fff',
      linkColor: 'rgba(255,255,255,0.85)',
      linkHover: '#fff',
      mobileBg: '#0f172a',
      mobileLinkColor: 'rgba(255,255,255,0.9)',
      hamColor: '#fff',
    },
    split: {
      bg: '#fff',
      border: '#f1f5f9',
      brandColor: '#0f172a',
      linkColor: '#64748b',
      linkHover: accent,
      mobileBg: '#fff',
      mobileLinkColor: '#334155',
      hamColor: '#334155',
    },
    premium: {
      bg: '#0a0a0f',
      border: 'rgba(99,102,241,0.2)',
      brandColor: '#fff',
      linkColor: 'rgba(255,255,255,0.65)',
      linkHover: '#fff',
      mobileBg: '#0a0a0f',
      mobileLinkColor: 'rgba(255,255,255,0.85)',
      hamColor: '#fff',
      hasTopBorder: true,
    },
  };

  const v = variants[block.variant] || variants.light;

  // ─── Custom color overrides ───
  const finalBg = block.bg_color_custom || v.bg;
  const finalBrandColor = block.text_color_custom || v.brandColor;
  const finalLinkColor = block.text_color_custom
    ? `${block.text_color_custom}cc`
    : v.linkColor;

  // ─── Merge with hero mode ───
  // When enabled: navbar floats over the next block (transparent overlay).
  const mergeWithHero = block.merge_with_hero;

  const navStyle = mergeWithHero
    ? {
        background: 'transparent',
        backdropFilter: undefined,
        WebkitBackdropFilter: undefined,
        borderBottom: 'none',
        position: isEditing ? 'relative' : 'absolute',
        top: 0, left: 0, right: 0,
        zIndex: 30,
        fontFamily: `'${font}', sans-serif`,
      }
    : {
        background: finalBg,
        backdropFilter: v.backdropFilter,
        WebkitBackdropFilter: v.backdropFilter,
        borderBottom: `1px solid ${v.border}`,
        fontFamily: `'${font}', sans-serif`,
        position: isEditing ? 'relative' : 'sticky',
        top: isEditing ? undefined : 0,
        zIndex: isEditing ? 10 : 50,
      };

  // For merge mode, override link colors to white-ish (since hero is dark by default)
  const mergedBrandColor = mergeWithHero ? (block.text_color_custom || '#fff') : finalBrandColor;
  const mergedLinkColor = mergeWithHero
    ? (block.text_color_custom ? `${block.text_color_custom}cc` : 'rgba(255,255,255,0.8)')
    : finalLinkColor;
  const mergedLinkHover = mergeWithHero ? '#fff' : v.linkHover;
  const mergedHamColor = mergeWithHero ? '#fff' : v.hamColor;

  // Pill variant — wrap whole bar in a floating pill container
  if (v.isPill) {
    const pillBg = mergeWithHero
      ? 'transparent'
      : (block.bg_color_custom || 'linear-gradient(135deg, #f1f5f9, #e2e8f0)');
    return (
      <nav style={{
        background: pillBg,
        padding: '12px 20px',
        fontFamily: `'${font}', sans-serif`,
        position: isEditing ? 'relative' : (mergeWithHero ? 'absolute' : 'sticky'),
        top: isEditing ? undefined : 0,
        left: mergeWithHero ? 0 : undefined,
        right: mergeWithHero ? 0 : undefined,
        zIndex: isEditing ? 10 : (mergeWithHero ? 30 : 50),
      }}>
        <PillNavInner
          block={block}
          v={v}
          links={links}
          accent={accent}
          finalBrandColor={mergeWithHero ? (block.text_color_custom || '#0f172a') : finalBrandColor}
          finalLinkColor={mergeWithHero ? (block.text_color_custom ? `${block.text_color_custom}cc` : '#475569') : finalLinkColor}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
          font={font}
        />
      </nav>
    );
  }

  return (
    <nav style={navStyle}>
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

      {/* Premium top border accent */}
      {v.hasTopBorder && !mergeWithHero && (
        <div style={{ height: 2, width: '100%', background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />
      )}

      {/* Main bar */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        {/* Brand */}
        <div style={{
          fontWeight: 900,
          fontSize: '1.2rem',
          color: mergedBrandColor,
          letterSpacing: '-0.02em',
          flexShrink: 0,
          paddingInlineStart: '0.5rem',
        }}>
          {block.logo
            ? <img src={block.logo} alt="logo" style={{ height: 34, objectFit: 'contain' }} />
            : block.brand || 'המותג שלך'
          }
        </div>

        {/* Desktop links */}
        <div className="nb-links" style={{ flexWrap: 'nowrap' }}>
          {links.map((l, i) => (
            <a key={i} href={l.href || '#'}
              style={{ color: mergedLinkColor, fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none', transition: 'color 0.2s', whiteSpace: 'nowrap' }}
              onMouseOver={e => e.target.style.color = mergedLinkHover}
              onMouseOut={e => e.target.style.color = mergedLinkColor}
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
              background: mergedHamColor,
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
          background: mergeWithHero ? 'rgba(15,23,42,0.95)' : v.mobileBg,
          backdropFilter: mergeWithHero ? 'blur(12px)' : undefined,
          borderTop: `1px solid ${v.border}`,
          padding: '1rem 24px 1.5rem',
          gap: '0.25rem',
        }}
      >
        {links.map((l, i) => (
          <a key={i} href={l.href || '#'}
            onClick={() => setMobileOpen(false)}
            style={{
              display: 'block',
              color: mergeWithHero ? 'rgba(255,255,255,0.9)' : v.mobileLinkColor,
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

// ─── Pill variant inner content (floating rounded bar) ───
function PillNavInner({ block, v, links, accent, finalBrandColor, finalLinkColor, mobileOpen, setMobileOpen, font }) {
  return (
    <>
      <style>{`
        .nb-links { display: flex; gap: 1.5rem; align-items: center; }
        .nb-ham { display: none; }
        .nb-mobile-menu { display: none; }
        @media (max-width: 767px) {
          .nb-links { display: none !important; }
          .nb-ham { display: flex !important; }
          .nb-mobile-menu.open { display: flex !important; }
        }
      `}</style>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{
          background: '#fff',
          borderRadius: 100,
          boxShadow: '0 4px 24px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.04)',
          padding: '8px 12px 8px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: '1rem',
        }}>
          <div style={{
            fontWeight: 900,
            fontSize: '1.1rem',
            color: finalBrandColor,
            letterSpacing: '-0.02em',
            flexShrink: 0,
            paddingInlineStart: '0.5rem',
          }}>
            {block.logo
              ? <img src={block.logo} alt="logo" style={{ height: 30, objectFit: 'contain' }} />
              : block.brand || 'המותג שלך'
            }
          </div>
          <div className="nb-links">
            {links.map((l, i) => (
              <a key={i} href={l.href || '#'}
                style={{ color: finalLinkColor, fontSize: '0.88rem', fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap' }}
              >{l.label}</a>
            ))}
            {block.cta && (
              <a href="#lead-form" style={{
                background: `linear-gradient(135deg, ${accent}, ${accent}cc)`,
                color: '#fff', borderRadius: 100, padding: '0.5rem 1.25rem',
                fontWeight: 700, fontSize: '0.85rem', textDecoration: 'none',
                boxShadow: `0 4px 16px ${accent}44`, whiteSpace: 'nowrap',
              }}>{block.cta}</a>
            )}
          </div>
          <button
            className="nb-ham"
            onClick={() => setMobileOpen(o => !o)}
            style={{ flexDirection: 'column', gap: 5, cursor: 'pointer', padding: 8, background: 'none', border: 'none' }}
            aria-label="תפריט"
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: 'block', width: 20, height: 2, borderRadius: 2,
                background: v.hamColor,
                transform: mobileOpen && i === 0 ? 'rotate(45deg) translate(4px, 4px)' :
                           mobileOpen && i === 1 ? 'scaleX(0)' :
                           mobileOpen && i === 2 ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
                transition: 'all 0.25s ease',
                opacity: mobileOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>
      </div>
      {/* Mobile dropdown */}
      <div
        className={`nb-mobile-menu${mobileOpen ? ' open' : ''}`}
        style={{
          flexDirection: 'column',
          background: '#fff',
          borderRadius: 16,
          marginTop: '0.5rem',
          padding: '1rem',
          maxWidth: 1200, marginInline: 'auto',
          boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
          gap: '0.25rem',
          fontFamily: `'${font}', sans-serif`,
        }}
      >
        {links.map((l, i) => (
          <a key={i} href={l.href || '#'}
            onClick={() => setMobileOpen(false)}
            style={{
              display: 'block', color: v.mobileLinkColor,
              fontSize: '1rem', fontWeight: 600, textDecoration: 'none',
              padding: '0.75rem 0',
              borderBottom: '1px solid #f1f5f9',
            }}
          >{l.label}</a>
        ))}
        {block.cta && (
          <a href="#lead-form"
            onClick={() => setMobileOpen(false)}
            style={{
              display: 'block', marginTop: '0.5rem',
              background: `linear-gradient(135deg, ${accent}, ${accent}cc)`,
              color: '#fff', borderRadius: 100, padding: '0.75rem 1.25rem',
              fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none',
              textAlign: 'center',
            }}
          >{block.cta}</a>
        )}
      </div>
    </>
  );
}
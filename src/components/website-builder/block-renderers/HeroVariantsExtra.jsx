// Additional premium hero variants: luxe, breeze, loqo
import { getButtonAnimClass } from './buttonAnimations';

// ─── LUXE — pink blob with floating cards (like agency portfolio) ───
export function HeroLuxe({ block, design }) {
  const accent = design?.accentColor || '#ec4899';
  const font = design?.fontFamily || 'Heebo';
  const baseFont = `'${font}', sans-serif`;
  const animClass = getButtonAnimClass(block.button_animation);
  const navy = '#1e293b';

  // SVG blob shape used as clip-path for the image
  const blobId = `luxe-blob-${block.id || 'x'}`;

  return (
    <section style={{
      background: `linear-gradient(135deg, #fdf2f8 0%, #fce7f3 50%, #fdf2f8 100%)`,
      padding: '80px 40px',
      fontFamily: baseFont,
      position: 'relative',
      overflow: 'hidden',
      minHeight: 600,
    }}>
      {/* Decorative dots */}
      <div style={{ position: 'absolute', top: '8%', right: '6%', width: 140, height: 80, backgroundImage: `radial-gradient(circle, ${navy}55 1.5px, transparent 1.5px)`, backgroundSize: '14px 14px', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '15%', left: '38%', width: 120, height: 100, backgroundImage: `radial-gradient(circle, ${navy}44 1.5px, transparent 1.5px)`, backgroundSize: '14px 14px', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
        {/* Text side */}
        <div style={{ flex: '1 1 420px' }}>
          {block.badge && (
            <p style={{ fontSize: '1.05rem', color: '#475569', marginBottom: '1.25rem', fontWeight: 500 }}>{block.badge}</p>
          )}
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', fontWeight: 900, color: navy, lineHeight: 1.05, letterSpacing: '-0.02em', marginBottom: '1.5rem', textTransform: 'uppercase' }}>
            <span style={{ color: accent }}>{block.title?.split(' ')[0] || 'LUXE'}</span>
            {block.title && ' ' + block.title.split(' ').slice(1).join(' ')}
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#64748b', lineHeight: 1.7, marginBottom: '2.5rem', maxWidth: 480 }}>{block.subtitle}</p>
          {block.cta_primary && (
            <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}aa`, display: 'inline-block', background: accent, color: '#fff', borderRadius: 100, padding: '1rem 3rem', fontWeight: 700, fontSize: '1rem', textDecoration: 'none', boxShadow: `0 12px 30px ${accent}55` }}>
              {block.cta_primary}
            </a>
          )}
        </div>

        {/* Image side with blob clip */}
        <div style={{ flex: '1 1 420px', position: 'relative', minHeight: 480, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="0" height="0" style={{ position: 'absolute' }}>
            <defs>
              <clipPath id={blobId} clipPathUnits="objectBoundingBox">
                <path d="M0.85,0.25 C0.95,0.4 0.97,0.62 0.85,0.78 C0.72,0.93 0.5,0.97 0.32,0.92 C0.15,0.87 0.03,0.72 0.05,0.52 C0.07,0.32 0.18,0.13 0.38,0.08 C0.58,0.03 0.75,0.1 0.85,0.25 Z" />
              </clipPath>
            </defs>
          </svg>

          {/* Dark navy back blob */}
          <div style={{ position: 'absolute', top: '15%', right: '8%', width: '85%', height: '85%', background: navy, clipPath: `url(#${blobId})`, transform: 'rotate(-12deg)', opacity: 0.95 }} />

          {/* Pink front blob */}
          <div style={{ position: 'absolute', top: '5%', left: '5%', width: '90%', height: '90%', background: accent, clipPath: `url(#${blobId})` }} />

          {/* User image clipped to blob */}
          {block.image ? (
            <img
              src={block.image}
              alt=""
              style={{
                position: 'absolute', top: '5%', left: '5%', width: '90%', height: '90%',
                objectFit: 'cover', objectPosition: 'center',
                clipPath: `url(#${blobId})`,
              }}
            />
          ) : (
            <div style={{ position: 'absolute', top: '5%', left: '5%', width: '90%', height: '90%', clipPath: `url(#${blobId})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem', color: '#fff', opacity: 0.4 }}>👤</div>
          )}

          {/* Floating card 1 — top left */}
          <div style={{ position: 'absolute', top: '15%', left: '0%', background: '#fff', borderRadius: 14, padding: '0.75rem 1.25rem', boxShadow: '0 12px 30px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', gap: '0.75rem', zIndex: 2 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: accent, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.9rem' }}>📋</div>
            <div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: navy, lineHeight: 1 }}>{block.stat1_value || '2K+'}</div>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{block.stat1_label || 'Projects'}</div>
            </div>
          </div>

          {/* Floating card 2 — middle right */}
          <div style={{ position: 'absolute', top: '40%', right: '-2%', background: '#fff', borderRadius: 14, padding: '0.75rem 1.25rem', boxShadow: '0 12px 30px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', gap: '0.75rem', zIndex: 2 }}>
            <span style={{ color: '#fbbf24', fontSize: '1.1rem' }}>★</span>
            <div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: navy, lineHeight: 1 }}>{block.stat2_value || '4.8'}</div>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{block.stat2_label || 'Satisfaction'}</div>
            </div>
          </div>

          {/* Floating card 3 — bottom */}
          <div style={{ position: 'absolute', bottom: '8%', left: '15%', background: '#fff', borderRadius: 14, padding: '0.75rem 1.25rem', boxShadow: '0 12px 30px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', gap: '0.75rem', zIndex: 2 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: accent, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.9rem' }}>👤</div>
            <div>
              <div style={{ fontSize: '0.92rem', fontWeight: 800, color: navy, lineHeight: 1.1 }}>{block.stat3_value || 'Product Designer'}</div>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{block.stat3_label || '5 Years'}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── BREEZE — clean light bg, image with circular halo behind ───
export function HeroBreeze({ block, design }) {
  const accent = design?.accentColor || '#ec4899';
  const font = design?.fontFamily || 'Heebo';
  const baseFont = `'${font}', sans-serif`;
  const animClass = getButtonAnimClass(block.button_animation);
  const navy = '#0f172a';

  return (
    <section style={{ background: '#ffffff', padding: '80px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden', minHeight: 560 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>
        {/* Text side */}
        <div style={{ flex: '1 1 420px' }}>
          {block.badge && (
            <p style={{ fontSize: '1.05rem', color: '#64748b', marginBottom: '1rem', fontWeight: 500 }}>{block.badge}</p>
          )}
          <h1 style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.2rem)', fontWeight: 900, color: navy, lineHeight: 1.05, letterSpacing: '-0.03em', marginBottom: '1.5rem' }}>
            {block.title?.includes(' ') ? (
              <>
                {block.title.split(' ')[0]} <span style={{ color: accent }}>{block.title.split(' ')[1]}</span>
                {block.title.split(' ').length > 2 && <><br />{block.title.split(' ').slice(2).join(' ')}</>}
              </>
            ) : block.title}
          </h1>
          <p style={{ fontSize: '1.05rem', color: '#64748b', lineHeight: 1.7, marginBottom: '2.5rem', maxWidth: 460 }}>{block.subtitle}</p>
          {block.cta_primary && (
            <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}aa`, display: 'inline-block', background: accent, color: '#fff', borderRadius: 100, padding: '0.95rem 2.5rem', fontWeight: 700, fontSize: '1rem', textDecoration: 'none', boxShadow: `0 10px 28px ${accent}55` }}>
              {block.cta_primary}
            </a>
          )}
        </div>

        {/* Image side with circular halo */}
        <div style={{ flex: '1 1 420px', position: 'relative', minHeight: 480, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Halo circle */}
          <div style={{ position: 'absolute', width: '85%', aspectRatio: '1', borderRadius: '50%', background: `radial-gradient(circle, ${accent}33 0%, ${accent}11 60%, transparent 100%)`, top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />

          {/* Discount badge */}
          {block.cta_secondary && (
            <div style={{ position: 'absolute', top: '15%', left: '5%', background: `${accent}22`, borderRadius: 16, padding: '0.85rem 1.25rem', textAlign: 'center', zIndex: 2, border: `1px solid ${accent}44` }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 900, color: accent, lineHeight: 1 }}>{block.cta_secondary}</div>
              <div style={{ fontSize: '0.7rem', color: navy, marginTop: '0.2rem' }}>Special</div>
            </div>
          )}

          {/* User image inside circular frame */}
          {block.image ? (
            <img
              src={block.image}
              alt=""
              style={{
                width: '75%', aspectRatio: '1',
                borderRadius: '50%', objectFit: 'cover', objectPosition: 'center top',
                position: 'relative', zIndex: 1,
                boxShadow: '0 30px 60px rgba(0,0,0,0.15)',
              }}
            />
          ) : (
            <div style={{ width: '75%', aspectRatio: '1', borderRadius: '50%', background: `${accent}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem', color: accent, opacity: 0.5, position: 'relative', zIndex: 1 }}>👤</div>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── LOQO — dark space with glowing orb ───
export function HeroLoqo({ block, design }) {
  const accent = design?.accentColor || '#a855f7';
  const font = design?.fontFamily || 'Heebo';
  const baseFont = `'${font}', sans-serif`;
  const animClass = getButtonAnimClass(block.button_animation);

  return (
    <section style={{
      background: 'radial-gradient(ellipse at center, #1a0033 0%, #000000 80%)',
      padding: '80px 40px 100px',
      fontFamily: baseFont,
      position: 'relative',
      overflow: 'hidden',
      textAlign: 'center',
      minHeight: 700,
    }}>
      {/* Stars */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px), radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)', backgroundSize: '120px 120px, 80px 80px', backgroundPosition: '0 0, 40px 60px', pointerEvents: 'none', opacity: 0.6 }} />

      <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Glowing orb (image or default) */}
        <div style={{ position: 'relative', width: 280, height: 280, margin: '0 auto 3rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Outer glow */}
          <div style={{ position: 'absolute', inset: -40, borderRadius: '50%', background: `radial-gradient(circle, ${accent}66 0%, transparent 60%)`, filter: 'blur(40px)', animation: 'pulse-glow 3s ease-in-out infinite' }} />
          {/* Orbital ring */}
          <div style={{ position: 'absolute', inset: -10, borderRadius: '50%', border: `1px solid ${accent}44`, borderTopColor: `${accent}aa` }} />
          {/* Image or orb */}
          {block.image ? (
            <img
              src={block.image}
              alt=""
              style={{
                width: 220, height: 220, borderRadius: '50%',
                objectFit: 'cover', position: 'relative',
                boxShadow: `0 0 80px ${accent}aa, 0 0 40px ${accent}, inset 0 0 30px rgba(0,0,0,0.5)`,
                border: `2px solid ${accent}66`,
              }}
            />
          ) : (
            <div style={{
              width: 220, height: 220, borderRadius: '50%',
              background: `radial-gradient(circle at 35% 35%, #fff, ${accent} 40%, #4c1d95 100%)`,
              boxShadow: `0 0 80px ${accent}aa, 0 0 40px ${accent}, inset -30px -30px 60px rgba(0,0,0,0.6)`,
              position: 'relative',
            }} />
          )}
          {/* Sparkles */}
          <span style={{ position: 'absolute', top: '10%', right: '-5%', color: '#fff', fontSize: '1.5rem', textShadow: `0 0 10px ${accent}`, animation: 'pulse-glow 2s ease-in-out infinite' }}>✦</span>
          <span style={{ position: 'absolute', bottom: '15%', left: '-8%', color: '#fff', fontSize: '1.2rem', textShadow: `0 0 10px ${accent}`, animation: 'pulse-glow 2.5s ease-in-out infinite' }}>✦</span>
        </div>

        {block.badge && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#cbd5e1', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1.5rem', letterSpacing: '0.05em' }}>
            <span style={{ color: accent }}>✦</span> {block.badge} <span style={{ color: accent }}>✦</span>
          </div>
        )}
        <h1 style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4rem)', fontWeight: 700, color: '#fff', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '1.25rem' }}>
          {block.title}
        </h1>
        <p style={{ fontSize: '1.1rem', color: '#94a3b8', lineHeight: 1.7, marginBottom: '2.5rem', maxWidth: 540, margin: '0 auto 2.5rem' }}>{block.subtitle}</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {block.cta_primary && (
            <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}aa`, display: 'inline-block', background: '#1a0033', color: '#fff', border: `1px solid ${accent}88`, borderRadius: 100, padding: '0.85rem 2rem', fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none', boxShadow: `0 0 20px ${accent}55` }}>
              {block.cta_primary}
            </a>
          )}
          {block.cta_secondary && (
            <a href="#" className={animClass} style={{ display: 'inline-block', background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.3)', borderRadius: 100, padding: '0.85rem 2rem', fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none' }}>
              {block.cta_secondary}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
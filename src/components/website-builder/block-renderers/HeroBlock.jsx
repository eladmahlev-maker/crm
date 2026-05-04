import { useEffect } from 'react';
import { injectBlockAnimations } from './blockAnimations.jsx';
import { getButtonAnimClass } from './buttonAnimations';

export default function HeroBlock({ block, design, editing, onUpdate }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const animClass = getButtonAnimClass(block.button_animation);
  useEffect(() => { injectBlockAnimations(); }, []);

  const variants = {
    centered: (
      <section style={{
        background: `linear-gradient(135deg, ${design?.bgColor || '#050818'} 0%, ${design?.bgColor2 || '#1e1b4b'} 100%)`,
        padding: '100px 40px',
        textAlign: 'center',
        fontFamily: `'${font}', sans-serif`,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 50% 30%, ${accent}22 0%, transparent 60%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {block.badge && (
            <div style={{ display: 'inline-block', background: `${accent}22`, border: `1px solid ${accent}44`, borderRadius: 100, padding: '6px 18px', fontSize: '0.75rem', fontWeight: 700, color: accent, marginBottom: '1.5rem', letterSpacing: '0.06em' }}>
              {block.badge}
            </div>
          )}
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, color: design?.textColor || '#fff', marginBottom: '1.25rem', lineHeight: 1.1, letterSpacing: '-0.03em' }}>
            {block.title}
          </h1>
          <p style={{ fontSize: '1.15rem', color: (design?.textColor || '#fff') + 'bb', marginBottom: '2.5rem', lineHeight: 1.7, maxWidth: 580, margin: '0 auto 2.5rem' }}>
            {block.subtitle}
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {block.cta_primary && (
              <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}aa`, display: 'inline-block', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 14, padding: '0.9rem 2.5rem', fontWeight: 700, fontSize: '1rem', textDecoration: 'none', boxShadow: `0 8px 30px ${accent}44`, backgroundImage: block.button_animation === 'shimmer' ? `linear-gradient(90deg, ${accent}, ${accent}cc, ${accent}, ${accent}cc)` : undefined }}>
                {block.cta_primary}
              </a>
            )}
            {block.cta_secondary && (
              <a href="#" className={animClass} style={{ display: 'inline-block', background: 'rgba(255,255,255,0.08)', color: design?.textColor || '#fff', borderRadius: 14, padding: '0.9rem 2.5rem', fontWeight: 600, fontSize: '1rem', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.15)' }}>
                {block.cta_secondary}
              </a>
            )}
          </div>
        </div>
      </section>
    ),

    split: (
      <section style={{ background: '#fff', padding: '80px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', gap: '4rem', flexDirection: 'row' }}>
          <div style={{ flex: 1 }}>
            {block.badge && (
              <div style={{ display: 'inline-block', background: `${accent}15`, borderRadius: 100, padding: '5px 14px', fontSize: '0.75rem', fontWeight: 700, color: accent, marginBottom: '1.25rem' }}>
                {block.badge}
              </div>
            )}
            <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, color: '#0f172a', marginBottom: '1rem', lineHeight: 1.15, letterSpacing: '-0.025em' }}>
              {block.title}
            </h1>
            <p style={{ fontSize: '1.05rem', color: '#64748b', marginBottom: '2rem', lineHeight: 1.75 }}>{block.subtitle}</p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {block.cta_primary && (
                <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}aa`, display: 'inline-block', background: accent, color: '#fff', borderRadius: 12, padding: '0.8rem 2rem', fontWeight: 700, textDecoration: 'none', fontSize: '0.95rem' }}>
                  {block.cta_primary}
                </a>
              )}
              {block.cta_secondary && (
                <a href="#" className={animClass} style={{ display: 'inline-block', border: `2px solid ${accent}`, color: accent, borderRadius: 12, padding: '0.8rem 2rem', fontWeight: 600, textDecoration: 'none', fontSize: '0.95rem' }}>
                  {block.cta_secondary}
                </a>
              )}
            </div>
          </div>
          {block.image && (
            <div style={{ flex: 1 }}>
              <img src={block.image} alt="" style={{ width: '100%', borderRadius: 20, boxShadow: '0 30px 80px rgba(0,0,0,0.12)' }} />
            </div>
          )}
        </div>
      </section>
    ),

    dark: (
      <section style={{
        background: '#09090b',
        padding: '100px 40px',
        textAlign: 'center',
        fontFamily: `'${font}', sans-serif`,
        position: 'relative',
        overflow: 'hidden',
        borderBottom: `1px solid rgba(255,255,255,0.06)`,
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 50% 0%, ${accent}18 0%, transparent 55%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 760, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {block.badge && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 100, padding: '6px 16px', fontSize: '0.72rem', fontWeight: 700, color: '#e0e7ff', marginBottom: '1.5rem', letterSpacing: '0.07em', textTransform: 'uppercase', border: '1px solid rgba(255,255,255,0.1)' }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: accent, display: 'inline-block' }} />
              {block.badge}
            </div>
          )}
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', fontWeight: 900, color: '#f8fafc', marginBottom: '1.25rem', lineHeight: 1.08, letterSpacing: '-0.04em' }}>
            {block.title}
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#94a3b8', marginBottom: '2.5rem', lineHeight: 1.8, maxWidth: 560, margin: '0 auto 2.5rem' }}>{block.subtitle}</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {block.cta_primary && (
              <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}aa`, display: 'inline-block', background: `linear-gradient(135deg, ${accent}, ${accent}99)`, color: '#fff', borderRadius: 14, padding: '0.9rem 2.5rem', fontWeight: 700, fontSize: '1rem', textDecoration: 'none', boxShadow: `0 8px 32px ${accent}44` }}>
                {block.cta_primary}
              </a>
            )}
            {block.cta_secondary && (
              <a href="#" className={animClass} style={{ display: 'inline-block', background: 'rgba(255,255,255,0.06)', color: '#e2e8f0', borderRadius: 14, padding: '0.9rem 2.5rem', fontWeight: 600, fontSize: '1rem', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.1)' }}>
                {block.cta_secondary}
              </a>
            )}
          </div>
        </div>
      </section>
    ),

    video: (
      <section style={{ background: '#09090b', padding: '80px 40px', textAlign: 'center', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, color: '#f8fafc', marginBottom: '1rem', letterSpacing: '-0.03em' }}>{block.title}</h1>
          <p style={{ color: '#94a3b8', marginBottom: '2rem', fontSize: '1.05rem' }}>{block.subtitle}</p>
          {block.video_url ? (
            <div style={{ borderRadius: 20, overflow: 'hidden', aspectRatio: '16/9', boxShadow: '0 40px 100px rgba(0,0,0,0.5)' }}>
              <iframe src={block.video_url} width="100%" height="100%" frameBorder="0" allowFullScreen style={{ display: 'block' }} />
            </div>
          ) : (
            <div style={{ borderRadius: 20, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', aspectRatio: '16/9', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
              <div style={{ width: 70, height: 70, borderRadius: '50%', background: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem' }}>▶</div>
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>הוסף קישור לוידאו</p>
            </div>
          )}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem', flexWrap: 'wrap' }}>
            {block.cta_primary && <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}aa`, display: 'inline-block', background: accent, color: '#fff', borderRadius: 14, padding: '0.9rem 2.5rem', fontWeight: 700, textDecoration: 'none' }}>{block.cta_primary}</a>}
            {block.cta_secondary && <a href="#" className={animClass} style={{ display: 'inline-block', background: 'rgba(255,255,255,0.08)', color: '#e2e8f0', borderRadius: 14, padding: '0.9rem 2.5rem', fontWeight: 600, textDecoration: 'none', border: '1px solid rgba(255,255,255,0.1)' }}>{block.cta_secondary}</a>}
          </div>
        </div>
      </section>
    ),
  };

  return variants[block.variant] || variants.centered;
}
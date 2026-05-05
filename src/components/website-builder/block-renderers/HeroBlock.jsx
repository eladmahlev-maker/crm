import { useEffect } from 'react';
import { injectBlockAnimations } from './blockAnimations.jsx';
import { getButtonAnimClass } from './buttonAnimations';
import { HeroLuxe, HeroBreeze, HeroLoqo } from './HeroVariantsExtra';
import { resolveTypography, ensureFontLoaded } from '@/lib/typography';

export default function HeroBlock({ block, design, editing, onUpdate }) {
  const accent = design?.accentColor || '#6366f1';
  const typo = resolveTypography(design, block);
  const font = typo.font;
  const animClass = getButtonAnimClass(block.button_animation);
  useEffect(() => { injectBlockAnimations(); ensureFontLoaded(font); }, [font]);

  // Wrapper styles applied to <section> so all descendants inherit:
  // - font-family
  // - --wb-scale (scale factor for em-based sizing)
  // - --wb-heading-weight / --wb-body-weight
  const typoWrap = {
    fontFamily: typo.baseFont,
    fontSize: `${typo.scaleFactor}em`,
    '--wb-heading-weight': typo.headingWeight,
    '--wb-body-weight': typo.bodyWeight,
  };
  const baseFont = typo.baseFont;

  // ─── Premium image-based variants ───
  if (block.variant === 'luxe')   return <HeroLuxe   block={block} design={design} />;
  if (block.variant === 'breeze') return <HeroBreeze block={block} design={design} />;
  if (block.variant === 'loqo')   return <HeroLoqo   block={block} design={design} />;

  // ─── 1. CENTERED — gradient soft, classic centered layout ───
  if (block.variant === 'centered') {
    return (
      <section style={{
        background: `linear-gradient(135deg, ${design?.bgColor || '#050818'} 0%, ${design?.bgColor2 || '#1e1b4b'} 100%)`,
        padding: '110px 40px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        ...typoWrap,
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 50% 30%, ${accent}33 0%, transparent 60%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {block.badge && (
            <div style={{ display: 'inline-block', background: `${accent}22`, border: `1px solid ${accent}44`, borderRadius: 100, padding: '6px 18px', fontSize: '0.75rem', fontWeight: 700, color: accent, marginBottom: '1.5rem', letterSpacing: '0.06em' }}>
              {block.badge}
            </div>
          )}
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: typo.headingWeight, color: design?.textColor || '#fff', marginBottom: '1.25rem', lineHeight: 1.1, letterSpacing: '-0.03em' }}>{block.title}</h1>
          <p style={{ fontSize: '1.15rem', fontWeight: typo.bodyWeight, color: (design?.textColor || '#fff') + 'bb', marginBottom: '2.5rem', lineHeight: 1.7, maxWidth: 580, margin: '0 auto 2.5rem' }}>{block.subtitle}</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {block.cta_primary && <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}aa`, display: 'inline-block', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 14, padding: '0.9rem 2.5rem', fontWeight: 700, fontSize: '1rem', textDecoration: 'none', boxShadow: `0 8px 30px ${accent}44` }}>{block.cta_primary}</a>}
            {block.cta_secondary && <a href="#" className={animClass} style={{ display: 'inline-block', background: 'rgba(255,255,255,0.08)', color: design?.textColor || '#fff', borderRadius: 14, padding: '0.9rem 2.5rem', fontWeight: 600, fontSize: '1rem', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.15)' }}>{block.cta_secondary}</a>}
          </div>
        </div>
      </section>
    );
  }

  // ─── 2. SPLIT — light bg, image right, text left ───
  if (block.variant === 'split') {
    return (
      <section style={{ background: '#ffffff', padding: '90px 40px', ...typoWrap }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 400px' }}>
            {block.badge && <div style={{ display: 'inline-block', background: `${accent}15`, borderRadius: 100, padding: '5px 14px', fontSize: '0.75rem', fontWeight: 700, color: accent, marginBottom: '1.25rem' }}>{block.badge}</div>}
            <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: typo.headingWeight, color: '#0f172a', marginBottom: '1rem', lineHeight: 1.15, letterSpacing: '-0.025em' }}>{block.title}</h1>
            <p style={{ fontSize: '1.05rem', fontWeight: typo.bodyWeight, color: '#64748b', marginBottom: '2rem', lineHeight: 1.75 }}>{block.subtitle}</p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {block.cta_primary && <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}aa`, display: 'inline-block', background: accent, color: '#fff', borderRadius: 12, padding: '0.8rem 2rem', fontWeight: 700, textDecoration: 'none', fontSize: '0.95rem' }}>{block.cta_primary}</a>}
              {block.cta_secondary && <a href="#" className={animClass} style={{ display: 'inline-block', border: `2px solid ${accent}`, color: accent, borderRadius: 12, padding: '0.8rem 2rem', fontWeight: 600, textDecoration: 'none', fontSize: '0.95rem' }}>{block.cta_secondary}</a>}
            </div>
          </div>
          {block.image && <div style={{ flex: '1 1 400px' }}><img src={block.image} alt="" style={{ width: '100%', borderRadius: 20, boxShadow: '0 30px 80px rgba(0,0,0,0.12)' }} /></div>}
        </div>
      </section>
    );
  }

  // ─── 3. DARK — pure black, minimal noise, large heading ───
  if (block.variant === 'dark') {
    return (
      <section style={{ background: '#000', padding: '120px 40px', textAlign: 'center', position: 'relative', overflow: 'hidden', borderBottom: '1px solid rgba(255,255,255,0.06)', ...typoWrap }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.08) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '60px 60px', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 760, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {block.badge && <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 100, padding: '6px 16px', fontSize: '0.72rem', fontWeight: 700, color: '#e0e7ff', marginBottom: '1.5rem', letterSpacing: '0.07em', textTransform: 'uppercase', border: '1px solid rgba(255,255,255,0.1)' }}><span style={{ width: 5, height: 5, borderRadius: '50%', background: accent, display: 'inline-block', boxShadow: `0 0 8px ${accent}` }} />{block.badge}</div>}
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: typo.headingWeight, color: '#fff', marginBottom: '1.25rem', lineHeight: 1.05, letterSpacing: '-0.04em' }}>{block.title}</h1>
          <p style={{ fontSize: '1.1rem', fontWeight: typo.bodyWeight, color: '#94a3b8', marginBottom: '2.5rem', lineHeight: 1.8, maxWidth: 560, margin: '0 auto 2.5rem' }}>{block.subtitle}</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {block.cta_primary && <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}aa`, display: 'inline-block', background: '#fff', color: '#000', borderRadius: 14, padding: '0.9rem 2.5rem', fontWeight: 700, fontSize: '1rem', textDecoration: 'none' }}>{block.cta_primary}</a>}
            {block.cta_secondary && <a href="#" className={animClass} style={{ display: 'inline-block', background: 'transparent', color: '#e2e8f0', borderRadius: 14, padding: '0.9rem 2.5rem', fontWeight: 600, fontSize: '1rem', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.2)' }}>{block.cta_secondary}</a>}
          </div>
        </div>
      </section>
    );
  }

  // ─── 4. VIDEO — large video frame center stage ───
  if (block.variant === 'video') {
    return (
      <section style={{ background: '#09090b', padding: '80px 40px', textAlign: 'center', ...typoWrap }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: typo.headingWeight, color: '#f8fafc', marginBottom: '1rem', letterSpacing: '-0.03em' }}>{block.title}</h1>
          <p style={{ color: '#94a3b8', marginBottom: '2rem', fontSize: '1.05rem', fontWeight: typo.bodyWeight }}>{block.subtitle}</p>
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
    );
  }

  // ─── 5. GLASS — frosted glass card on colorful gradient ───
  if (block.variant === 'glass') {
    return (
      <section style={{
        background: `linear-gradient(135deg, ${accent} 0%, #ec4899 50%, #f59e0b 100%)`,
        padding: '120px 40px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        ...typoWrap,
      }}>
        <div style={{ position: 'absolute', top: '-15%', left: '-10%', width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', filter: 'blur(80px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-15%', right: '-10%', width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', filter: 'blur(80px)', pointerEvents: 'none' }} />
        <div style={{
          maxWidth: 760, margin: '0 auto', position: 'relative', zIndex: 1,
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: 28,
          padding: '4rem 3rem',
          boxShadow: '0 30px 80px rgba(0,0,0,0.2)',
        }}>
          {block.badge && <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.25)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.4)', borderRadius: 100, padding: '6px 18px', fontSize: '0.75rem', fontWeight: 700, color: '#fff', marginBottom: '1.5rem', letterSpacing: '0.06em' }}>{block.badge}</div>}
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: typo.headingWeight, color: '#fff', marginBottom: '1.25rem', lineHeight: 1.1, letterSpacing: '-0.03em', textShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>{block.title}</h1>
          <p style={{ fontSize: '1.15rem', fontWeight: typo.bodyWeight, color: 'rgba(255,255,255,0.9)', marginBottom: '2.5rem', lineHeight: 1.7 }}>{block.subtitle}</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {block.cta_primary && <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': '#ffffff80', display: 'inline-block', background: '#fff', color: accent, borderRadius: 14, padding: '0.9rem 2.5rem', fontWeight: 800, fontSize: '1rem', textDecoration: 'none', boxShadow: '0 8px 30px rgba(0,0,0,0.15)' }}>{block.cta_primary}</a>}
            {block.cta_secondary && <a href="#" className={animClass} style={{ display: 'inline-block', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', color: '#fff', borderRadius: 14, padding: '0.9rem 2.5rem', fontWeight: 600, fontSize: '1rem', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.3)' }}>{block.cta_secondary}</a>}
          </div>
        </div>
      </section>
    );
  }

  // ─── 6. GRADIENT_MESH — vibrant mesh gradient with floating orbs ───
  if (block.variant === 'gradient_mesh') {
    return (
      <section style={{
        background: '#0a0118',
        padding: '130px 40px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        ...typoWrap,
      }}>
        <div style={{ position: 'absolute', top: '10%', left: '15%', width: 500, height: 500, borderRadius: '50%', background: `radial-gradient(circle, ${accent} 0%, transparent 60%)`, filter: 'blur(70px)', opacity: 0.6, pointerEvents: 'none', animation: 'float-orb 8s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', top: '40%', right: '10%', width: 450, height: 450, borderRadius: '50%', background: 'radial-gradient(circle, #ec4899 0%, transparent 60%)', filter: 'blur(70px)', opacity: 0.5, pointerEvents: 'none', animation: 'float-orb 10s ease-in-out infinite reverse' }} />
        <div style={{ position: 'absolute', bottom: '5%', left: '40%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, #06b6d4 0%, transparent 60%)', filter: 'blur(70px)', opacity: 0.4, pointerEvents: 'none', animation: 'float-orb 12s ease-in-out infinite' }} />
        <div style={{ maxWidth: 850, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {block.badge && <div style={{ display: 'inline-block', background: `linear-gradient(135deg, ${accent}, #ec4899)`, borderRadius: 100, padding: '7px 22px', fontSize: '0.78rem', fontWeight: 800, color: '#fff', marginBottom: '1.75rem', letterSpacing: '0.04em', boxShadow: `0 8px 24px ${accent}66` }}>{block.badge}</div>}
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: typo.headingWeight, color: '#fff', marginBottom: '1.5rem', lineHeight: 1.05, letterSpacing: '-0.04em' }}>
            <span style={{ background: `linear-gradient(135deg, #fff 0%, ${accent} 50%, #ec4899 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{block.title}</span>
          </h1>
          <p style={{ fontSize: '1.2rem', fontWeight: typo.bodyWeight, color: '#cbd5e1', marginBottom: '2.5rem', lineHeight: 1.7, maxWidth: 600, margin: '0 auto 2.5rem' }}>{block.subtitle}</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {block.cta_primary && <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}aa`, display: 'inline-block', background: `linear-gradient(135deg, ${accent}, #ec4899)`, color: '#fff', borderRadius: 100, padding: '1rem 2.75rem', fontWeight: 800, fontSize: '1.05rem', textDecoration: 'none', boxShadow: `0 12px 40px ${accent}66` }}>{block.cta_primary}</a>}
            {block.cta_secondary && <a href="#" className={animClass} style={{ display: 'inline-block', background: 'rgba(255,255,255,0.05)', color: '#fff', borderRadius: 100, padding: '1rem 2.75rem', fontWeight: 600, fontSize: '1.05rem', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.15)' }}>{block.cta_secondary}</a>}
          </div>
        </div>
      </section>
    );
  }

  // ─── 7. MINIMAL — pure white, super clean, tons of whitespace ───
  if (block.variant === 'minimal') {
    return (
      <section style={{ background: '#fff', padding: '160px 40px', textAlign: 'center', ...typoWrap }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          {block.badge && <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '2rem' }}>— {block.badge} —</div>}
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: Math.max(300, typo.headingWeight - 400), color: '#0f172a', marginBottom: '2rem', lineHeight: 1.1, letterSpacing: '-0.04em' }}>{block.title}</h1>
          <div style={{ width: 60, height: 2, background: '#0f172a', margin: '0 auto 2rem' }} />
          <p style={{ fontSize: '1.1rem', color: '#64748b', marginBottom: '3rem', lineHeight: 1.8, fontWeight: Math.max(300, typo.bodyWeight - 100) }}>{block.subtitle}</p>
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
            {block.cta_primary && <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': '#0f172a80', display: 'inline-block', background: '#0f172a', color: '#fff', borderRadius: 0, padding: '1rem 3rem', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{block.cta_primary}</a>}
            {block.cta_secondary && <a href="#" className={animClass} style={{ display: 'inline-block', color: '#0f172a', textDecoration: 'underline', textUnderlineOffset: 4, fontWeight: 500, fontSize: '0.9rem', letterSpacing: '0.05em' }}>{block.cta_secondary} →</a>}
          </div>
        </div>
      </section>
    );
  }

  // ─── 8. IMAGE_OVERLAY — full bg image with dark overlay ───
  if (block.variant === 'image_overlay') {
    return (
      <section style={{
        backgroundImage: block.image ? `url(${block.image})` : 'linear-gradient(135deg, #1e293b, #0f172a)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '160px 40px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        ...typoWrap,
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%)' }} />
        <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {block.badge && <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', borderRadius: 100, padding: '6px 18px', fontSize: '0.75rem', fontWeight: 700, color: '#fff', marginBottom: '1.5rem', border: '1px solid rgba(255,255,255,0.25)' }}>{block.badge}</div>}
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: typo.headingWeight, color: '#fff', marginBottom: '1.5rem', lineHeight: 1.05, letterSpacing: '-0.03em', textShadow: '0 4px 30px rgba(0,0,0,0.5)' }}>{block.title}</h1>
          <p style={{ fontSize: '1.2rem', fontWeight: typo.bodyWeight, color: 'rgba(255,255,255,0.9)', marginBottom: '3rem', lineHeight: 1.7, maxWidth: 600, margin: '0 auto 3rem', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>{block.subtitle}</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {block.cta_primary && <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}aa`, display: 'inline-block', background: accent, color: '#fff', borderRadius: 8, padding: '1rem 2.75rem', fontWeight: 700, fontSize: '1rem', textDecoration: 'none', boxShadow: `0 8px 32px ${accent}66` }}>{block.cta_primary}</a>}
            {block.cta_secondary && <a href="#" className={animClass} style={{ display: 'inline-block', background: 'transparent', color: '#fff', borderRadius: 8, padding: '1rem 2.75rem', fontWeight: 600, fontSize: '1rem', textDecoration: 'none', border: '2px solid #fff' }}>{block.cta_secondary}</a>}
          </div>
        </div>
      </section>
    );
  }

  // ─── 9. SPLIT_DARK — dark bg, image with glow on the right ───
  if (block.variant === 'split_dark') {
    return (
      <section style={{ background: '#09090b', padding: '90px 40px', position: 'relative', overflow: 'hidden', ...typoWrap }}>
        <div style={{ position: 'absolute', top: '20%', right: '-5%', width: 500, height: 500, borderRadius: '50%', background: `radial-gradient(circle, ${accent}40 0%, transparent 60%)`, filter: 'blur(80px)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', gap: '5rem', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
          <div style={{ flex: '1 1 400px' }}>
            {block.badge && <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: `${accent}22`, border: `1px solid ${accent}55`, borderRadius: 100, padding: '6px 16px', fontSize: '0.72rem', fontWeight: 700, color: accent, marginBottom: '1.5rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}><span style={{ width: 5, height: 5, borderRadius: '50%', background: accent, boxShadow: `0 0 8px ${accent}` }} />{block.badge}</div>}
            <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: typo.headingWeight, color: '#fff', marginBottom: '1.25rem', lineHeight: 1.1, letterSpacing: '-0.03em' }}>{block.title}</h1>
            <p style={{ fontSize: '1.1rem', fontWeight: typo.bodyWeight, color: '#94a3b8', marginBottom: '2rem', lineHeight: 1.75 }}>{block.subtitle}</p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {block.cta_primary && <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}aa`, display: 'inline-block', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 12, padding: '0.9rem 2.25rem', fontWeight: 700, textDecoration: 'none', fontSize: '0.95rem', boxShadow: `0 8px 30px ${accent}55` }}>{block.cta_primary}</a>}
              {block.cta_secondary && <a href="#" className={animClass} style={{ display: 'inline-block', background: 'rgba(255,255,255,0.06)', color: '#e2e8f0', borderRadius: 12, padding: '0.9rem 2.25rem', fontWeight: 600, textDecoration: 'none', fontSize: '0.95rem', border: '1px solid rgba(255,255,255,0.1)' }}>{block.cta_secondary}</a>}
            </div>
          </div>
          {block.image && (
            <div style={{ flex: '1 1 400px', position: 'relative' }}>
              <div style={{ position: 'absolute', inset: -20, background: `linear-gradient(135deg, ${accent}, transparent)`, borderRadius: 30, filter: 'blur(30px)', opacity: 0.5 }} />
              <img src={block.image} alt="" style={{ position: 'relative', width: '100%', borderRadius: 20, boxShadow: '0 40px 100px rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)' }} />
            </div>
          )}
        </div>
      </section>
    );
  }

  // ─── 10. ANIMATED — multi-layered animated orbs, big bold typography ───
  if (block.variant === 'animated') {
    return (
      <section style={{
        background: 'radial-gradient(ellipse at top, #1e1b4b 0%, #0a0118 70%)',
        padding: '140px 40px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        ...typoWrap,
      }}>
        {/* Animated orbs */}
        <div style={{ position: 'absolute', top: '5%', left: '5%', width: 350, height: 350, borderRadius: '50%', background: `radial-gradient(circle, ${accent}88 0%, transparent 70%)`, filter: 'blur(60px)', pointerEvents: 'none', animation: 'float-orb 7s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', top: '60%', right: '8%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, #ec489988 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none', animation: 'float-orb 9s ease-in-out infinite reverse' }} />
        <div style={{ position: 'absolute', top: '30%', right: '30%', width: 250, height: 250, borderRadius: '50%', background: 'radial-gradient(circle, #06b6d488 0%, transparent 70%)', filter: 'blur(50px)', pointerEvents: 'none', animation: 'float-orb 11s ease-in-out infinite' }} />
        {/* Grid overlay */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '80px 80px', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {block.badge && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 100, padding: '8px 22px', fontSize: '0.8rem', fontWeight: 700, color: '#fff', marginBottom: '2rem', letterSpacing: '0.05em' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: accent, boxShadow: `0 0 12px ${accent}`, animation: 'pulse-glow 2s ease-in-out infinite' }} />
              {block.badge}
            </div>
          )}
          <h1 style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', fontWeight: typo.headingWeight, marginBottom: '1.5rem', lineHeight: 1.0, letterSpacing: '-0.05em' }}>
            <span style={{ background: `linear-gradient(135deg, #fff 0%, #fff 40%, ${accent} 70%, #ec4899 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'inline-block' }}>{block.title}</span>
          </h1>
          <p style={{ fontSize: '1.25rem', fontWeight: typo.bodyWeight, color: '#cbd5e1', marginBottom: '3rem', lineHeight: 1.7, maxWidth: 650, margin: '0 auto 3rem' }}>{block.subtitle}</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {block.cta_primary && <a href="#lead-form" className={animClass} style={{ '--wb-btn-glow': `${accent}cc`, display: 'inline-block', background: `linear-gradient(135deg, ${accent} 0%, #ec4899 100%)`, color: '#fff', borderRadius: 16, padding: '1.1rem 3rem', fontWeight: 800, fontSize: '1.1rem', textDecoration: 'none', boxShadow: `0 16px 50px ${accent}77, 0 0 0 1px rgba(255,255,255,0.1) inset` }}>{block.cta_primary}</a>}
            {block.cta_secondary && <a href="#" className={animClass} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', color: '#fff', borderRadius: 16, padding: '1.1rem 3rem', fontWeight: 600, fontSize: '1.05rem', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.15)' }}>▶ {block.cta_secondary}</a>}
          </div>
        </div>
      </section>
    );
  }

  // Fallback to centered
  return (
    <section style={{
      background: `linear-gradient(135deg, ${design?.bgColor || '#050818'} 0%, ${design?.bgColor2 || '#1e1b4b'} 100%)`,
      padding: '110px 40px', textAlign: 'center', ...typoWrap,
    }}>
      <h1 style={{ fontSize: '3rem', fontWeight: typo.headingWeight, color: '#fff', marginBottom: '1rem' }}>{block.title}</h1>
      <p style={{ color: '#cbd5e1', marginBottom: '2rem', fontWeight: typo.bodyWeight }}>{block.subtitle}</p>
    </section>
  );
}
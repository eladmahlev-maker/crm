import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Wand2, Loader2, Globe } from 'lucide-react';

// ─── Hero Section ───────────────────────────────────────────────────────────
function HeroSection({ page, design, heroBg, accent, heroText, font, headingSize, fontWeight, radius, btnCss }) {
  return (
    <section style={{
      background: heroBg,
      color: heroText,
      padding: '120px 40px 100px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Mesh gradient noise overlay */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 15% 25%, ${accent}22 0%, transparent 55%), radial-gradient(ellipse at 85% 75%, ${accent}11 0%, transparent 50%)`, pointerEvents: 'none' }} />
      {/* Floating orbs */}
      <div style={{ position: 'absolute', top: -160, right: -160, width: 520, height: 520, borderRadius: '50%', background: `radial-gradient(circle, ${accent}18 0%, transparent 70%)`, pointerEvents: 'none', filter: 'blur(40px)' }} />
      <div style={{ position: 'absolute', bottom: -100, left: -100, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)', pointerEvents: 'none', filter: 'blur(30px)' }} />
      {/* Subtle grid */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '60px 60px', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 820, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {design.logoUrl && (
          <div style={{ marginBottom: '2.5rem' }}>
            <img src={design.logoUrl} alt="לוגו" style={{ height: '68px', maxWidth: '240px', objectFit: 'contain', display: 'inline-block', filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.3))' }} />
          </div>
        )}

        {/* Glassmorphism badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.18)',
          borderRadius: '100px', padding: '7px 20px',
          fontSize: '0.76rem', fontWeight: 700, color: heroText,
          marginBottom: '2rem', letterSpacing: '0.06em', textTransform: 'uppercase',
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: accent, display: 'inline-block', boxShadow: `0 0 8px ${accent}` }} />
          {page.cta_text ? 'הצעה מיוחדת מחכה לך' : 'גלה את ההבדל'}
        </div>

        {page.headline && (
          <h1 style={{
            fontSize: headingSize,
            fontWeight,
            color: heroText,
            marginBottom: '1.5rem',
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
            textShadow: '0 4px 60px rgba(0,0,0,0.4)',
          }}>
            {page.headline}
          </h1>
        )}

        {page.subheadline && (
          <p style={{
            fontSize: '1.2rem',
            color: heroText + 'bb',
            marginBottom: '3.5rem',
            lineHeight: 1.8,
            maxWidth: 640,
            margin: '0 auto 3.5rem',
            fontWeight: 400,
          }}>
            {page.subheadline}
          </p>
        )}

        {/* CTA */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}>
          <a
            href="#lead-form"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '12px',
              ...btnCss,
              borderRadius: radius,
              padding: '1.15rem 3.5rem',
              fontSize: '1.1rem',
              fontWeight: 800,
              cursor: 'pointer',
              textDecoration: 'none',
              fontFamily: `'${font}', sans-serif`,
              boxShadow: `0 0 0 1px ${accent}40, 0 12px 50px ${accent}55, 0 2px 0 rgba(255,255,255,0.12) inset`,
              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
              letterSpacing: '0.01em',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
              e.currentTarget.style.boxShadow = `0 0 0 1px ${accent}60, 0 20px 60px ${accent}77`;
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = `0 0 0 1px ${accent}40, 0 12px 50px ${accent}55, 0 2px 0 rgba(255,255,255,0.12) inset`;
            }}
          >
            {page.cta_text || 'השאר פרטים עכשיו'}
            <span style={{ fontSize: '1.1rem', transition: 'transform 0.2s' }}>←</span>
          </a>

          {/* Trust indicators */}
          <div style={{ display: 'flex', gap: '1.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {['✓ ללא עלות', '✓ מענה תוך 24 שעות', '✓ ייעוץ אישי'].map((t, i) => (
              <span key={i} style={{ fontSize: '0.8rem', color: heroText + '88', fontWeight: 600, letterSpacing: '0.03em' }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Stats Section ──────────────────────────────────────────────────────────
function StatsSection({ block, accent }) {
  return (
    <section style={{ background: `linear-gradient(135deg, ${accent} 0%, ${accent}dd 100%)`, padding: '80px 40px', position: 'relative', overflow: 'hidden' }}>
      {/* Animated gradient orbs */}
      <div style={{ position: 'absolute', top: '-50%', left: '10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)', filter: 'blur(40px)', animation: 'float-orb 8s ease-in-out infinite' }} />
      <div style={{ position: 'absolute', bottom: '-40%', right: '15%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)', filter: 'blur(40px)', animation: 'float-orb 10s ease-in-out infinite reverse' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 50% 120%, rgba(255,255,255,0.1) 0%, transparent 60%)', pointerEvents: 'none' }} />
      {/* Animated shimmer line */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)', animation: 'shimmer-line 3s linear infinite' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)', animation: 'shimmer-line 4s linear infinite reverse' }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem', position: 'relative', zIndex: 1 }}>
        {(block.items || []).map((item, i) => (
          <div key={i} style={{
            flex: '1 1 200px', maxWidth: 260,
            textAlign: 'center', color: '#fff',
            padding: '2rem 1.5rem',
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
            borderRadius: '20px',
            border: '1px solid rgba(255,255,255,0.18)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.2)',
            transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
            animation: `stat-fade-in 0.6s ease-out ${i * 0.1}s both`,
            cursor: 'default',
            position: 'relative',
            overflow: 'hidden',
          }}
            onMouseOver={e => {
              e.currentTarget.style.transform = 'translateY(-8px) scale(1.03)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.14)';
              e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.3)';
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.2)';
            }}
          >
            {/* Inner glow */}
            <div style={{ position: 'absolute', top: '-50%', left: '50%', transform: 'translateX(-50%)', width: '120%', height: '100%', background: 'radial-gradient(ellipse, rgba(255,255,255,0.15) 0%, transparent 60%)', pointerEvents: 'none' }} />
            <div style={{ fontSize: '3.5rem', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.04em', textShadow: '0 4px 30px rgba(0,0,0,0.3), 0 0 40px rgba(255,255,255,0.2)', position: 'relative', zIndex: 1 }}>{item.value}</div>
            <div style={{ fontSize: '0.78rem', marginTop: '0.75rem', opacity: 0.9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', position: 'relative', zIndex: 1 }}>{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Features Section ───────────────────────────────────────────────────────
function FeaturesSection({ block, accent, darkText, lightBg, radius, isEven }) {
  const iconMap = { check: '✓', star: '★', arrow: '→', fire: '🔥', diamond: '◆', shield: '⊕', zap: '⚡' };
  return (
    <section style={{ background: isEven ? '#fff' : lightBg, padding: '112px 40px' }}>
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        {block.title && (
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: darkText, letterSpacing: '-0.03em', lineHeight: 1.1 }}>{block.title}</h2>
            <div style={{ width: 56, height: 3, borderRadius: 2, background: `linear-gradient(90deg, ${accent}, ${accent}88)`, margin: '1.25rem auto 0' }} />
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.75rem' }}>
          {(block.items || []).map((item, i) => {
            const align = item.align || 'right';
            const textAlign = align === 'center' ? 'center' : align === 'left' ? 'left' : 'right';
            const iconAlign = align === 'center' ? 'center' : align === 'left' ? 'flex-start' : 'flex-end';
            return (
              <div key={i} className="feature-card" style={{
                background: '#fff',
                borderRadius: radius,
                padding: '2.25rem',
                boxShadow: '0 1px 2px rgba(0,0,0,0.02), 0 8px 40px rgba(0,0,0,0.06)',
                border: '1px solid rgba(0,0,0,0.05)',
                transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                position: 'relative',
                overflow: 'hidden',
                textAlign,
                animation: `card-fade-in 0.5s ease-out ${i * 0.08}s both`,
              }}
                onMouseOver={e => {
                  e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
                  e.currentTarget.style.boxShadow = `0 1px 2px rgba(0,0,0,0.02), 0 30px 70px rgba(0,0,0,0.12), 0 0 0 1px ${accent}40, 0 0 50px ${accent}22`;
                  const icon = e.currentTarget.querySelector('.feature-icon');
                  if (icon) { icon.style.transform = 'scale(1.15) rotate(-8deg)'; icon.style.boxShadow = `0 12px 32px ${accent}66`; }
                  const bar = e.currentTarget.querySelector('.feature-bar');
                  if (bar) bar.style.height = '5px';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.02), 0 8px 40px rgba(0,0,0,0.06)';
                  const icon = e.currentTarget.querySelector('.feature-icon');
                  if (icon) { icon.style.transform = 'scale(1) rotate(0deg)'; icon.style.boxShadow = `0 4px 16px ${accent}18`; }
                  const bar = e.currentTarget.querySelector('.feature-bar');
                  if (bar) bar.style.height = '3px';
                }}
              >
                {/* Animated gradient top border */}
                <div className="feature-bar" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, ${accent} 0%, ${accent}88 50%, ${accent} 100%)`, backgroundSize: '200% 100%', animation: 'shimmer-bar 3s linear infinite', transition: 'height 0.3s ease' }} />
                {/* Subtle corner glow */}
                <div style={{ position: 'absolute', top: -40, right: -40, width: 120, height: 120, borderRadius: '50%', background: `radial-gradient(circle, ${accent}15 0%, transparent 70%)`, pointerEvents: 'none' }} />
                <div style={{ display: 'flex', justifyContent: iconAlign, marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
                  {item.imageUrl ? (
                    <img className="feature-icon" src={item.imageUrl} alt={item.title} style={{ width: 56, height: 56, borderRadius: 14, objectFit: 'cover', boxShadow: `0 8px 24px ${accent}33`, transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)' }} />
                  ) : (
                    <div className="feature-icon" style={{
                      width: 56, height: 56, borderRadius: 16,
                      background: `linear-gradient(135deg, ${accent}25, ${accent}08)`,
                      border: `1.5px solid ${accent}30`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.6rem', color: accent, fontWeight: 900,
                      boxShadow: `0 4px 16px ${accent}18`,
                      transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    }}>
                      {iconMap[item.icon] || '✓'}
                    </div>
                  )}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: darkText, marginBottom: '0.75rem', letterSpacing: '-0.01em', lineHeight: 1.3, position: 'relative', zIndex: 1 }}>{item.title}</h3>
                {item.desc && <p style={{ fontSize: '0.92rem', color: '#64748b', lineHeight: 1.7, margin: 0, position: 'relative', zIndex: 1 }}>{item.desc}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Bullet Section ─────────────────────────────────────────────────────────
function BulletSection({ block, accent, darkText, lightBg, radius, isEven }) {
  const iconMap = { check: '✓', star: '★', arrow: '→', fire: '🔥', diamond: '◆' };
  return (
    <section style={{ background: isEven ? '#fff' : lightBg, padding: '112px 40px' }}>
      <div style={{ maxWidth: 840, margin: '0 auto' }}>
        {block.title && (
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, letterSpacing: '-0.03em', lineHeight: 1.15 }}>{block.title}</h2>
            <div style={{ width: 56, height: 3, borderRadius: 2, background: `linear-gradient(90deg, ${accent}, ${accent}55)`, margin: '1.25rem auto 0' }} />
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          {(block.items || '').split('\n').filter(Boolean).map((item, i) => (
            <div key={i} className="bullet-item" style={{
              display: 'flex', alignItems: 'center', gap: '1rem',
              padding: '1.15rem 1.5rem',
              background: '#fff',
              borderRadius: '14px',
              border: '1px solid rgba(0,0,0,0.05)',
              boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
              transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
              animation: `bullet-fade-in 0.5s ease-out ${i * 0.06}s both`,
              position: 'relative',
              overflow: 'hidden',
            }}
              onMouseOver={e => {
                e.currentTarget.style.transform = 'translateY(-4px) translateX(-4px)';
                e.currentTarget.style.boxShadow = `0 12px 32px rgba(0,0,0,0.1), 0 0 0 1.5px ${accent}40, 0 0 24px ${accent}22`;
                e.currentTarget.style.background = `linear-gradient(135deg, #fff 0%, ${accent}06 100%)`;
                const icon = e.currentTarget.querySelector('.bullet-icon');
                if (icon) { icon.style.transform = 'scale(1.2) rotate(360deg)'; icon.style.background = `linear-gradient(135deg, ${accent}, ${accent}cc)`; icon.style.color = '#fff'; }
              }}
              onMouseOut={e => {
                e.currentTarget.style.transform = 'translateY(0) translateX(0)';
                e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)';
                e.currentTarget.style.background = '#fff';
                const icon = e.currentTarget.querySelector('.bullet-icon');
                if (icon) { icon.style.transform = 'scale(1) rotate(0deg)'; icon.style.background = `linear-gradient(135deg, ${accent}20, ${accent}08)`; icon.style.color = accent; }
              }}
            >
              <div className="bullet-icon" style={{
                width: 38, height: 38, borderRadius: '50%',
                background: `linear-gradient(135deg, ${accent}20, ${accent}08)`,
                border: `1.5px solid ${accent}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, color: accent, fontWeight: 900, fontSize: '0.95rem',
                transition: 'all 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}>
                {iconMap[block.icon || 'check']}
              </div>
              <span style={{ fontSize: '0.95rem', color: darkText, lineHeight: 1.5, fontWeight: 500, position: 'relative', zIndex: 1 }}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonial Section ─────────────────────────────────────────────────────
function TestimonialSection({ block, accent, darkText }) {
  return (
    <section style={{ background: darkText, padding: '120px 40px', position: 'relative', overflow: 'hidden' }}>
      {/* Animated floating orbs */}
      <div style={{ position: 'absolute', top: '10%', left: '8%', width: 320, height: 320, borderRadius: '50%', background: `radial-gradient(circle, ${accent}25 0%, transparent 70%)`, filter: 'blur(50px)', animation: 'float-orb 9s ease-in-out infinite', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '5%', right: '5%', width: 380, height: 380, borderRadius: '50%', background: `radial-gradient(circle, ${accent}18 0%, transparent 70%)`, filter: 'blur(60px)', animation: 'float-orb 11s ease-in-out infinite reverse', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 200, height: 200, borderRadius: '50%', background: `radial-gradient(circle, ${accent}10 0%, transparent 70%)`, filter: 'blur(30px)', animation: 'pulse-glow 4s ease-in-out infinite', pointerEvents: 'none' }} />

      <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 20% 50%, ${accent}10 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(255,255,255,0.02) 0%, transparent 50%)`, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: `linear-gradient(90deg, transparent, ${accent}55, transparent)`, animation: 'shimmer-line 4s linear infinite' }} />

      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginBottom: '2.5rem' }}>
          {Array.from({ length: block.stars || 5 }).map((_, i) => (
            <span key={i} style={{
              color: '#fbbf24', fontSize: '1.5rem',
              filter: 'drop-shadow(0 0 12px rgba(251,191,36,0.8))',
              animation: `star-twinkle 2s ease-in-out ${i * 0.15}s infinite`,
              display: 'inline-block',
            }}>★</span>
          ))}
        </div>
        {/* Large quote with glow */}
        <div style={{ fontSize: '7rem', lineHeight: 0.7, color: accent, opacity: 0.4, marginBottom: '1.5rem', fontFamily: 'Georgia, serif', filter: `drop-shadow(0 0 40px ${accent}88)`, animation: 'pulse-glow 3s ease-in-out infinite' }}>"</div>
        <blockquote style={{
          fontSize: '1.5rem', color: '#f1f5f9', lineHeight: 1.8,
          fontStyle: 'italic', marginBottom: '3.5rem', fontWeight: 400,
          textShadow: '0 4px 30px rgba(0,0,0,0.5), 0 0 60px rgba(255,255,255,0.05)',
          letterSpacing: '-0.01em',
          padding: '0 1rem',
        }}>
          {block.content}
        </blockquote>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', justifyContent: 'center' }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: `linear-gradient(135deg, ${accent}, ${accent}88)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.5rem', fontWeight: 800, color: '#fff', flexShrink: 0,
            boxShadow: `0 8px 40px ${accent}66, 0 0 0 4px rgba(255,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.3)`,
            animation: 'avatar-pulse 3s ease-in-out infinite',
          }}>
            {block.author?.[0] || '?'}
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontWeight: 700, color: '#fff', fontSize: '1.05rem', marginBottom: '0.25rem', letterSpacing: '-0.01em' }}>{block.author}</p>
            {block.role && <p style={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: 500 }}>{block.role}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Text Section (alternating image+text layout like wireframe) ─────────────
function TextSection({ block, accent, darkText, lightBg, isEven, sectionIdx, btnCss, radius }) {
  // contact_hours block — centered simple layout
  if (block.id === 'contact_hours') {
    return (
      <section style={{ background: isEven ? '#fff' : lightBg, padding: '64px 40px' }}>
        <div style={{ maxWidth: 740, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: darkText, marginBottom: '1rem', letterSpacing: '-0.025em' }}>{block.title}</h2>
          <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 2, fontWeight: 500 }}>{block.content}</p>
        </div>
      </section>
    );
  }

  // Feature deep-dive: alternate text-left / image-right and image-left / text-right
  const textOnRight = sectionIdx % 2 !== 0; // odd index → image left, text right
  return (
    <section style={{ background: isEven ? '#fff' : lightBg, padding: '100px 40px' }}>
      <div style={{
        maxWidth: 1080, margin: '0 auto',
        display: 'flex', alignItems: 'center', gap: '5rem',
        flexDirection: textOnRight ? 'row' : 'row-reverse',
      }}>
        {/* Text side */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {block.title && (
            <>
              <h3 style={{ fontSize: '2rem', fontWeight: 800, color: darkText, marginBottom: '0.75rem', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
                {block.title}
              </h3>
              <div style={{ width: 44, height: 3, borderRadius: 2, background: `linear-gradient(90deg, ${accent}, ${accent}55)`, marginBottom: '1.5rem' }} />
            </>
          )}
          {block.content && block.content.split('\n').filter(Boolean).map((para, i) => (
            <p key={i} style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.85, fontWeight: 400, marginBottom: '1rem' }}>{para}</p>
          ))}
          <a
            href="#lead-form"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              marginTop: '1.5rem',
              ...btnCss,
              borderRadius: radius,
              padding: '0.85rem 2rem',
              fontSize: '0.95rem', fontWeight: 700,
              textDecoration: 'none', cursor: 'pointer',
              boxShadow: `0 6px 24px ${accent}44`,
            }}
          >
            {block.cta || 'לפרטים נוספים'} ←
          </a>
        </div>

        {/* Image placeholder side */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            width: '100%', aspectRatio: '4/3',
            borderRadius: radius,
            background: `linear-gradient(135deg, ${accent}18 0%, ${accent}08 100%)`,
            border: `1px solid ${accent}20`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
            overflow: 'hidden',
          }}>
            {block.src ? (
              <img src={block.src} alt={block.title || ''} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ textAlign: 'center', color: accent, opacity: 0.4 }}>
                <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🖼️</div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>IMAGE</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Lead Form Section ───────────────────────────────────────────────────────
function LeadFormSection({ page, design, heroBg, accent, heroText, font, radius, btnCss, submitted, setSubmitted, form, setForm }) {
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name && !form.phone) return;
    const leadData = {
      name: form.name,
      phone: form.phone,
      email: form.email,
      source: 'website',
      status: 'new',
    };
    if (page?.mailing_list_ids && page.mailing_list_ids.length > 0) {
      leadData.mailing_list_ids = page.mailing_list_ids;
    }
    await base44.entities.Lead.create(leadData);
    if (page) {
      await base44.entities.LandingPage.update(page.id, { conversions: (page.conversions || 0) + 1 });
    }
    setSubmitted(true);
  };

  const formBg = design.formBgImage
    ? `url(${design.formBgImage}) center/cover no-repeat`
    : design.formBgColor
    ? design.formBgColor
    : heroBg;

  return (
    <section id="lead-form" style={{ background: formBg, padding: '120px 40px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 60% 20%, ${accent}18 0%, transparent 55%), radial-gradient(ellipse at 10% 80%, rgba(255,255,255,0.03) 0%, transparent 50%)`, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '80px 80px', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 580, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: heroText, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: '0.75rem' }}>
            מוכן להתחיל?
          </h2>
          <p style={{ color: heroText + '99', fontSize: '1.08rem', fontWeight: 400, lineHeight: 1.6 }}>השאר פרטים ונחזור אליך בהקדם</p>
        </div>

        {submitted ? (
          <div style={{
            background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(24px)',
            borderRadius: radius, padding: '3.5rem', textAlign: 'center',
            border: '1px solid rgba(255,255,255,0.15)',
            boxShadow: '0 40px 80px rgba(0,0,0,0.25)',
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1.25rem' }}>🎉</div>
            <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: heroText, marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>תודה רבה!</h3>
            <p style={{ color: heroText + 'bb', lineHeight: 1.7 }}>פרטיך נשלחו בהצלחה, ניצור איתך קשר בקרוב.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{
            background: 'rgba(255,255,255,0.07)',
            backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
            borderRadius: radius, padding: '2.75rem',
            border: '1px solid rgba(255,255,255,0.12)',
            boxShadow: '0 40px 80px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.05) inset',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {[
                { type: 'text', placeholder: 'שם מלא *', key: 'name', required: true },
                { type: 'tel', placeholder: 'טלפון *', key: 'phone', required: true },
                { type: 'email', placeholder: 'אימייל (אופציונלי)', key: 'email', required: false },
              ].map(field => (
                <input
                  key={field.key}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                  required={field.required}
                  dir="rtl"
                  style={{
                    width: '100%', padding: '1.05rem 1.4rem', borderRadius: '14px',
                    border: '1.5px solid rgba(255,255,255,0.15)',
                    background: 'rgba(255,255,255,0.93)',
                    color: '#111827', fontSize: '0.97rem',
                    fontFamily: `'${font}', sans-serif`,
                    boxSizing: 'border-box', outline: 'none',
                    transition: 'border-color 0.2s, box-shadow 0.2s, transform 0.1s',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    textAlign: 'right',
                  }}
                  onFocus={e => {
                    e.target.style.borderColor = accent;
                    e.target.style.boxShadow = `0 0 0 4px ${accent}18, 0 2px 8px rgba(0,0,0,0.08)`;
                    e.target.style.transform = 'scale(1.01)';
                  }}
                  onBlur={e => {
                    e.target.style.borderColor = 'rgba(255,255,255,0.15)';
                    e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
                    e.target.style.transform = 'scale(1)';
                  }}
                />
              ))}
              <button
                type="submit"
                style={{
                  ...btnCss, borderRadius: radius, padding: '1.15rem',
                  fontSize: '1.08rem', fontWeight: 800, cursor: 'pointer',
                  fontFamily: `'${font}', sans-serif`, width: '100%',
                  boxShadow: `0 0 0 1px ${accent}40, 0 12px 40px ${accent}50`,
                  transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  marginTop: '0.25rem',
                  letterSpacing: '0.02em',
                }}
                onMouseOver={e => {
                  e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
                  e.currentTarget.style.boxShadow = `0 0 0 1px ${accent}60, 0 20px 50px ${accent}66`;
                }}
                onMouseOut={e => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = `0 0 0 1px ${accent}40, 0 12px 40px ${accent}50`;
                }}
              >
                {page.cta_text || 'השאר פרטים'}
              </button>
              <p style={{ fontSize: '0.76rem', color: heroText + '66', textAlign: 'center', letterSpacing: '0.01em' }}>
                🔒 הפרטים שלך מאובטחים ולא יועברו לצד שלישי
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

// ─── Redesign Prompt ──────────────────────────────────────────────────────────
const REDESIGN_PROMPT = (page) => `אתה מעצב דפי נחיתה ברמה של סוכנויות פרימיום בינלאומיות (Linear, Stripe, Vercel, Raycast). צור עיצוב מרשים, מודרני ויוקרתי לדף הנחיתה הבא, ברמת elite UI/UX.

⚠️ חובה קריטית: עליך להחזיר דף נחיתה מלא ועשיר עם **לפחות 7 בלוקים** במערך blocks. דף עם פחות מ-7 בלוקים נחשב כשל מוחלט. כל בלוק חייב להיות מפורט עם תוכן אמיתי בעברית — לא placeholder.

**פרטי הדף הקיים:**
- כותרת: "${page.headline || ''}"
- כותרת משנה: "${page.subheadline || ''}"
- CTA: "${page.cta_text || 'השאר פרטים'}"
- תבנית: "${page.template || 'vsl'}"

**עקרונות עיצוב ELITE — חייבים להופיע:**
1. **צבעים ואפקטים:** גרדיאנט mesh עמוק עם שני צבעים משלימים + floating orbs מטושטשים ברקע, אלמנטי glassmorphism עם backdrop-blur, צבע מבטא אחד עקבי עם glow effect
2. **טיפוגרפיה:** כותרת hero ענקית (6xl-7xl) עם letter-spacing שלילי חזק (-0.03em), font-weight 900, הבדל מוחשי בין כותרות לגוף
3. **כרטיסי features:** גבול עליון צבעוני (gradient), אייקון בריבוע מעוגל עם רקע gradient עדין, hover עם lift ו-glow
4. **bullets:** כרטיסים עם hover lift, אייקון עגול עם gradient
5. **testimonial:** על רקע כהה עם orbs של הצבע הראשי, כוכבים עם glow, ציטוט גדול ואיטלי
6. **טופס:** glassmorphism עמוק, inputs עם focus ring בצבע accent, כפתור עם bounce animation
7. **כפתורים:** gradient עם outer glow + bounce spring animation על hover

החזר JSON בלבד:
{
  "design": {
    "bgColor": "צבע hex כהה מאוד (כמו #050818 או #0a0a14)",
    "bgColor2": "גוון שני לגרדיאנט (קרוב לראשון, מעט שונה)",
    "accentColor": "צבע מבטא עז ומודרני — hex (כמו #6366f1, #06b6d4, #f59e0b, #ec4899)",
    "textColor": "#ffffff",
    "lightBg": "רקע בהיר מאוד לסקשנים לבנים (כמו #f0f4ff או #f8fafc)",
    "darkText": "טקסט כהה על רקע בהיר (כמו #0f172a)",
    "fontFamily": "Heebo",
    "headingSize": "6xl",
    "fontWeight": "black",
    "borderRadius": "2xl",
    "btnStyle": "gradient"
  },
  "headline": "כותרת hero חזקה ומיוחדת — עד 8 מילים",
  "subheadline": "כותרת משנה 1-2 משפטים שמסבירה את הערך בצורה ברורה",
  "cta_text": "טקסט CTA קצר ומניע לפעולה",
  "blocks": [
    { "id": "s1", "type": "stats", "items": [{"value": "500+", "label": "לקוחות מרוצים"}, {"value": "98%", "label": "שביעות רצון"}, {"value": "10+", "label": "שנות ניסיון"}] },
    { "id": "f1", "type": "features", "title": "למה לבחור בנו?", "items": [
      {"icon": "check", "title": "יתרון 1", "desc": "תיאור קצר ומשכנע"},
      {"icon": "star", "title": "יתרון 2", "desc": "תיאור קצר ומשכנע"},
      {"icon": "shield", "title": "יתרון 3", "desc": "תיאור קצר ומשכנע"},
      {"icon": "zap", "title": "יתרון 4", "desc": "תיאור קצר ומשכנע"}
    ]},
    { "id": "b1", "type": "bullet", "title": "מה תקבל?", "items": "פרט 1\nפרט 2\nפרט 3\nפרט 4\nפרט 5\nפרט 6", "icon": "check" },
    { "id": "t1", "type": "testimonial", "content": "המלצה אמינה, מפורטת ומשכנעת עם פרטים אמיתיים", "author": "שם לקוח אמיתי", "role": "תפקיד / עיסוק", "stars": 5 }
  ]
}

שמור על נושא הדף המקורי. הכל בעברית. היה יצירתי עם שילובי צבעים מודרניים, עמוקים ופרימיום.

🚨 חובה אחרונה לפני החזרה: ודא שמערך blocks מכיל **לפחות 7 בלוקים** מסוגים שונים — stats, features, bullet, testimonial, ועוד text/features נוספים. דף ריק או חסר בלוקים = כשל. כל בלוק חייב תוכן עשיר ומפורט בעברית.`;

// ─── Main Component ───────────────────────────────────────────────────────────
export default function LandingPagePreview() {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [redesigning, setRedesigning] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (id) {
      base44.entities.LandingPage.list().then(pages => {
        const found = pages.find(p => p.id === id);
        setPage(found || null);
        setLoading(false);
        if (found) base44.entities.LandingPage.update(id, { views: (found.views || 0) + 1 });
      });
    } else {
      setLoading(false);
    }
  }, []);

  const handleRedesign = async () => {
    if (!page || redesigning) return;
    setRedesigning(true);
    const result = await base44.integrations.Core.InvokeLLM({
      prompt: REDESIGN_PROMPT(page),
      model: 'claude_opus_4_7',
      response_json_schema: {
        type: 'object',
        properties: {
          design: { type: 'object' },
          headline: { type: 'string' },
          subheadline: { type: 'string' },
          cta_text: { type: 'string' },
          blocks: { type: 'array', items: { type: 'object' } },
        },
      },
    });
    const newBlocks = (result.blocks || []).map((b, i) => ({ ...b, id: b.id || `block_${i}_${Date.now()}` }));
    const updateData = { design: result.design, headline: result.headline, subheadline: result.subheadline, cta_text: result.cta_text, blocks: newBlocks };
    await base44.entities.LandingPage.update(page.id, updateData);
    setPage({ ...page, ...updateData });
    setRedesigning(false);
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050818' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 44, height: 44, border: '3px solid rgba(99,102,241,0.2)', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
          <p style={{ color: '#334155', fontSize: '0.88rem', fontWeight: 500 }}>טוען את הדף...</p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!page) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050818', color: '#fff', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ fontSize: '3.5rem', filter: 'grayscale(0.3)' }}>🌐</div>
        <p style={{ fontSize: '1.375rem', fontWeight: 700, letterSpacing: '-0.02em' }}>דף לא נמצא</p>
        <p style={{ color: '#475569', fontSize: '0.95rem' }}>הדף שחיפשת אינו קיים</p>
      </div>
    );
  }

  const design = page.design || {};
  const blocks = page.blocks || [];

  const heroBg = design.heroBgImage
    ? `url(${design.heroBgImage}) center/cover no-repeat`
    : design.bgColor2
    ? `linear-gradient(135deg, ${design.bgColor || '#050818'} 0%, ${design.bgColor2} 100%)`
    : design.bgColor || '#050818';
  const accent = design.accentColor || '#6366f1';
  const heroText = design.textColor || '#ffffff';
  const lightBg = design.lightBg || '#f0f4ff';
  const darkText = design.darkText || '#0f172a';
  const font = design.fontFamily || 'Heebo';

  const headingSizeMap = { '3xl': '1.875rem', '4xl': '2.25rem', '5xl': '3rem', '6xl': '3.75rem', '7xl': '4.5rem' };
  const headingSize = headingSizeMap[design.headingSize || '6xl'];
  const fontWeightMap = { normal: 400, semibold: 600, bold: 700, black: 900 };
  const fontWeight = fontWeightMap[design.fontWeight || 'black'];
  const radiusMap = { none: '0', md: '8px', lg: '12px', xl: '16px', '2xl': '20px', '3xl': '28px' };
  const radius = radiusMap[design.borderRadius || '2xl'] || '20px';

  const btnCss = design.btnStyle === 'gradient'
    ? { background: `linear-gradient(135deg, ${accent} 0%, ${design.bgColor2 || '#312e81'} 150%)`, color: '#fff', border: 'none' }
    : design.btnStyle === 'outline'
    ? { background: 'transparent', border: `2px solid ${accent}`, color: accent }
    : { background: accent, color: '#fff', border: 'none' };

  const fontUrl = `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}:wght@300;400;500;600;700;800;900&display=swap`;

  let sectionIndex = 0;

  return (
    <div dir="rtl" style={{ fontFamily: `'${font}', sans-serif`, background: lightBg, color: darkText, minHeight: '100vh' }}>
      <link rel="stylesheet" href={fontUrl} />
      {design.customCss && <style>{design.customCss}</style>}

      {/* Elite Preview Banner */}
      <div style={{
        background: 'rgba(5, 8, 24, 0.95)',
        backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(99,102,241,0.2)',
        color: '#e0e7ff', fontSize: '12.5px', fontWeight: 600,
        padding: '10px 24px', display: 'flex', alignItems: 'center',
        justifyContent: 'center', gap: '20px', flexWrap: 'wrap',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <span style={{ opacity: 0.5, display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block', boxShadow: '0 0 6px rgba(34,197,94,0.8)' }} />
          תצוגה מקדימה
        </span>
        <button
          onClick={handleRedesign}
          disabled={redesigning}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '7px',
            padding: '6px 18px', borderRadius: '100px',
            background: redesigning ? 'rgba(255,255,255,0.06)' : 'linear-gradient(135deg, #6366f1, #a855f7)',
            color: '#fff', fontSize: '12px', fontWeight: 700, border: 'none',
            cursor: redesigning ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s',
            boxShadow: redesigning ? 'none' : '0 4px 20px rgba(99,102,241,0.4)',
          }}
          onMouseOver={e => { if (!redesigning) e.currentTarget.style.transform = 'translateY(-1px)'; }}
          onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          {redesigning
            ? <><Loader2 style={{ width: 13, height: 13, animation: 'spin 1s linear infinite' }} /> מעצב מחדש...</>
            : <><Wand2 style={{ width: 13, height: 13 }} /> עצב מחדש עם AI</>}
        </button>
        <button onClick={() => window.close()} style={{ opacity: 0.35, fontSize: '12px', background: 'none', border: 'none', cursor: 'pointer', color: '#e0e7ff', transition: 'opacity 0.2s' }}
          onMouseOver={e => e.currentTarget.style.opacity = '0.7'}
          onMouseOut={e => e.currentTarget.style.opacity = '0.35'}
        >✕ סגור</button>
      </div>

      {/* Hero */}
      <HeroSection page={page} design={design} heroBg={heroBg} accent={accent} heroText={heroText} font={font} headingSize={headingSize} fontWeight={fontWeight} radius={radius} btnCss={btnCss} />

      {/* Content Blocks */}
      {blocks.map((block) => {
        const isEven = sectionIndex % 2 === 0;
        sectionIndex++;

        if (block.type === 'stats') return <StatsSection key={block.id} block={block} accent={accent} />;
        if (block.type === 'features') return <FeaturesSection key={block.id} block={block} accent={accent} darkText={darkText} lightBg={lightBg} radius={radius} isEven={isEven} />;
        if (block.type === 'bullet') return <BulletSection key={block.id} block={block} accent={accent} darkText={darkText} lightBg={lightBg} radius={radius} isEven={isEven} />;
        if (block.type === 'testimonial') return <TestimonialSection key={block.id} block={block} accent={accent} darkText={darkText} />;
        if (block.type === 'text') return <TextSection key={block.id} block={block} accent={accent} darkText={darkText} lightBg={lightBg} isEven={isEven} sectionIdx={sectionIndex - 1} btnCss={btnCss} radius={radius} />;

        if (block.type === 'image' && block.src) return (
          <section key={block.id} style={{ background: isEven ? '#fff' : lightBg, padding: '80px 40px' }}>
            <div style={{ maxWidth: 1000, margin: '0 auto' }}>
              <img src={block.src} alt={block.caption || ''} style={{ width: '100%', borderRadius: radius, maxHeight: '520px', objectFit: 'cover', boxShadow: '0 30px 80px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)' }} />
              {block.caption && <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '1.25rem', textAlign: 'center' }}>{block.caption}</p>}
            </div>
          </section>
        );

        if (block.type === 'video' && block.src) return (
          <section key={block.id} style={{ background: darkText, padding: '80px 40px' }}>
            <div style={{ maxWidth: 880, margin: '0 auto', borderRadius: radius, overflow: 'hidden', aspectRatio: '16/9', boxShadow: '0 40px 100px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)' }}>
              <iframe src={block.src} width="100%" height="100%" frameBorder="0" allowFullScreen style={{ display: 'block' }} title="video" />
            </div>
          </section>
        );

        if (block.type === 'code' && block.content) return (
          <section key={block.id} style={{ background: isEven ? '#fff' : lightBg, padding: '48px 40px' }}>
            <div style={{ maxWidth: 1000, margin: '0 auto' }} dangerouslySetInnerHTML={{ __html: block.content }} />
          </section>
        );

        return null;
      })}

      {/* Lead Form */}
      <LeadFormSection
        page={page} design={design} heroBg={heroBg} accent={accent}
        heroText={heroText} font={font} radius={radius} btnCss={btnCss}
        submitted={submitted} setSubmitted={setSubmitted}
        form={form} setForm={setForm}
      />

      {/* Elite Footer */}
      <footer style={{ background: '#020617', padding: '40px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.04)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)' }} />
        <p style={{ fontSize: '0.8rem', color: '#1e293b', letterSpacing: '0.04em', fontWeight: 500 }}>
          © {new Date().getFullYear()} כל הזכויות שמורות
        </p>
      </footer>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes float-orb {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -40px) scale(1.1); }
        }
        @keyframes shimmer-line {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes shimmer-bar {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes stat-fade-in {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes card-fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bullet-fade-in {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes star-twinkle {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 12px rgba(251,191,36,0.8)); }
          50% { transform: scale(1.2); filter: drop-shadow(0 0 20px rgba(251,191,36,1)); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.7; }
        }
        @keyframes avatar-pulse {
          0%, 100% { box-shadow: 0 8px 40px rgba(99,102,241,0.5), 0 0 0 4px rgba(255,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.3); }
          50% { box-shadow: 0 8px 50px rgba(99,102,241,0.8), 0 0 0 6px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.3); }
        }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        a { text-decoration: none; }
        ::selection { background: rgba(99,102,241,0.3); }
      `}</style>
    </div>
  );
}
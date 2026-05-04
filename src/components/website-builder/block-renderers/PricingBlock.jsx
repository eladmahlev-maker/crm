import { useState, useEffect } from 'react';
import { injectBlockAnimations, FloatingOrbs } from './blockAnimations.jsx';

export default function PricingBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';

  useEffect(() => { injectBlockAnimations(); }, []);

  const variant = block.variant || 'cards';

  // ─── SIMPLE (single plan) ───
  if (variant === 'simple') {
    return (
      <section style={{ background: lightBg, padding: '90px 40px', textAlign: 'center', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 480, margin: '0 auto' }}>
          {block.title && <h2 className="wb-fade-up" style={{ fontSize: '2.25rem', fontWeight: 900, color: darkText, marginBottom: '2rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
          <div className="wb-scale-in" style={{ background: '#fff', borderRadius: 28, padding: '3rem', boxShadow: '0 20px 60px rgba(0,0,0,0.1)', border: `2px solid ${accent}`, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg, ${accent}, ${accent}88)` }} />
            <div style={{ fontSize: '4rem', fontWeight: 900, color: accent, letterSpacing: '-0.05em', lineHeight: 1 }}>{block.price}</div>
            <div style={{ color: '#94a3b8', fontSize: '0.95rem', marginBottom: '1.5rem', marginTop: '0.5rem' }}>{block.period}</div>
            {block.description && <p style={{ color: '#64748b', marginBottom: '1.5rem', fontSize: '1rem' }}>{block.description}</p>}
            <div style={{ marginBottom: '2rem', textAlign: 'right' }}>
              {(block.features || []).map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
                  <span style={{ width: 20, height: 20, borderRadius: '50%', background: `${accent}22`, color: accent, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.75rem' }}>✓</span>
                  <span style={{ color: darkText, fontSize: '0.95rem' }}>{f}</span>
                </div>
              ))}
            </div>
            <a href="#lead-form" className="wb-shine-button" style={{ display: 'block', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 12, padding: '1rem', fontWeight: 700, fontSize: '1rem', textDecoration: 'none', boxShadow: `0 8px 24px ${accent}55` }}>
              {block.cta}
            </a>
          </div>
        </div>
      </section>
    );
  }

  // ─── GLASS (dark gradient bg, glassmorphic cards) ───
  if (variant === 'glass') {
    return (
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', padding: '110px 40px', fontFamily: `'${font}', sans-serif`, position: 'relative', overflow: 'hidden' }}>
        <FloatingOrbs accent={accent} count={3} />
        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            {block.title && <h2 className="wb-fade-up" style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>}
            {block.subtitle && <p className="wb-fade-up" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', animationDelay: '0.1s' }}>{block.subtitle}</p>}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', alignItems: 'stretch' }}>
            {(block.plans || []).map((plan, i) => (
              <div key={i} className="wb-fade-up wb-card-hover" style={{
                background: plan.highlighted ? `linear-gradient(135deg, ${accent}, ${accent}aa)` : 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(20px) saturate(180%)',
                border: plan.highlighted ? 'none' : '1px solid rgba(255,255,255,0.1)',
                borderRadius: 24, padding: '2.5rem',
                boxShadow: plan.highlighted ? `0 30px 80px ${accent}77` : '0 8px 30px rgba(0,0,0,0.2)',
                position: 'relative',
                animationDelay: `${i * 0.1}s`,
                transform: plan.highlighted ? 'translateY(-12px)' : 'none',
              }}>
                {plan.highlighted && <div style={{ position: 'absolute', top: -12, right: '50%', transform: 'translateX(50%)', background: '#fff', color: accent, borderRadius: 100, padding: '5px 16px', fontSize: '0.75rem', fontWeight: 800, boxShadow: '0 4px 16px rgba(0,0,0,0.3)' }}>הכי פופולרי</div>}
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>{plan.name}</h3>
                <div style={{ fontSize: '3rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.04em', lineHeight: 1 }}>{plan.price}</div>
                {plan.period && <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginBottom: '1.75rem' }}>{plan.period}</div>}
                <div style={{ marginBottom: '2rem' }}>
                  {(plan.features || []).map((f, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0', borderBottom: `1px solid ${plan.highlighted ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)'}` }}>
                      <span style={{ color: plan.highlighted ? '#fff' : accent, fontWeight: 900, fontSize: '0.9rem' }}>✓</span>
                      <span style={{ color: plan.highlighted ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.8)', fontSize: '0.92rem' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <a href="#lead-form" className="wb-shine-button" style={{
                  display: 'block', textAlign: 'center', textDecoration: 'none',
                  background: plan.highlighted ? '#fff' : `linear-gradient(135deg, ${accent}, ${accent}cc)`,
                  color: plan.highlighted ? accent : '#fff',
                  borderRadius: 12, padding: '0.95rem', fontWeight: 700, fontSize: '0.95rem',
                  boxShadow: plan.highlighted ? '0 8px 24px rgba(0,0,0,0.2)' : `0 6px 20px ${accent}66`,
                }}>{plan.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── TOGGLE (monthly/yearly switch) ───
  if (variant === 'toggle') {
    return <PricingToggle block={block} accent={accent} font={font} darkText={darkText} lightBg={lightBg} />;
  }

  // ─── COMPARE (table with feature comparison) ───
  if (variant === 'compare') {
    const plans = block.plans || [];
    const features = block.compare_features || [];
    return (
      <section style={{ background: lightBg, padding: '100px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            {block.title && <h2 className="wb-fade-up" style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>}
            {block.subtitle && <p className="wb-fade-up" style={{ color: '#64748b', fontSize: '1.1rem', animationDelay: '0.1s' }}>{block.subtitle}</p>}
          </div>
          <div className="wb-fade-up" style={{ background: '#fff', borderRadius: 24, overflow: 'hidden', boxShadow: '0 12px 40px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)', animationDelay: '0.2s' }}>
            <div style={{ display: 'grid', gridTemplateColumns: `1.4fr repeat(${plans.length}, 1fr)`, alignItems: 'stretch' }}>
              {/* header */}
              <div style={{ padding: '2rem', background: lightBg }} />
              {plans.map((plan, i) => (
                <div key={i} style={{ padding: '2rem 1.5rem', textAlign: 'center', background: plan.highlighted ? `linear-gradient(135deg, ${accent}, ${accent}cc)` : '#fff', color: plan.highlighted ? '#fff' : darkText, position: 'relative' }}>
                  {plan.highlighted && <div style={{ position: 'absolute', top: 12, right: '50%', transform: 'translateX(50%)', background: '#fff', color: accent, padding: '3px 10px', borderRadius: 100, fontSize: '0.65rem', fontWeight: 800 }}>פופולרי</div>}
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem', marginTop: plan.highlighted ? '1rem' : 0 }}>{plan.name}</h3>
                  <div style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1 }}>{plan.price}</div>
                  {plan.period && <div style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: '0.25rem' }}>{plan.period}</div>}
                </div>
              ))}
              {/* features rows */}
              {features.map((feat, i) => (
                <div key={i} style={{ display: 'contents' }}>
                  <div style={{ padding: '1.1rem 1.5rem', borderTop: '1px solid #f1f5f9', color: darkText, fontWeight: 600, fontSize: '0.92rem' }}>{feat.name}</div>
                  {feat.values.map((v, j) => (
                    <div key={j} style={{ padding: '1.1rem 0.5rem', borderTop: '1px solid #f1f5f9', textAlign: 'center', color: '#475569', fontSize: '0.92rem', fontWeight: 500 }}>{v}</div>
                  ))}
                </div>
              ))}
              {/* CTA row */}
              <div style={{ padding: '1.5rem', borderTop: '1px solid #f1f5f9' }} />
              {plans.map((plan, i) => (
                <div key={i} style={{ padding: '1.5rem 1rem', borderTop: '1px solid #f1f5f9', textAlign: 'center' }}>
                  <a href="#lead-form" className="wb-shine-button" style={{ display: 'inline-block', padding: '0.7rem 1.5rem', background: plan.highlighted ? `linear-gradient(135deg, ${accent}, ${accent}cc)` : 'transparent', color: plan.highlighted ? '#fff' : accent, border: plan.highlighted ? 'none' : `2px solid ${accent}`, borderRadius: 10, fontWeight: 700, fontSize: '0.85rem', textDecoration: 'none' }}>{plan.cta}</a>
                </div>
              ))}
            </div>
            <style>{`@media (max-width: 768px) { [data-pricing-compare] > div { grid-template-columns: 1fr !important; } }`}</style>
          </div>
        </div>
      </section>
    );
  }

  // ─── DARK PREMIUM ───
  if (variant === 'dark_premium') {
    return (
      <section style={{ background: '#09090b', padding: '110px 40px', fontFamily: `'${font}', sans-serif`, position: 'relative', overflow: 'hidden' }}>
        <FloatingOrbs accent={accent} count={2} />
        <div className="wb-grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            {block.title && <h2 className="wb-fade-up" style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>}
            {block.subtitle && <p className="wb-fade-up" style={{ color: '#94a3b8', fontSize: '1.1rem', animationDelay: '0.1s' }}>{block.subtitle}</p>}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', alignItems: 'stretch' }}>
            {(block.plans || []).map((plan, i) => (
              <div key={i} className="wb-fade-up wb-card-hover wb-glow-card" style={{
                background: plan.highlighted ? `linear-gradient(135deg, ${accent}, ${accent}88)` : 'rgba(255,255,255,0.03)',
                border: plan.highlighted ? 'none' : '1px solid rgba(255,255,255,0.08)',
                borderRadius: 24, padding: '2.5rem',
                boxShadow: plan.highlighted ? `0 30px 80px ${accent}66, 0 0 0 1px ${accent}44 inset` : 'none',
                position: 'relative',
                animationDelay: `${i * 0.1}s`,
                transform: plan.highlighted ? 'translateY(-12px) scale(1.02)' : 'none',
                '--wb-glow': `${accent}77`,
              }}>
                {plan.highlighted && (
                  <div style={{ position: 'absolute', top: -1, left: -1, right: -1, height: 1, background: `linear-gradient(90deg, transparent, #fff, transparent)` }} />
                )}
                {plan.highlighted && <div style={{ position: 'absolute', top: -14, right: '50%', transform: 'translateX(50%)', background: '#fff', color: accent, borderRadius: 100, padding: '5px 16px', fontSize: '0.72rem', fontWeight: 800, boxShadow: `0 8px 24px ${accent}77` }}>★ הכי פופולרי</div>}
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: plan.highlighted ? '#fff' : '#e2e8f0', marginBottom: '0.5rem' }}>{plan.name}</h3>
                <div style={{ fontSize: '3rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.04em', lineHeight: 1 }}>{plan.price}</div>
                {plan.period && <div style={{ color: plan.highlighted ? 'rgba(255,255,255,0.8)' : '#64748b', fontSize: '0.9rem', marginBottom: '1.75rem' }}>{plan.period}</div>}
                <div style={{ marginBottom: '2rem' }}>
                  {(plan.features || []).map((f, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0', borderBottom: `1px solid ${plan.highlighted ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.06)'}` }}>
                      <span style={{ color: plan.highlighted ? '#fff' : accent, fontWeight: 900, fontSize: '0.9rem' }}>✓</span>
                      <span style={{ color: plan.highlighted ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.75)', fontSize: '0.92rem' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <a href="#lead-form" className="wb-shine-button" style={{
                  display: 'block', textAlign: 'center', textDecoration: 'none',
                  background: plan.highlighted ? '#fff' : 'rgba(255,255,255,0.06)',
                  color: plan.highlighted ? accent : '#fff',
                  borderRadius: 12, padding: '0.95rem', fontWeight: 700, fontSize: '0.95rem',
                  border: plan.highlighted ? 'none' : '1px solid rgba(255,255,255,0.15)',
                }}>{plan.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── MINIMAL ───
  if (variant === 'minimal') {
    return (
      <section style={{ background: '#fff', padding: '110px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {block.title && <h2 className="wb-fade-up" style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, textAlign: 'center', marginBottom: '4rem', letterSpacing: '-0.04em' }}>{block.title}</h2>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0' }}>
            {(block.plans || []).map((plan, i) => (
              <div key={i} className="wb-fade-up" style={{ padding: '2.5rem', borderLeft: i > 0 ? '1px solid #f1f5f9' : 'none', position: 'relative', animationDelay: `${i * 0.1}s` }}>
                {plan.highlighted && <div style={{ position: 'absolute', top: 0, right: 24, padding: '4px 10px', background: accent, color: '#fff', fontSize: '0.7rem', fontWeight: 800, borderRadius: '0 0 8px 8px' }}>פופולרי</div>}
                <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>{plan.name}</h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '2rem' }}>
                  <span style={{ fontSize: '3rem', fontWeight: 900, color: darkText, letterSpacing: '-0.04em', lineHeight: 1 }}>{plan.price}</span>
                  {plan.period && <span style={{ color: '#94a3b8', fontSize: '0.95rem' }}>{plan.period}</span>}
                </div>
                <div style={{ marginBottom: '2rem' }}>
                  {(plan.features || []).map((f, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0' }}>
                      <span style={{ color: accent, fontWeight: 900 }}>—</span>
                      <span style={{ color: darkText, fontSize: '0.95rem' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <a href="#lead-form" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: plan.highlighted ? accent : darkText, textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', borderBottom: `2px solid ${plan.highlighted ? accent : darkText}`, paddingBottom: 4 }}>
                  {plan.cta} →
                </a>
              </div>
            ))}
          </div>
          <style>{`@media (max-width: 768px) { [style*="border-left"] { border-left: none !important; border-top: 1px solid #f1f5f9; } }`}</style>
        </div>
      </section>
    );
  }

  // ─── TWO PLANS ───
  if (variant === 'two_plans') {
    return (
      <section style={{ background: lightBg, padding: '110px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            {block.title && <h2 className="wb-fade-up" style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>}
            {block.subtitle && <p className="wb-fade-up" style={{ color: '#64748b', fontSize: '1.1rem', animationDelay: '0.1s' }}>{block.subtitle}</p>}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {(block.plans || []).map((plan, i) => (
              <div key={i} className="wb-fade-up wb-card-hover" style={{
                background: plan.highlighted ? `linear-gradient(135deg, ${darkText}, #1e293b)` : '#fff',
                color: plan.highlighted ? '#fff' : darkText,
                borderRadius: 28, padding: '3rem',
                boxShadow: plan.highlighted ? '0 30px 80px rgba(15,23,42,0.3)' : '0 8px 30px rgba(0,0,0,0.06)',
                border: plan.highlighted ? 'none' : '1px solid rgba(0,0,0,0.04)',
                animationDelay: `${i * 0.1}s`,
                position: 'relative', overflow: 'hidden',
              }}>
                {plan.highlighted && <div style={{ position: 'absolute', top: '-50%', right: '-30%', width: 300, height: 300, background: `radial-gradient(circle, ${accent}55, transparent 70%)`, filter: 'blur(40px)' }} />}
                <div style={{ position: 'relative' }}>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>{plan.name}</h3>
                  {plan.description && <p style={{ fontSize: '0.95rem', opacity: 0.7, marginBottom: '1.5rem' }}>{plan.description}</p>}
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem', marginBottom: '2rem' }}>
                    <span style={{ fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1, color: plan.highlighted ? accent : darkText }}>{plan.price}</span>
                    {plan.period && <span style={{ opacity: 0.6, fontSize: '1rem' }}>{plan.period}</span>}
                  </div>
                  <div style={{ marginBottom: '2rem' }}>
                    {(plan.features || []).map((f, j) => (
                      <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', padding: '0.5rem 0' }}>
                        <span style={{ width: 22, height: 22, borderRadius: '50%', background: plan.highlighted ? accent : `${accent}22`, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.7rem', flexShrink: 0 }}>✓</span>
                        <span style={{ fontSize: '0.95rem', opacity: 0.9 }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <a href="#lead-form" className="wb-shine-button" style={{
                    display: 'block', textAlign: 'center', textDecoration: 'none',
                    background: plan.highlighted ? `linear-gradient(135deg, ${accent}, ${accent}cc)` : darkText,
                    color: '#fff', borderRadius: 14, padding: '1rem',
                    fontWeight: 700, fontSize: '1rem',
                    boxShadow: plan.highlighted ? `0 8px 24px ${accent}66` : '0 8px 24px rgba(15,23,42,0.3)',
                  }}>{plan.cta}</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── GRADIENT (vibrant gradient cards) ───
  if (variant === 'gradient') {
    const gradients = [
      'linear-gradient(135deg, #6366f1, #8b5cf6)',
      'linear-gradient(135deg, #ec4899, #f43f5e)',
      'linear-gradient(135deg, #06b6d4, #3b82f6)',
    ];
    return (
      <section style={{ background: '#fff', padding: '100px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            {block.title && <h2 className="wb-fade-up" style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>}
            {block.subtitle && <p className="wb-fade-up" style={{ color: '#64748b', fontSize: '1.1rem', animationDelay: '0.1s' }}>{block.subtitle}</p>}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {(block.plans || []).map((plan, i) => {
              const gradient = gradients[i % gradients.length];
              return (
                <div key={i} className="wb-fade-up wb-card-hover" style={{
                  background: gradient,
                  borderRadius: 24, padding: '2.5rem',
                  color: '#fff',
                  boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
                  position: 'relative', overflow: 'hidden',
                  animationDelay: `${i * 0.1}s`,
                  transform: plan.highlighted ? 'translateY(-12px)' : 'none',
                }}>
                  <div style={{ position: 'absolute', top: '-30%', left: '-30%', width: 200, height: 200, background: 'rgba(255,255,255,0.15)', filter: 'blur(30px)', borderRadius: '50%' }} />
                  <div style={{ position: 'relative' }}>
                    {plan.highlighted && <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', borderRadius: 100, padding: '4px 12px', fontSize: '0.7rem', fontWeight: 700, marginBottom: '1rem' }}>★ הכי נבחר</div>}
                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.5rem' }}>{plan.name}</h3>
                    <div style={{ fontSize: '3.2rem', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1 }}>{plan.price}</div>
                    {plan.period && <div style={{ opacity: 0.85, fontSize: '0.9rem', marginBottom: '1.75rem', marginTop: '0.25rem' }}>{plan.period}</div>}
                    <div style={{ marginBottom: '2rem' }}>
                      {(plan.features || []).map((f, j) => (
                        <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.4rem 0', borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
                          <span style={{ fontWeight: 900 }}>✓</span>
                          <span style={{ fontSize: '0.92rem', opacity: 0.95 }}>{f}</span>
                        </div>
                      ))}
                    </div>
                    <a href="#lead-form" className="wb-shine-button" style={{ display: 'block', textAlign: 'center', textDecoration: 'none', background: '#fff', color: darkText, borderRadius: 12, padding: '0.95rem', fontWeight: 800, fontSize: '0.95rem' }}>{plan.cta}</a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // ─── FEATURE FOCUS (with badges) ───
  if (variant === 'feature_focus') {
    return (
      <section style={{ background: lightBg, padding: '110px 40px', fontFamily: `'${font}', sans-serif` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            {block.title && <h2 className="wb-fade-up" style={{ fontSize: '2.5rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>}
            {block.subtitle && <p className="wb-fade-up" style={{ color: '#64748b', fontSize: '1.15rem', animationDelay: '0.1s' }}>{block.subtitle}</p>}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', alignItems: 'stretch' }}>
            {(block.plans || []).map((plan, i) => (
              <div key={i} className="wb-fade-up wb-card-hover" style={{
                background: '#fff', borderRadius: 24, padding: '2.5rem',
                border: plan.highlighted ? `2px solid ${accent}` : '1px solid rgba(0,0,0,0.05)',
                boxShadow: plan.highlighted ? `0 20px 50px ${accent}33` : '0 8px 30px rgba(0,0,0,0.05)',
                position: 'relative', overflow: 'hidden',
                animationDelay: `${i * 0.1}s`,
                transform: plan.highlighted ? 'translateY(-10px)' : 'none',
              }}>
                {plan.badge && (
                  <div style={{ position: 'absolute', top: 16, left: 16, background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', padding: '5px 14px', borderRadius: 100, fontSize: '0.7rem', fontWeight: 800, boxShadow: `0 4px 12px ${accent}55`, letterSpacing: '0.04em' }}>{plan.badge}</div>
                )}
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: darkText, marginBottom: '0.75rem' }}>{plan.name}</h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem', marginBottom: '2rem' }}>
                  <span style={{ fontSize: '3.5rem', fontWeight: 900, color: accent, letterSpacing: '-0.04em', lineHeight: 1 }}>{plan.price}</span>
                  {plan.period && <span style={{ color: '#94a3b8', fontSize: '0.95rem' }}>{plan.period}</span>}
                </div>
                <div style={{ marginBottom: '2rem' }}>
                  {(plan.features || []).map((f, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', padding: '0.55rem 0' }}>
                      <span style={{ width: 24, height: 24, borderRadius: 6, background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.75rem', flexShrink: 0, boxShadow: `0 2px 6px ${accent}44` }}>✓</span>
                      <span style={{ color: darkText, fontSize: '0.95rem' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <a href="#lead-form" className="wb-shine-button" style={{
                  display: 'block', textAlign: 'center', textDecoration: 'none',
                  background: plan.highlighted ? `linear-gradient(135deg, ${accent}, ${accent}cc)` : 'transparent',
                  color: plan.highlighted ? '#fff' : accent,
                  border: plan.highlighted ? 'none' : `2px solid ${accent}`,
                  borderRadius: 14, padding: '1rem',
                  fontWeight: 700, fontSize: '1rem',
                  boxShadow: plan.highlighted ? `0 8px 24px ${accent}55` : 'none',
                }}>{plan.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── DEFAULT: CARDS ───
  return (
    <section style={{ background: lightBg, padding: '96px 40px', fontFamily: `'${font}', sans-serif` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {block.title && (
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="wb-fade-up" style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, letterSpacing: '-0.025em', marginBottom: '0.75rem' }}>{block.title}</h2>
            {block.subtitle && <p className="wb-fade-up" style={{ color: '#64748b', fontSize: '1.05rem', animationDelay: '0.1s' }}>{block.subtitle}</p>}
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', alignItems: 'start' }}>
          {(block.plans || []).map((plan, i) => (
            <div key={i} className="wb-fade-up wb-card-hover" style={{
              background: plan.highlighted ? `linear-gradient(135deg, ${accent} 0%, ${accent}cc 100%)` : '#fff',
              borderRadius: 24, padding: '2.5rem',
              boxShadow: plan.highlighted ? `0 20px 60px ${accent}44` : '0 4px 24px rgba(0,0,0,0.07)',
              border: plan.highlighted ? 'none' : '1px solid rgba(0,0,0,0.05)',
              transform: plan.highlighted ? 'scale(1.04)' : 'none',
              position: 'relative',
              animationDelay: `${i * 0.1}s`,
            }}>
              {plan.highlighted && <div style={{ position: 'absolute', top: -12, right: '50%', transform: 'translateX(50%)', background: '#fff', color: accent, borderRadius: 100, padding: '4px 14px', fontSize: '0.72rem', fontWeight: 800, boxShadow: '0 4px 16px rgba(0,0,0,0.12)' }}>הכי פופולרי</div>}
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: plan.highlighted ? '#fff' : darkText, marginBottom: '0.5rem' }}>{plan.name}</h3>
              <div style={{ fontSize: '2.75rem', fontWeight: 900, color: plan.highlighted ? '#fff' : accent, letterSpacing: '-0.04em', lineHeight: 1 }}>{plan.price}</div>
              {plan.period && <div style={{ color: plan.highlighted ? 'rgba(255,255,255,0.7)' : '#94a3b8', fontSize: '0.85rem', marginBottom: '1.5rem' }}>{plan.period}</div>}
              <div style={{ marginBottom: '2rem' }}>
                {(plan.features || []).map((f, j) => (
                  <div key={j} style={{ display: 'flex', gap: '0.5rem', padding: '0.45rem 0', borderBottom: `1px solid ${plan.highlighted ? 'rgba(255,255,255,0.15)' : '#f1f5f9'}` }}>
                    <span style={{ color: plan.highlighted ? 'rgba(255,255,255,0.8)' : accent, fontWeight: 900, fontSize: '0.85rem' }}>✓</span>
                    <span style={{ color: plan.highlighted ? 'rgba(255,255,255,0.9)' : '#475569', fontSize: '0.88rem' }}>{f}</span>
                  </div>
                ))}
              </div>
              <a href="#lead-form" className="wb-shine-button" style={{
                display: 'block', textAlign: 'center', textDecoration: 'none',
                background: plan.highlighted ? '#fff' : `linear-gradient(135deg, ${accent}, ${accent}cc)`,
                color: plan.highlighted ? accent : '#fff',
                borderRadius: 12, padding: '0.85rem', fontWeight: 700, fontSize: '0.9rem',
              }}>{plan.cta}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Toggle pricing sub-component ───
function PricingToggle({ block, accent, font, darkText, lightBg }) {
  const [yearly, setYearly] = useState(false);
  const plans = block.plans || [];
  return (
    <section style={{ background: lightBg, padding: '100px 40px', fontFamily: `'${font}', sans-serif` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          {block.title && <h2 className="wb-fade-up" style={{ fontSize: '2.4rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>{block.title}</h2>}
          {block.subtitle && <p className="wb-fade-up" style={{ color: '#64748b', fontSize: '1.1rem', animationDelay: '0.1s' }}>{block.subtitle}</p>}
        </div>
        <div className="wb-fade-up" style={{ display: 'inline-flex', background: '#fff', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 100, padding: 4, marginBottom: '3rem', marginLeft: '50%', transform: 'translateX(50%)', boxShadow: '0 4px 16px rgba(0,0,0,0.04)', animationDelay: '0.2s' }}>
          {[{ k: false, l: 'חודשי' }, { k: true, l: 'שנתי' }].map(o => (
            <button key={String(o.k)} onClick={() => setYearly(o.k)} style={{
              padding: '0.55rem 1.5rem', borderRadius: 100, border: 'none', cursor: 'pointer',
              background: yearly === o.k ? `linear-gradient(135deg, ${accent}, ${accent}cc)` : 'transparent',
              color: yearly === o.k ? '#fff' : '#64748b',
              fontWeight: 700, fontSize: '0.9rem', fontFamily: `'${font}', sans-serif`,
              transition: 'all 0.25s ease',
              boxShadow: yearly === o.k ? `0 4px 12px ${accent}55` : 'none',
            }}>{o.l} {o.k && <span style={{ fontSize: '0.7rem', opacity: 0.85, marginRight: 4 }}>(חסוך 17%)</span>}</button>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', alignItems: 'start' }}>
          {plans.map((plan, i) => {
            const price = yearly ? plan.price_yearly : plan.price_monthly;
            const period = yearly ? plan.period_yearly : plan.period_monthly;
            return (
              <div key={i} className="wb-fade-up wb-card-hover" style={{
                background: plan.highlighted ? `linear-gradient(135deg, ${accent}, ${accent}cc)` : '#fff',
                borderRadius: 24, padding: '2.5rem',
                boxShadow: plan.highlighted ? `0 20px 60px ${accent}55` : '0 8px 30px rgba(0,0,0,0.06)',
                border: plan.highlighted ? 'none' : '1px solid rgba(0,0,0,0.04)',
                transform: plan.highlighted ? 'scale(1.04)' : 'none',
                position: 'relative',
                animationDelay: `${i * 0.1}s`,
              }}>
                {plan.highlighted && <div style={{ position: 'absolute', top: -12, right: '50%', transform: 'translateX(50%)', background: '#fff', color: accent, borderRadius: 100, padding: '4px 14px', fontSize: '0.72rem', fontWeight: 800 }}>הכי פופולרי</div>}
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: plan.highlighted ? '#fff' : darkText, marginBottom: '0.5rem' }}>{plan.name}</h3>
                <div style={{ fontSize: '3rem', fontWeight: 900, color: plan.highlighted ? '#fff' : accent, letterSpacing: '-0.04em', lineHeight: 1 }}>{price}</div>
                {period && <div style={{ color: plan.highlighted ? 'rgba(255,255,255,0.7)' : '#94a3b8', fontSize: '0.9rem', marginBottom: '1.75rem' }}>{period}</div>}
                <div style={{ marginBottom: '2rem' }}>
                  {(plan.features || []).map((f, j) => (
                    <div key={j} style={{ display: 'flex', gap: '0.6rem', padding: '0.5rem 0', borderBottom: `1px solid ${plan.highlighted ? 'rgba(255,255,255,0.18)' : '#f1f5f9'}` }}>
                      <span style={{ color: plan.highlighted ? '#fff' : accent, fontWeight: 900, fontSize: '0.9rem' }}>✓</span>
                      <span style={{ color: plan.highlighted ? 'rgba(255,255,255,0.9)' : '#475569', fontSize: '0.92rem' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <a href="#lead-form" className="wb-shine-button" style={{
                  display: 'block', textAlign: 'center', textDecoration: 'none',
                  background: plan.highlighted ? '#fff' : `linear-gradient(135deg, ${accent}, ${accent}cc)`,
                  color: plan.highlighted ? accent : '#fff',
                  borderRadius: 12, padding: '0.95rem', fontWeight: 700, fontSize: '0.95rem',
                }}>{plan.cta}</a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
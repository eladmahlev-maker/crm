import React, { useState, useEffect } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { PLAN_LIST } from '@/lib/plans';
import { base44 } from '@/api/base44Client';

export default function LandingPricing({ onLogin }) {
  const [plans, setPlans] = useState(PLAN_LIST);

  useEffect(() => {
    base44.entities.PricingPlan.filter({ is_active: true }, 'order').then(data => {
      if (data && data.length > 0) {
        setPlans(data.map(p => ({
          id: p.plan_id,
          name: p.name,
          tagline: p.tagline,
          price: p.price,
          color: p.color || '#6366f1',
          popular: p.popular,
          highlights: p.highlights || [],
        })));
      }
    }).catch(() => {});
  }, []);

  return (
    <section id="pricing" style={{ position: 'relative', padding: '120px 20px', background: '#030712', overflow: 'hidden' }}>
      {/* Background effects */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '10%', right: '5%', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)', animation: 'pl-float 12s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '5%', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.15), transparent 70%)', animation: 'pl-float 14s ease-in-out infinite reverse' }} />
      </div>

      <div style={{ position: 'relative', maxWidth: '1280px', margin: '0 auto' }}>
        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '80px', animation: 'pl-fade-up 0.8s ease-out' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '8px 18px', borderRadius: '999px',
            background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.25)',
            color: '#a5b4fc', fontSize: '13px', fontWeight: 600, marginBottom: '24px',
          }}>
            <Sparkles size={14} />
            תוכניות ומחירים
          </div>
          <h2 style={{
            fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.1,
            margin: '0 0 20px', letterSpacing: '-0.02em',
            background: 'linear-gradient(135deg, #fff 0%, #c7d2fe 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            בחרו את התוכנית שמתאימה לעסק שלכם
          </h2>
          <p style={{ fontSize: '18px', color: '#94a3b8', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
            כל התוכניות כוללות גישה מלאה לפלטפורמה — בלי הפתעות, בלי עמלות נסתרות
          </p>
        </div>

        {/* Plans grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px', alignItems: 'stretch' }}>
          {plans.map((plan, i) => (
            <div
              key={plan.id}
              style={{
                position: 'relative',
                padding: '40px 32px',
                borderRadius: '24px',
                background: plan.popular
                  ? 'linear-gradient(180deg, rgba(168,85,247,0.12) 0%, rgba(15,23,42,0.6) 100%)'
                  : 'rgba(15,23,42,0.5)',
                border: plan.popular ? '2px solid rgba(168,85,247,0.5)' : '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(12px)',
                animation: `pl-fade-up 0.6s ease-out ${i * 0.1}s both`,
                transform: plan.popular ? 'scale(1.03)' : 'scale(1)',
                boxShadow: plan.popular ? '0 25px 60px -15px rgba(168,85,247,0.4)' : '0 10px 30px -10px rgba(0,0,0,0.5)',
                display: 'flex', flexDirection: 'column',
              }}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
                  padding: '6px 16px', borderRadius: '999px',
                  background: 'linear-gradient(135deg, #a855f7, #ec4899)',
                  color: '#fff', fontSize: '12px', fontWeight: 700, letterSpacing: '0.05em',
                  boxShadow: '0 8px 24px rgba(168,85,247,0.5)',
                }}>
                  הכי פופולרי ⭐
                </div>
              )}

              {/* Plan name */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: plan.color, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                  {plan.tagline}
                </div>
                <h3 style={{ fontSize: '32px', fontWeight: 800, margin: 0, color: '#fff' }}>
                  {plan.name}
                </h3>
              </div>

              {/* Price */}
              <div style={{ marginBottom: '32px', paddingBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  <span style={{ fontSize: '56px', fontWeight: 800, color: '#fff', lineHeight: 1 }}>
                    ₪{plan.price}
                  </span>
                  <span style={{ fontSize: '16px', color: '#94a3b8' }}>/ חודש</span>
                </div>
              </div>

              {/* Features list */}
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px', display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
                {plan.highlights.map((feature, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', color: '#cbd5e1', fontSize: '15px', lineHeight: 1.5 }}>
                    <div style={{
                      flexShrink: 0, width: '22px', height: '22px', borderRadius: '50%',
                      background: `${plan.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '1px',
                    }}>
                      <Check size={13} strokeWidth={3} style={{ color: plan.color }} />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={onLogin}
                style={{
                  width: '100%', padding: '16px 24px', borderRadius: '14px',
                  border: 'none', cursor: 'pointer',
                  fontSize: '16px', fontWeight: 700,
                  background: plan.popular
                    ? 'linear-gradient(135deg, #a855f7, #ec4899)'
                    : 'rgba(255,255,255,0.08)',
                  color: '#fff',
                  border: plan.popular ? 'none' : '1px solid rgba(255,255,255,0.15)',
                  transition: 'all 0.2s ease',
                  boxShadow: plan.popular ? '0 10px 30px rgba(168,85,247,0.4)' : 'none',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                בחרו {plan.name}
              </button>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p style={{ textAlign: 'center', marginTop: '48px', color: '#64748b', fontSize: '14px' }}>
          כל המחירים בש"ח, לא כולל מע"מ • ביטול בכל עת
        </p>
      </div>
    </section>
  );
}
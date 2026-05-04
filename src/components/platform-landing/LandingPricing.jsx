import { Check, Zap, Crown, Rocket } from 'lucide-react';

const PLANS = [
  {
    name: 'סטארטר',
    icon: Zap,
    price: 97,
    period: 'חודש',
    desc: 'לעסקים שמתחילים את המסע הדיגיטלי',
    color: '#6366f1',
    popular: false,
    features: [
      '3 דפי נחיתה',
      'אתר אחד עם 5 עמודים',
      'עד 500 לידים',
      'דיוור עד 1,000 מיילים / חודש',
      'דף ביו אחד',
      'תמיכה בצ׳אט',
      'תבניות מעוצבות',
    ],
  },
  {
    name: 'צמיחה',
    icon: Crown,
    price: 197,
    period: 'חודש',
    desc: 'לעסקים שרוצים לצמוח מהר',
    color: '#a855f7',
    popular: true,
    features: [
      'דפי נחיתה ללא הגבלה',
      '3 אתרים עם עמודים ללא הגבלה',
      'עד 5,000 לידים',
      'דיוור עד 10,000 מיילים / חודש',
      'חנות דיגיטלית',
      '3 קורסים אונליין',
      'CRM מלא + אוטומציות',
      'דפי ביו ללא הגבלה',
      'דומיין מותאם אישית',
      'תמיכה בעדיפות',
    ],
  },
  {
    name: 'אנטרפרייז',
    icon: Rocket,
    price: 497,
    period: 'חודש',
    desc: 'לעסקים גדולים וסוכנויות',
    color: '#ec4899',
    popular: false,
    features: [
      'הכל ללא הגבלה',
      'אתרים, דפים, קורסים ללא הגבלה',
      'לידים ללא הגבלה',
      'דיוור ללא הגבלה',
      'מספר משתמשים (צוות)',
      'White Label',
      'API מלא',
      'מנהל לקוח ייעודי',
      'SLA 99.99%',
      'הדרכה אישית',
    ],
  },
];

export default function LandingPricing({ onLogin }) {
  return (
    <section id="pricing" style={{ padding: '120px 24px', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 0%, rgba(99,102,241,0.03) 50%, transparent 100%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <span style={{ display: 'inline-block', fontSize: 12, fontWeight: 700, color: '#a5b4fc', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16, background: 'rgba(99,102,241,0.12)', padding: '6px 16px', borderRadius: 100, border: '1px solid rgba(99,102,241,0.2)' }}>
            תמחור
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 2.75rem)', fontWeight: 900, letterSpacing: '-0.03em', color: '#fff', marginBottom: 12 }}>
            בחר את המסלול שלך
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.45)', maxWidth: 480, margin: '0 auto' }}>
            כל המסלולים כוללים 14 יום נסיון חינם. ביטול בכל עת.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24, alignItems: 'start' }}>
          {PLANS.map((plan, i) => {
            const Icon = plan.icon;
            return (
              <div key={i} style={{
                padding: plan.popular ? '4px' : 0,
                borderRadius: plan.popular ? 24 : 0,
                background: plan.popular ? `linear-gradient(135deg, ${plan.color}, ${plan.color}88)` : 'none',
              }}>
                <div style={{
                  padding: '36px 32px', borderRadius: 22,
                  background: plan.popular ? 'rgba(3,7,18,0.97)' : 'rgba(255,255,255,0.025)',
                  border: plan.popular ? 'none' : '1px solid rgba(255,255,255,0.06)',
                  position: 'relative', overflow: 'hidden',
                  transition: 'all 0.3s ease',
                }}
                  onMouseEnter={e => { if (!plan.popular) { e.currentTarget.style.borderColor = `${plan.color}44`; e.currentTarget.style.transform = 'translateY(-4px)'; } }}
                  onMouseLeave={e => { if (!plan.popular) { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'translateY(0)'; } }}
                >
                  {plan.popular && (
                    <div style={{ position: 'absolute', top: 16, left: 16, background: `linear-gradient(135deg, ${plan.color}, #ec4899)`, color: '#fff', fontSize: 11, fontWeight: 800, padding: '4px 12px', borderRadius: 100, letterSpacing: '0.04em' }}>
                      הכי פופולרי 🔥
                    </div>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 14, background: `${plan.color}18`, border: `1.5px solid ${plan.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={20} color={plan.color} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: 20, fontWeight: 800, color: '#fff', margin: 0, letterSpacing: '-0.02em' }}>{plan.name}</h3>
                      <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', margin: 0 }}>{plan.desc}</p>
                    </div>
                  </div>

                  <div style={{ marginBottom: 24, display: 'flex', alignItems: 'baseline', gap: 4 }}>
                    <span style={{ fontSize: 48, fontWeight: 950, color: '#fff', letterSpacing: '-0.04em', lineHeight: 1 }}>₪{plan.price}</span>
                    <span style={{ fontSize: 15, color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>/ {plan.period}</span>
                  </div>

                  <button onClick={onLogin} style={{
                    width: '100%', padding: '14px', borderRadius: 14,
                    background: plan.popular ? `linear-gradient(135deg, ${plan.color}, #ec4899)` : 'rgba(255,255,255,0.06)',
                    border: plan.popular ? 'none' : '1px solid rgba(255,255,255,0.12)',
                    color: '#fff', fontSize: 16, fontWeight: 800,
                    cursor: 'pointer', marginBottom: 28,
                    boxShadow: plan.popular ? `0 8px 32px ${plan.color}44` : 'none',
                    transition: 'all 0.3s ease',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; if (plan.popular) e.currentTarget.style.boxShadow = `0 16px 40px ${plan.color}66`; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; if (plan.popular) e.currentTarget.style.boxShadow = `0 8px 32px ${plan.color}44`; }}
                  >
                    התחל 14 יום חינם
                  </button>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {plan.features.map((f, j) => (
                      <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Check size={15} color={plan.color} style={{ flexShrink: 0 }} />
                        <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
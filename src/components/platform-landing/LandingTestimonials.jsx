const TESTIMONIALS = [
  { quote: 'עברתי מ-5 כלים שונים ל-WiserPage ובחודש הראשון הכפלתי את ההכנסות. הכל פשוט עובד יחד.', author: 'דנה כהן', role: 'בעלת סטודיו לעיצוב', stars: 5 },
  { quote: 'דפי הנחיתה שה-AI יצר לי ממירים פי 3 מהדפים שסוכנות בנתה לי ב-₪5,000. מטורף.', author: 'איתמר לוי', role: 'יועץ עסקי', stars: 5 },
  { quote: 'פתחתי קורס אונליין ומכרתי 200 הרשמות בשבוע הראשון. דף המכירה היה מושלם.', author: 'שירה אברהם', role: 'מאמנת כושר', stars: 5 },
  { quote: 'ה-CRM הוא חלום — כל ליד מנוהל, כל מעקב אוטומטי. חסכתי 3 שעות ביום.', author: 'עמית רז', role: 'סוכן נדל"ן', stars: 5 },
  { quote: 'בניתי אתר שלם עם בלוג ו-SEO בלי לגעת בקוד. הלקוחות שלי המומים.', author: 'נועה פרידמן', role: 'מעצבת גרפית', stars: 5 },
  { quote: 'הדיוור האוטומטי הציל לי את העסק. 40% שיעור פתיחה ולידים חוזרים כל שבוע.', author: 'יוסי מלר', role: 'בעל חנות אונליין', stars: 5 },
];

export default function LandingTestimonials() {
  return (
    <section id="testimonials" style={{ padding: '120px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Background */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #030712 0%, #0f0a24 50%, #030712 100%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '20%', left: '10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)', filter: 'blur(60px)', animation: 'pl-float 10s ease-in-out infinite', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <span style={{ display: 'inline-block', fontSize: 12, fontWeight: 700, color: '#a5b4fc', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16, background: 'rgba(99,102,241,0.12)', padding: '6px 16px', borderRadius: 100, border: '1px solid rgba(99,102,241,0.2)' }}>
            מה אומרים הלקוחות
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 2.75rem)', fontWeight: 900, letterSpacing: '-0.03em', color: '#fff' }}>
            אלפי עסקים כבר בפנים
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{
              padding: '32px 28px', borderRadius: 20,
              background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
              backdropFilter: 'blur(10px)', transition: 'all 0.3s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              {/* Stars */}
              <div style={{ display: 'flex', gap: 3, marginBottom: 16 }}>
                {Array.from({ length: t.stars }).map((_, j) => (
                  <span key={j} style={{ color: '#fbbf24', fontSize: 14, filter: 'drop-shadow(0 0 4px rgba(251,191,36,0.6))' }}>★</span>
                ))}
              </div>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', lineHeight: 1.75, marginBottom: 20, fontStyle: 'italic' }}>
                "{t.quote}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 16, color: '#fff', flexShrink: 0 }}>
                  {t.author[0]}
                </div>
                <div>
                  <p style={{ fontWeight: 700, color: '#fff', fontSize: 14, margin: 0 }}>{t.author}</p>
                  <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', margin: 0 }}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
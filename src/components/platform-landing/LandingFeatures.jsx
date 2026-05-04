import { FileText, Globe, ShoppingBag, GraduationCap, Users, Mail, Zap, BarChart3, Link2 } from 'lucide-react';

const FEATURES = [
  { icon: FileText,      title: 'דפי נחיתה בAI',        desc: 'צור דפי נחיתה ממירים בקליק עם עיצוב פרימיום ו-AI שכותב לך את התוכן', color: '#6366f1' },
  { icon: Globe,         title: 'בונה אתרים',            desc: 'בנה אתרים מקצועיים עם SEO מובנה, בלוג, ועמודי נחיתה — ללא קוד', color: '#a855f7' },
  { icon: ShoppingBag,   title: 'חנות דיגיטלית',         desc: 'מכור מוצרים דיגיטליים ופיזיים עם צ׳קאאוט, משלוחים ותשלומים מובנים', color: '#ec4899' },
  { icon: GraduationCap, title: 'קורסים אונליין',         desc: 'צור ומכור קורסים עם מודולים, שיעורי וידאו, ודפי מכירה ממירים', color: '#f97316' },
  { icon: Users,         title: 'CRM & ניהול לידים',      desc: 'עקוב אחרי כל ליד מהרגע הראשון ועד הסגירה עם פאנל ניהול חכם', color: '#14b8a6' },
  { icon: Mail,          title: 'דיוור ואימייל',          desc: 'שלח קמפיינים מעוצבים, סגמנט לפי פרמטרים, ועקוב אחרי פתיחות וקליקים', color: '#3b82f6' },
  { icon: Zap,           title: 'אוטומציות חכמות',        desc: 'הגדר תהליכים אוטומטיים — מעקב לידים, תזכורות, ודיווחים ללא מאמץ', color: '#eab308' },
  { icon: BarChart3,     title: 'דוחות ואנליטיקס',       desc: 'דשבורד עם מדדים בזמן אמת, ROI, עלות לליד, ושיעורי המרה', color: '#22c55e' },
  { icon: Link2,         title: 'דפי ביו מעוצבים',        desc: 'צור דפי "Link in Bio" מרהיבים בעזרת AI לכל פלטפורמה חברתית', color: '#f43f5e' },
];

export default function LandingFeatures() {
  return (
    <section id="features" style={{ padding: '120px 24px', position: 'relative' }}>
      {/* Background orb */}
      <div style={{ position: 'absolute', top: '20%', right: '-10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <span style={{ display: 'inline-block', fontSize: 12, fontWeight: 700, color: '#a5b4fc', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16, background: 'rgba(99,102,241,0.12)', padding: '6px 16px', borderRadius: 100, border: '1px solid rgba(99,102,241,0.2)' }}>
            הפיצ׳רים
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 16, color: '#fff' }}>
            כל הכלים שצריך.<br />פלטפורמה אחת.
          </h2>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.45)', maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
            במקום 8 כלים שונים שלא מדברים אחד עם השני — הכל פה, מסונכרן ומהיר
          </p>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} style={{
                padding: 32, borderRadius: 20,
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.06)',
                transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)',
                position: 'relative', overflow: 'hidden', cursor: 'default',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.borderColor = `${f.color}55`;
                  e.currentTarget.style.boxShadow = `0 20px 60px ${f.color}22, 0 0 0 1px ${f.color}33`;
                  e.currentTarget.style.background = `linear-gradient(135deg, ${f.color}0a 0%, transparent 60%)`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.025)';
                }}
              >
                {/* Top gradient bar */}
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${f.color}, ${f.color}44)` }} />

                <div style={{
                  width: 52, height: 52, borderRadius: 16,
                  background: `linear-gradient(135deg, ${f.color}20, ${f.color}08)`,
                  border: `1.5px solid ${f.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 20,
                }}>
                  <Icon size={24} color={f.color} strokeWidth={2} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: '#fff', marginBottom: 8, letterSpacing: '-0.02em' }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Wand2, Loader2, Globe } from 'lucide-react';

// ─── Premium design renderer ───────────────────────────────────────────────

function HeroSection({ page, design, heroBg, accent, heroText, font, headingSize, fontWeight, radius, btnCss }) {
  return (
    <section style={{
      background: heroBg,
      color: heroText,
      padding: '100px 32px 80px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background decoration */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.06) 0%, transparent 60%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.04) 0%, transparent 50%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: -120, right: -120, width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.03)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -80, left: -80, width: 280, height: 280, borderRadius: '50%', background: 'rgba(255,255,255,0.03)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 780, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {design.logoUrl && (
          <div style={{ marginBottom: '2rem' }}>
            <img src={design.logoUrl} alt="לוגו" style={{ height: '64px', maxWidth: '220px', objectFit: 'contain', display: 'inline-block' }} />
          </div>
        )}

        {/* Badge/label */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '100px', padding: '6px 16px', fontSize: '0.78rem', fontWeight: 600, color: heroText, marginBottom: '1.75rem', letterSpacing: '0.03em' }}>
          ✦ &nbsp;{page.cta_text ? 'הצעה מיוחדת מחכה לך' : 'גלה את ההבדל'}
        </div>

        {page.headline && (
          <h1 style={{
            fontSize: headingSize,
            fontWeight,
            color: heroText,
            marginBottom: '1.25rem',
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            textShadow: '0 2px 40px rgba(0,0,0,0.3)',
          }}>
            {page.headline}
          </h1>
        )}

        {page.subheadline && (
          <p style={{
            fontSize: '1.2rem',
            color: heroText + 'cc',
            marginBottom: '3rem',
            lineHeight: 1.75,
            maxWidth: 620,
            margin: '0 auto 3rem',
            fontWeight: 400,
          }}>
            {page.subheadline}
          </p>
        )}

        {/* CTA Button */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <a
            href="#lead-form"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              ...btnCss,
              borderRadius: radius,
              padding: '1.1rem 3rem',
              fontSize: '1.1rem',
              fontWeight: 800,
              cursor: 'pointer',
              textDecoration: 'none',
              fontFamily: `'${font}', sans-serif`,
              boxShadow: `0 8px 40px ${accent}66, 0 2px 0 rgba(255,255,255,0.15) inset`,
              transition: 'all 0.2s ease',
              letterSpacing: '0.01em',
            }}
            onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 16px 50px ${accent}88`; }}
            onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = `0 8px 40px ${accent}66`; }}
          >
            {page.cta_text || 'השאר פרטים עכשיו'}
            <span style={{ fontSize: '1.2rem' }}>←</span>
          </a>

          {/* Trust row */}
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '0.5rem' }}>
            {['✓ ללא עלות', '✓ מענה תוך 24 שעות', '✓ ייעוץ אישי'].map((t, i) => (
              <span key={i} style={{ fontSize: '0.82rem', color: heroText + 'aa', fontWeight: 600, letterSpacing: '0.02em' }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsSection({ block, accent }) {
  return (
    <section style={{ background: accent, padding: '56px 32px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 50% 100%, rgba(255,255,255,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', gap: '0', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
        {(block.items || []).map((item, i, arr) => (
          <div key={i} style={{
            textAlign: 'center',
            color: '#fff',
            minWidth: 160,
            padding: '0 2.5rem',
            borderRight: i < arr.length - 1 ? '1px solid rgba(255,255,255,0.25)' : 'none',
          }}>
            <div style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.03em' }}>{item.value}</div>
            <div style={{ fontSize: '0.88rem', marginTop: '0.5rem', opacity: 0.85, fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturesSection({ block, accent, darkText, lightBg, radius, isEven }) {
  const iconMap = { check: '✓', star: '★', arrow: '→', fire: '🔥', diamond: '◆', shield: '⊕', zap: '⚡' };
  return (
    <section style={{ background: isEven ? '#fff' : lightBg, padding: '96px 32px' }}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>
        {block.title && (
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: darkText, letterSpacing: '-0.02em', lineHeight: 1.15 }}>{block.title}</h2>
            <div style={{ width: 48, height: 4, borderRadius: 2, background: accent, margin: '1rem auto 0' }} />
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {(block.items || []).map((item, i) => {
            const align = item.align || 'right';
            const textAlign = align === 'center' ? 'center' : align === 'left' ? 'left' : 'right';
            const iconAlign = align === 'center' ? 'center' : align === 'left' ? 'flex-start' : 'flex-end';
            return (
              <div key={i} style={{
                background: '#fff',
                borderRadius: radius,
                padding: '2rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 8px 32px rgba(0,0,0,0.06)',
                border: '1px solid rgba(0,0,0,0.06)',
                transition: 'all 0.2s ease',
                position: 'relative',
                overflow: 'hidden',
                textAlign,
              }}
                onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.04), 0 20px 50px rgba(0,0,0,0.1)'; }}
                onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04), 0 8px 32px rgba(0,0,0,0.06)'; }}
              >
                <div style={{ position: 'absolute', top: 0, right: 0, width: 4, height: '100%', background: accent, borderRadius: '0 4px 4px 0' }} />
                <div style={{ display: 'flex', justifyContent: iconAlign, marginBottom: '1.25rem' }}>
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.title} style={{ width: 52, height: 52, borderRadius: 12, objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: accent + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', color: accent, fontWeight: 900 }}>
                      {iconMap[item.icon] || '✓'}
                    </div>
                  )}
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: darkText, marginBottom: '0.6rem', letterSpacing: '-0.01em' }}>{item.title}</h3>
                {item.desc && <p style={{ fontSize: '0.92rem', color: '#64748b', lineHeight: 1.65 }}>{item.desc}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BulletSection({ block, accent, darkText, lightBg, radius, isEven }) {
  const iconMap = { check: '✓', star: '★', arrow: '→', fire: '🔥', diamond: '◆' };
  return (
    <section style={{ background: isEven ? '#fff' : lightBg, padding: '96px 32px' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {block.title && (
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: darkText, letterSpacing: '-0.02em', lineHeight: 1.2 }}>{block.title}</h2>
            <div style={{ width: 48, height: 4, borderRadius: 2, background: accent, margin: '1rem auto 0' }} />
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.875rem' }}>
          {(block.items || '').split('\n').filter(Boolean).map((item, i) => (
            <div key={i} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '1rem 1.25rem',
              background: '#fff',
              borderRadius: '12px',
              border: '1px solid rgba(0,0,0,0.06)',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
            }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: accent + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: accent, fontWeight: 800, fontSize: '0.9rem' }}>
                {iconMap[block.icon || 'check']}
              </div>
              <span style={{ fontSize: '0.95rem', color: darkText, lineHeight: 1.5, fontWeight: 500 }}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialSection({ block, accent, darkText }) {
  return (
    <section style={{ background: darkText, padding: '96px 32px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.03) 0%, transparent 60%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 740, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        {/* Quote mark */}
        <div style={{ fontSize: '5rem', lineHeight: 1, color: accent, opacity: 0.4, marginBottom: '-1rem', fontFamily: 'Georgia, serif' }}>"</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '3px', marginBottom: '1.5rem' }}>
          {Array.from({ length: block.stars || 5 }).map((_, i) => (
            <span key={i} style={{ color: '#fbbf24', fontSize: '1.1rem' }}>★</span>
          ))}
        </div>
        <blockquote style={{ fontSize: '1.3rem', color: '#e2e8f0', lineHeight: 1.75, fontStyle: 'italic', marginBottom: '2.5rem', fontWeight: 400 }}>
          {block.content}
        </blockquote>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center' }}>
          <div style={{ width: 52, height: 52, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}, ${accent}88)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', fontWeight: 800, color: '#fff', flexShrink: 0 }}>
            {block.author?.[0] || '?'}
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontWeight: 700, color: '#fff', fontSize: '1rem', marginBottom: '0.15rem' }}>{block.author}</p>
            {block.role && <p style={{ fontSize: '0.82rem', color: '#94a3b8' }}>{block.role}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

function TextSection({ block, accent, darkText, lightBg, isEven }) {
  return (
    <section style={{ background: isEven ? '#fff' : lightBg, padding: '80px 32px' }}>
      <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
        {block.title && (
          <>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 800, color: darkText, marginBottom: '0.75rem', letterSpacing: '-0.02em' }}>
              {block.title}
            </h2>
            <div style={{ width: 40, height: 3, borderRadius: 2, background: accent, margin: '0 auto 1.5rem' }} />
          </>
        )}
        <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.85, fontWeight: 400 }}>{block.content}</p>
      </div>
    </section>
  );
}

function LeadFormSection({ page, design, heroBg, accent, heroText, font, radius, btnCss, submitted, setSubmitted, form, setForm }) {
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name && !form.phone) return;
    await base44.entities.Lead.create({ name: form.name, phone: form.phone, email: form.email, source: 'website', status: 'new' });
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
    <section id="lead-form" style={{ background: formBg, padding: '96px 32px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 70% 30%, rgba(255,255,255,0.05) 0%, transparent 60%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 560, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: heroText, letterSpacing: '-0.02em', lineHeight: 1.15, marginBottom: '0.75rem' }}>
            מוכן להתחיל?
          </h2>
          <p style={{ color: heroText + 'aa', fontSize: '1.05rem', fontWeight: 400 }}>השאר פרטים ונחזור אליך בהקדם</p>
        </div>

        {submitted ? (
          <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)', borderRadius: radius, padding: '3rem', textAlign: 'center', border: '1px solid rgba(255,255,255,0.2)' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🎉</div>
            <h3 style={{ fontSize: '1.625rem', fontWeight: 800, color: heroText, marginBottom: '0.5rem' }}>תודה רבה!</h3>
            <p style={{ color: heroText + 'cc', lineHeight: 1.6 }}>פרטיך נשלחו בהצלחה, ניצור איתך קשר בקרוב.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: radius,
            padding: '2.5rem',
            border: '1px solid rgba(255,255,255,0.15)',
            boxShadow: '0 32px 64px rgba(0,0,0,0.2)',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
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
                  style={{
                    width: '100%', padding: '1rem 1.25rem', borderRadius: '12px',
                    border: '1.5px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.92)',
                    color: '#111827', fontSize: '0.97rem',
                    fontFamily: `'${font}', sans-serif`,
                    boxSizing: 'border-box', outline: 'none',
                    transition: 'border-color 0.15s, box-shadow 0.15s',
                  }}
                  onFocus={e => { e.target.style.borderColor = accent; e.target.style.boxShadow = `0 0 0 3px ${accent}22`; }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.2)'; e.target.style.boxShadow = 'none'; }}
                />
              ))}
              <button
                type="submit"
                style={{
                  ...btnCss, borderRadius: radius, padding: '1.1rem',
                  fontSize: '1.05rem', fontWeight: 800, cursor: 'pointer',
                  fontFamily: `'${font}', sans-serif`, width: '100%',
                  boxShadow: `0 8px 30px ${accent}55`,
                  transition: 'all 0.2s ease', marginTop: '0.25rem',
                  letterSpacing: '0.01em',
                }}
                onMouseOver={e => { e.currentTarget.style.opacity = '0.92'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseOut={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                {page.cta_text || 'השאר פרטים'}
              </button>
              <p style={{ fontSize: '0.78rem', color: heroText + '77', textAlign: 'center', marginTop: '0.25rem', letterSpacing: '0.01em' }}>
                🔒 הפרטים שלך מאובטחים ולא יועברו לצד שלישי
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

// ─── Redesign prompt (premium version) ─────────────────────────────────────
const REDESIGN_PROMPT = (page) => `אתה מעצב דפי נחיתה ברמה של סוכנויות פרימיום בינלאומיות (Webflow, Linear, Stripe). צור עיצוב מרשים, מודרני ויוקרתי לדף הנחיתה הבא:

**פרטי הדף הקיים:**
- כותרת: "${page.headline || ''}"
- כותרת משנה: "${page.subheadline || ''}"
- CTA: "${page.cta_text || 'השאר פרטים'}"
- תבנית: "${page.template || 'vsl'}"

**עקרונות עיצוב שחייבים להופיע:**
1. **צבעים ואפקטים:** גרדיאנטים עמוקים ועשירים (לא צבעים שטוחים), רקעי hero כהים עם מרקם, אלמנטי גלסמורפיזם, צבע מבטא חזק אחד עקבי לאורך כל הדף
2. **טיפוגרפיה:** כותרת hero ענקית (5xl-6xl) עם letter-spacing שלילי, הבדל מוחשי בין כותרות לגוף, font-weight 900 לכותרות ראשיות
3. **פריסה ומרווחים:** padding גדול מאוד לסקשנים (96px+), whitespace מכוון, כרטיסים עם צל עמוק, divider קצרים וצבעוניים מתחת לכותרות
4. **פרטים:** badge/pill בתחילת ה-hero, אנימציית hover על כפתורים, גבול צבעוני צדדי על כרטיסי features, אייקון עגול לכל feature

החזר JSON בלבד:
{
  "design": {
    "bgColor": "צבע hex כהה לrho hero",
    "bgColor2": "צבע hex שני לגרדיאנט",
    "accentColor": "צבע מבטא עז — hex",
    "textColor": "#ffffff",
    "lightBg": "צבע בהיר מאוד לסקשנים לבנים, כמו #f1f5f9",
    "darkText": "צבע כהה לטקסט על רקע בהיר, כמו #0f172a",
    "fontFamily": "Heebo",
    "headingSize": "6xl",
    "fontWeight": "black",
    "borderRadius": "2xl",
    "btnStyle": "gradient"
  },
  "headline": "כותרת hero חזקה, מיוחדת, עד 8 מילים",
  "subheadline": "כותרת משנה 1-2 משפטים שמסבירה את הערך",
  "cta_text": "טקסט CTA קצר ומניע",
  "blocks": [
    { "id": "s1", "type": "stats", "items": [{"value": "500+", "label": "לקוחות מרוצים"}, {"value": "98%", "label": "שביעות רצון"}, {"value": "10+", "label": "שנות ניסיון"}] },
    { "id": "f1", "type": "features", "title": "למה לבחור בנו?", "items": [
      {"icon": "check", "title": "יתרון 1", "desc": "תיאור קצר ומשכנע"},
      {"icon": "star", "title": "יתרון 2", "desc": "תיאור קצר ומשכנע"},
      {"icon": "shield", "title": "יתרון 3", "desc": "תיאור קצר ומשכנע"},
      {"icon": "zap", "title": "יתרון 4", "desc": "תיאור קצר ומשכנע"}
    ]},
    { "id": "b1", "type": "bullet", "title": "מה תקבל?", "items": "פרט 1\nפרט 2\nפרט 3\nפרט 4\nפרט 5\nפרט 6", "icon": "check" },
    { "id": "t1", "type": "testimonial", "content": "המלצה אמינה, מפורטת ומשכנעת", "author": "שם לקוח אמיתי", "role": "תפקיד / עיסוק", "stars": 5 }
  ]
}

שמור על נושא הדף המקורי. הכל בעברית. היה יצירתי עם שילובי צבעים מודרניים ופרימיום.`;

// ─── Main Component ────────────────────────────────────────────────────────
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
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a' }}>
        <div style={{ width: 40, height: 40, border: '3px solid rgba(99,102,241,0.3)', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!page) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a', color: '#fff', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ fontSize: '3rem' }}>🌐</div>
        <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>דף לא נמצא</p>
        <p style={{ color: '#64748b' }}>הדף שחיפשת אינו קיים</p>
      </div>
    );
  }

  const design = page.design || {};
  const blocks = page.blocks || [];

  const heroBg = design.heroBgImage
    ? `url(${design.heroBgImage}) center/cover no-repeat`
    : design.bgColor2
    ? `linear-gradient(135deg, ${design.bgColor || '#0f172a'} 0%, ${design.bgColor2} 100%)`
    : design.bgColor || '#0f172a';
  const accent = design.accentColor || '#6366f1';
  const heroText = design.textColor || '#ffffff';
  const lightBg = design.lightBg || '#f8fafc';
  const darkText = design.darkText || '#0f172a';
  const font = design.fontFamily || 'Heebo';

  const headingSizeMap = { '3xl': '1.875rem', '4xl': '2.25rem', '5xl': '3rem', '6xl': '3.75rem', '7xl': '4.5rem' };
  const headingSize = headingSizeMap[design.headingSize || '6xl'];
  const fontWeightMap = { normal: 400, semibold: 600, bold: 700, black: 900 };
  const fontWeight = fontWeightMap[design.fontWeight || 'black'];
  const radiusMap = { none: '0', md: '8px', lg: '12px', xl: '16px', '2xl': '20px', '3xl': '28px' };
  const radius = radiusMap[design.borderRadius || '2xl'] || '20px';

  const btnCss = design.btnStyle === 'gradient'
    ? { background: `linear-gradient(135deg, ${accent} 0%, ${design.bgColor2 || '#1e1b4b'} 120%)`, color: '#fff', border: 'none' }
    : { background: accent, color: '#fff', border: 'none' };

  const fontUrl = `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}:wght@300;400;500;600;700;800;900&display=swap`;

  let sectionIndex = 0;

  return (
    <div dir="rtl" style={{ fontFamily: `'${font}', sans-serif`, background: lightBg, color: darkText, minHeight: '100vh' }}>
      <link rel="stylesheet" href={fontUrl} />
      {design.customCss && <style>{design.customCss}</style>}

      {/* Preview Banner */}
      <div style={{
        background: 'linear-gradient(90deg, #1e1b4b, #312e81)',
        color: '#e0e7ff', fontSize: '12.5px', fontWeight: 600,
        padding: '10px 20px', display: 'flex', alignItems: 'center',
        justifyContent: 'center', gap: '16px', flexWrap: 'wrap',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}>
        <span style={{ opacity: 0.7 }}>👁️ תצוגה מקדימה</span>
        <button
          onClick={handleRedesign}
          disabled={redesigning}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '5px 16px', borderRadius: '100px',
            background: redesigning ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg, #6366f1, #a855f7)',
            color: '#fff', fontSize: '12px', fontWeight: 700, border: 'none',
            cursor: redesigning ? 'not-allowed' : 'pointer', transition: 'all 0.2s',
          }}
        >
          {redesigning
            ? <><Loader2 style={{ width: 13, height: 13, animation: 'spin 1s linear infinite' }} /> מעצב מחדש...</>
            : <><Wand2 style={{ width: 13, height: 13 }} /> עצב מחדש עם AI</>}
        </button>
        <button onClick={() => window.close()} style={{ opacity: 0.5, fontSize: '12px', background: 'none', border: 'none', cursor: 'pointer', color: '#e0e7ff' }}>✕ סגור</button>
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
        if (block.type === 'text') return <TextSection key={block.id} block={block} accent={accent} darkText={darkText} lightBg={lightBg} isEven={isEven} />;

        if (block.type === 'image' && block.src) return (
          <section key={block.id} style={{ background: isEven ? '#fff' : lightBg, padding: '64px 32px' }}>
            <div style={{ maxWidth: 960, margin: '0 auto' }}>
              <img src={block.src} alt={block.caption || ''} style={{ width: '100%', borderRadius: radius, maxHeight: '500px', objectFit: 'cover', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }} />
              {block.caption && <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '1rem', textAlign: 'center' }}>{block.caption}</p>}
            </div>
          </section>
        );

        if (block.type === 'video' && block.src) return (
          <section key={block.id} style={{ background: darkText, padding: '64px 32px' }}>
            <div style={{ maxWidth: 860, margin: '0 auto', borderRadius: radius, overflow: 'hidden', aspectRatio: '16/9', boxShadow: '0 32px 80px rgba(0,0,0,0.4)' }}>
              <iframe src={block.src} width="100%" height="100%" frameBorder="0" allowFullScreen style={{ display: 'block' }} title="video" />
            </div>
          </section>
        );

        if (block.type === 'code' && block.content) return (
          <section key={block.id} style={{ background: isEven ? '#fff' : lightBg, padding: '40px 32px' }}>
            <div style={{ maxWidth: 960, margin: '0 auto' }} dangerouslySetInnerHTML={{ __html: block.content }} />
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

      {/* Footer */}
      <footer style={{ background: '#020617', padding: '32px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <p style={{ fontSize: '0.82rem', color: '#334155', letterSpacing: '0.02em' }}>
          © {new Date().getFullYear()} כל הזכויות שמורות
        </p>
      </footer>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        a { text-decoration: none; }
      `}</style>
    </div>
  );
}
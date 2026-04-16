import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Globe, Wand2, Loader2, Phone, Mail, CheckCircle, Star, ArrowDown } from 'lucide-react';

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
        if (found) {
          base44.entities.LandingPage.update(id, { views: (found.views || 0) + 1 });
        }
      });
    } else {
      setLoading(false);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name && !form.phone) return;
    await base44.entities.Lead.create({
      name: form.name,
      phone: form.phone,
      email: form.email,
      source: 'website',
      status: 'new',
    });
    if (page) {
      await base44.entities.LandingPage.update(page.id, { conversions: (page.conversions || 0) + 1 });
    }
    setSubmitted(true);
  };

  const handleRedesign = async () => {
    if (!page || redesigning) return;
    setRedesigning(true);

    const prompt = `אתה מעצב דפי נחיתה מקצועי ברמה של סוכנויות שיווק מובילות. קיבלת דף נחיתה עם הפרטים הבאים:
- כותרת: "${page.headline || ''}"
- כותרת משנה: "${page.subheadline || ''}"
- טקסט CTA: "${page.cta_text || 'השאר פרטים'}"
- תבנית נוכחית: "${page.template || 'vsl'}"
- בלוקים קיימים: ${JSON.stringify(page.blocks || [])}

צור עיצוב חדש ומרשים לדף הנחיתה. החזר אובייקט JSON עם:
1. design - אובייקט עיצוב עם:
   - bgColor (צבע רקע hex לסקשן hero - כהה ומקצועי)
   - bgColor2 (צבע שני לגרדיאנט)
   - accentColor (צבע בולט לכפתורים ואלמנטים)
   - textColor (צבע טקסט על רקע כהה - לרוב לבן)
   - lightBg (צבע רקע בהיר לסקשנים אחרים, כמו #f8fafc)
   - darkText (צבע טקסט כהה לסקשנים בהירים, כמו #1e293b)
   - fontFamily (גופן עברי: Heebo, Rubik, Assistant)
   - headingSize (3xl/4xl/5xl/6xl)
   - fontWeight (bold/black)
   - borderRadius (md/xl/2xl)
   - btnStyle (solid/gradient)
   - customCss (CSS נוסף אופציונלי)
2. headline - כותרת hero חזקה ומושכת
3. subheadline - כותרת משנה
4. cta_text - טקסט כפתור CTA
5. blocks - מערך של 3-5 בלוקים מסוגים:
   - text: { id, type:"text", title, content }
   - bullet: { id, type:"bullet", title, items (שורות מופרדות ב-newline), icon:"check"/"star"/"arrow"/"fire" }
   - testimonial: { id, type:"testimonial", content, author, role, stars }
   - stats: { id, type:"stats", items: [{value, label}] }
   - features: { id, type:"features", title, items: [{icon:"check"/"star"/"shield"/"zap", title, desc}] }

תהיה יצירתי עם עיצוב מודרני ופרמיום. שמור על הנושא המקורי אבל שפר משמעותית.`;

    const result = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: "object",
        properties: {
          design: { type: "object" },
          headline: { type: "string" },
          subheadline: { type: "string" },
          cta_text: { type: "string" },
          blocks: { type: "array", items: { type: "object" } }
        }
      }
    });

    const newBlocks = (result.blocks || []).map((b, i) => ({ ...b, id: b.id || `block_${i}_${Date.now()}` }));
    const updateData = {
      design: result.design,
      headline: result.headline,
      subheadline: result.subheadline,
      cta_text: result.cta_text,
      blocks: newBlocks,
    };

    await base44.entities.LandingPage.update(page.id, updateData);
    setPage({ ...page, ...updateData });
    setRedesigning(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="w-10 h-10 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <div className="text-center">
          <Globe className="w-16 h-16 mx-auto mb-4 opacity-30" />
          <p className="text-xl font-bold">דף לא נמצא</p>
          <p className="text-gray-400 mt-2">הדף שחיפשת אינו קיים</p>
        </div>
      </div>
    );
  }

  const design = page.design || {};
  const blocks = page.blocks || [];

  const heroBg = design.bgColor2
    ? `linear-gradient(135deg, ${design.bgColor || '#0f172a'}, ${design.bgColor2})`
    : design.bgColor || '#0f172a';
  const accent = design.accentColor || '#6366f1';
  const heroText = design.textColor || '#ffffff';
  const lightBg = design.lightBg || '#f8fafc';
  const darkText = design.darkText || '#1e293b';
  const font = design.fontFamily || 'Heebo';
  const headingSizeMap = { '2xl': '1.5rem', '3xl': '1.875rem', '4xl': '2.25rem', '5xl': '3rem', '6xl': '3.75rem' };
  const headingSize = headingSizeMap[design.headingSize || '4xl'];
  const fontWeightMap = { normal: 400, semibold: 600, bold: 700, black: 900 };
  const fontWeight = fontWeightMap[design.fontWeight || 'black'];
  const radiusMap = { none: '0', md: '8px', xl: '12px', '2xl': '16px', '3xl': '24px' };
  const radius = radiusMap[design.borderRadius || 'xl'] || '12px';

  const btnCss = design.btnStyle === 'gradient'
    ? { background: `linear-gradient(135deg, ${accent}, ${design.bgColor || '#1e1b4b'})`, color: '#fff', border: 'none' }
    : { background: accent, color: '#fff', border: 'none' };

  const fontUrl = `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}:wght@400;600;700;900&display=swap`;

  const iconMap = { check: '✅', star: '⭐', arrow: '➡️', fire: '🔥', diamond: '💎', shield: '🛡️', zap: '⚡' };

  // Split blocks by type for layout purposes
  const heroBlocks = blocks.filter(b => b.section === 'hero');
  const mainBlocks = blocks.filter(b => b.section !== 'hero');
  const allMainBlocks = mainBlocks.length > 0 ? mainBlocks : blocks;

  return (
    <div dir="rtl" style={{ fontFamily: `'${font}', sans-serif`, background: lightBg, color: darkText }}>
      <link rel="stylesheet" href={fontUrl} />
      {design.customCss && <style>{design.customCss}</style>}

      {/* Preview Banner */}
      <div style={{ background: '#fbbf24', color: '#78350f', fontSize: '13px', fontWeight: 600, padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <span>👁️ תצוגה מקדימה — כך ייראה הדף ללקוחות שלך</span>
        <button
          onClick={handleRedesign}
          disabled={redesigning}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 14px', borderRadius: '8px', background: 'linear-gradient(135deg, #7c3aed, #4f46e5)', color: '#fff', fontSize: '12px', fontWeight: 700, border: 'none', cursor: 'pointer', opacity: redesigning ? 0.6 : 1 }}
        >
          {redesigning ? <><Loader2 style={{ width: 14, height: 14, animation: 'spin 1s linear infinite' }} /> מעצב מחדש...</> : <><Wand2 style={{ width: 14, height: 14 }} /> נסה לעצב מחדש</>}
        </button>
        <button onClick={() => window.close()} style={{ textDecoration: 'underline', fontSize: '12px', background: 'none', border: 'none', cursor: 'pointer', color: '#78350f' }}>סגור</button>
      </div>

      {/* ── HERO SECTION ── */}
      <section style={{ background: heroBg, color: heroText, padding: '80px 24px 60px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* decorative circles */}
        <div style={{ position: 'absolute', top: -80, right: -80, width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -60, left: -60, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 760, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {design.logoUrl && (
            <div style={{ marginBottom: '1.5rem', textAlign: design.logoAlign || 'center' }}>
              <img src={design.logoUrl} alt="לוגו" style={{ height: '60px', maxWidth: '200px', objectFit: 'contain', display: 'inline-block' }} />
            </div>
          )}

          {page.headline && (
            <h1 style={{ fontSize: headingSize, fontWeight, color: heroText, marginBottom: '1rem', lineHeight: 1.15 }}>
              {page.headline}
            </h1>
          )}
          {page.subheadline && (
            <p style={{ fontSize: '1.15rem', color: heroText + 'cc', marginBottom: '2.5rem', lineHeight: 1.7, maxWidth: 600, margin: '0 auto 2.5rem' }}>
              {page.subheadline}
            </p>
          )}

          {/* Hero CTA Button */}
          <a href="#lead-form" style={{ display: 'inline-block', ...btnCss, borderRadius: radius, padding: '1rem 2.5rem', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', fontFamily: `'${font}', sans-serif`, boxShadow: `0 8px 30px ${accent}55`, transition: 'transform 0.15s, box-shadow 0.15s' }}
            onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 12px 40px ${accent}77`; }}
            onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = `0 8px 30px ${accent}55`; }}>
            {page.cta_text || 'השאר פרטים עכשיו'}
          </a>

          {/* Trust indicators */}
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap', opacity: 0.85 }}>
            {['✓ ללא עלות', '✓ מענה תוך 24 שעות', '✓ ייעוץ אישי'].map((t, i) => (
              <span key={i} style={{ fontSize: '0.85rem', color: heroText, fontWeight: 600 }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT BLOCKS ── */}
      {allMainBlocks.map((block, idx) => {
        const isEven = idx % 2 === 0;
        const sectionBg = isEven ? '#ffffff' : lightBg;

        if (block.type === 'stats') {
          return (
            <section key={block.id} style={{ background: accent, padding: '48px 24px' }}>
              <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                {(block.items || []).map((item, i) => (
                  <div key={i} style={{ textAlign: 'center', color: '#fff', minWidth: 120 }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>{item.value}</div>
                    <div style={{ fontSize: '0.9rem', marginTop: '0.4rem', opacity: 0.9 }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </section>
          );
        }

        if (block.type === 'features') {
          return (
            <section key={block.id} style={{ background: sectionBg, padding: '64px 24px' }}>
              <div style={{ maxWidth: 960, margin: '0 auto' }}>
                {block.title && (
                  <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: darkText, textAlign: 'center', marginBottom: '2.5rem' }}>{block.title}</h2>
                )}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                  {(block.items || []).map((item, i) => (
                    <div key={i} style={{ background: '#fff', borderRadius: radius, padding: '1.75rem', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: `1px solid #e2e8f0`, transition: 'box-shadow 0.2s' }}
                      onMouseOver={e => e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.12)'}
                      onMouseOut={e => e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'}
                    >
                      <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{iconMap[item.icon] || '✅'}</div>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: darkText, marginBottom: '0.5rem' }}>{item.title}</h3>
                      {item.desc && <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.6 }}>{item.desc}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (block.type === 'bullet') {
          return (
            <section key={block.id} style={{ background: sectionBg, padding: '64px 24px' }}>
              <div style={{ maxWidth: 760, margin: '0 auto' }}>
                {block.title && (
                  <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: darkText, marginBottom: '1.75rem', textAlign: 'center' }}>{block.title}</h2>
                )}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
                  {(block.items || '').split('\n').filter(Boolean).map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '0.875rem 1.25rem', background: '#fff', borderRadius: '10px', border: '1px solid #e2e8f0', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                      <span style={{ fontSize: '1.1rem', flexShrink: 0, marginTop: '1px' }}>{iconMap[block.icon || 'check']}</span>
                      <span style={{ fontSize: '0.95rem', color: darkText, lineHeight: 1.5, fontWeight: 500 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (block.type === 'testimonial') {
          return (
            <section key={block.id} style={{ background: darkText, padding: '64px 24px' }}>
              <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
                <div style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>{'⭐'.repeat(block.stars || 5)}</div>
                <blockquote style={{ fontSize: '1.2rem', color: '#e2e8f0', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '1.5rem' }}>
                  "{block.content}"
                </blockquote>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: accent, margin: '0 auto 0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>
                  {block.author?.[0] || '?'}
                </div>
                <p style={{ fontWeight: 700, color: '#fff', fontSize: '1rem' }}>{block.author}</p>
                {block.role && <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '0.25rem' }}>{block.role}</p>}
              </div>
            </section>
          );
        }

        if (block.type === 'text') {
          return (
            <section key={block.id} style={{ background: sectionBg, padding: '64px 24px' }}>
              <div style={{ maxWidth: 760, margin: '0 auto' }}>
                {block.title && (
                  <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: darkText, marginBottom: '1rem', textAlign: 'center' }}>
                    <span style={{ borderBottom: `3px solid ${accent}`, paddingBottom: '4px' }}>{block.title}</span>
                  </h2>
                )}
                <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.8, textAlign: 'center', maxWidth: 620, margin: '0 auto' }}>{block.content}</p>
              </div>
            </section>
          );
        }

        if (block.type === 'image' && block.src) {
          return (
            <section key={block.id} style={{ background: sectionBg, padding: '48px 24px' }}>
              <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
                <img src={block.src} alt={block.caption || ''} style={{ width: '100%', borderRadius: radius, maxHeight: '460px', objectFit: 'cover', boxShadow: '0 8px 40px rgba(0,0,0,0.12)' }} />
                {block.caption && <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '0.75rem' }}>{block.caption}</p>}
              </div>
            </section>
          );
        }

        if (block.type === 'video' && block.src) {
          return (
            <section key={block.id} style={{ background: sectionBg, padding: '48px 24px' }}>
              <div style={{ maxWidth: 800, margin: '0 auto', borderRadius: radius, overflow: 'hidden', aspectRatio: '16/9', boxShadow: '0 8px 40px rgba(0,0,0,0.15)' }}>
                <iframe src={block.src} width="100%" height="100%" frameBorder="0" allowFullScreen style={{ display: 'block' }} title="video" />
              </div>
            </section>
          );
        }

        if (block.type === 'code' && block.content) {
          return (
            <section key={block.id} style={{ background: sectionBg, padding: '32px 24px' }}>
              <div style={{ maxWidth: 900, margin: '0 auto' }} dangerouslySetInnerHTML={{ __html: block.content }} />
            </section>
          );
        }

        return null;
      })}

      {/* ── LEAD FORM SECTION ── */}
      <section id="lead-form" style={{ background: heroBg, padding: '72px 24px' }}>
        <div style={{ maxWidth: 520, margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: heroText, textAlign: 'center', marginBottom: '0.5rem' }}>
            מוכן להתחיל?
          </h2>
          <p style={{ color: heroText + 'aa', textAlign: 'center', marginBottom: '2rem', fontSize: '1rem' }}>
            השאר פרטים ונחזור אליך בהקדם
          </p>

          {submitted ? (
            <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: radius, padding: '2.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: heroText, marginBottom: '0.5rem' }}>תודה!</h3>
              <p style={{ color: heroText + 'cc' }}>פרטיך נשלחו בהצלחה, ניצור איתך קשר בקרוב.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', borderRadius: radius, padding: '2rem', border: '1px solid rgba(255,255,255,0.15)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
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
                      width: '100%',
                      padding: '0.875rem 1.1rem',
                      borderRadius: '10px',
                      border: '1.5px solid rgba(255,255,255,0.25)',
                      background: 'rgba(255,255,255,0.9)',
                      color: '#111827',
                      fontSize: '0.95rem',
                      fontFamily: `'${font}', sans-serif`,
                      boxSizing: 'border-box',
                      outline: 'none',
                      transition: 'border-color 0.15s',
                    }}
                    onFocus={e => e.target.style.borderColor = accent}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.25)'}
                  />
                ))}
                <button
                  type="submit"
                  style={{
                    ...btnCss,
                    borderRadius: radius,
                    padding: '1rem',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontFamily: `'${font}', sans-serif`,
                    width: '100%',
                    boxShadow: `0 6px 24px ${accent}55`,
                    transition: 'opacity 0.15s, transform 0.15s',
                    marginTop: '0.25rem',
                  }}
                  onMouseOver={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                  onMouseOut={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  {page.cta_text || 'השאר פרטים'}
                </button>
                <p style={{ fontSize: '0.78rem', color: heroText + '88', textAlign: 'center', marginTop: '0.25rem' }}>🔒 הפרטים שלך מאובטחים ולא יועברו לצד שלישי</p>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: '#0f172a', padding: '24px', textAlign: 'center' }}>
        <p style={{ fontSize: '0.8rem', color: '#475569' }}>© {new Date().getFullYear()} כל הזכויות שמורות</p>
      </footer>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        a { text-decoration: none; }
        section { transition: background 0.3s; }
      `}</style>
    </div>
  );
}
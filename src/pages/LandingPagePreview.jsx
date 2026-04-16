import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Globe, Wand2, Loader2 } from 'lucide-react';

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

    const prompt = `אתה מעצב דפי נחיתה מקצועי. קיבלת דף נחיתה עם הפרטים הבאים:
- כותרת: "${page.headline || ''}"
- כותרת משנה: "${page.subheadline || ''}"
- טקסט CTA: "${page.cta_text || 'השאר פרטים'}"
- תבנית נוכחית: "${page.template || 'vsl'}"
- בלוקים קיימים: ${JSON.stringify(page.blocks || [])}

צור עיצוב חדש ומרענן לדף הנחיתה. החזר אובייקט JSON עם:
1. design - אובייקט עיצוב עם:
   - bgColor (צבע רקע hex כהה ומקצועי)
   - bgColor2 (צבע שני לגרדיאנט)
   - accentColor (צבע בולט לכפתורים)
   - textColor (צבע טקסט - לרוב לבן)
   - fontFamily (גופן עברי: Heebo, Rubik, Assistant, Frank Ruhl Libre, או Noto Sans Hebrew)
   - headingSize (2xl/3xl/4xl/5xl/6xl)
   - fontWeight (normal/semibold/bold/black)
   - textAlign (center/right)
   - borderRadius (none/md/xl/2xl/3xl)
   - btnStyle (solid/outline/gradient)
   - customCss (CSS נוסף אופציונלי, string ריק אם לא צריך)
2. headline - כותרת חדשה ממירה (בעברית, קצרה ומשכנעת)
3. subheadline - כותרת משנה חדשה (בעברית, מסבירה את הערך)
4. cta_text - טקסט כפתור חדש (בעברית, קורא לפעולה)
5. blocks - מערך של 2-4 בלוקים מסוגים: text (עם title ו-content), bullet (עם title, items כ-string מופרד ב-newline, ו-icon מתוך check/star/arrow/fire/diamond), testimonial (עם content, author, role, stars)

תהיה יצירתי! תבחר צבעים שונים מהמקוריים, עיצוב מודרני ופרמיום. שמור על הנושא המקורי של הדף אבל שפר את הקופי והעיצוב.`;

    const result = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: "object",
        properties: {
          design: {
            type: "object",
            properties: {
              bgColor: { type: "string" },
              bgColor2: { type: "string" },
              accentColor: { type: "string" },
              textColor: { type: "string" },
              fontFamily: { type: "string" },
              headingSize: { type: "string" },
              fontWeight: { type: "string" },
              textAlign: { type: "string" },
              borderRadius: { type: "string" },
              btnStyle: { type: "string" },
              customCss: { type: "string" },
            }
          },
          headline: { type: "string" },
          subheadline: { type: "string" },
          cta_text: { type: "string" },
          blocks: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                type: { type: "string" },
                title: { type: "string" },
                content: { type: "string" },
                items: { type: "string" },
                icon: { type: "string" },
                author: { type: "string" },
                role: { type: "string" },
                stars: { type: "number" },
              }
            }
          }
        }
      }
    });

    // Add IDs to blocks if missing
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

  const bg = design.bgColor2
    ? `linear-gradient(135deg, ${design.bgColor || '#1e1b4b'}, ${design.bgColor2})`
    : design.bgColor || '#1e1b4b';
  const accent = design.accentColor || '#6366f1';
  const textColor = design.textColor || '#ffffff';
  const font = design.fontFamily || 'Heebo';
  const headingSizeMap = { '2xl': '1.5rem', '3xl': '1.875rem', '4xl': '2.25rem', '5xl': '3rem', '6xl': '3.75rem' };
  const headingSize = headingSizeMap[design.headingSize || '4xl'];
  const fontWeightMap = { normal: 400, semibold: 600, bold: 700, black: 900 };
  const fontWeight = fontWeightMap[design.fontWeight || 'black'];
  const align = design.textAlign || 'center';
  const radiusMap = { none: '0', md: '8px', xl: '12px', '2xl': '16px', '3xl': '24px' };
  const btnRadius = radiusMap[design.borderRadius || 'xl'] || '12px';

  const btnStyle = design.btnStyle || 'solid';
  const btnCss = btnStyle === 'outline'
    ? { background: 'transparent', border: `2px solid ${accent}`, color: accent }
    : btnStyle === 'gradient'
    ? { background: `linear-gradient(135deg, ${accent}, ${design.bgColor || '#1e1b4b'})`, border: 'none', color: '#fff' }
    : { background: accent, border: 'none', color: '#fff' };

  const iconMap = { check: '✅', star: '⭐', arrow: '➡️', fire: '🔥', diamond: '💎' };

  // Load custom font if not Hebrew
  const hebrewFonts = ['Heebo', 'Assistant', 'Rubik', 'Frank Ruhl Libre', 'Noto Sans Hebrew'];
  const fontUrl = hebrewFonts.includes(font)
    ? `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}:wght@400;600;700;900&display=swap`
    : `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}:wght@400;600;700;900&display=swap`;

  return (
    <div dir="rtl" style={{ fontFamily: `'${font}', sans-serif` }}>
      <link rel="stylesheet" href={fontUrl} />
      {design.customCss && <style>{design.customCss}</style>}

      {/* Preview banner */}
      <div className="bg-yellow-400 text-yellow-900 text-sm font-semibold py-2 px-4 text-center flex items-center justify-center gap-3 flex-wrap">
        <span>👁️ תצוגה מקדימה — כך ייראה הדף ללקוחות שלך</span>
        <button
          onClick={handleRedesign}
          disabled={redesigning}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {redesigning ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              מעצב מחדש...
            </>
          ) : (
            <>
              <Wand2 className="w-3.5 h-3.5" />
              נסה לעצב מחדש
            </>
          )}
        </button>
        <button onClick={() => window.close()} className="underline text-xs hover:text-yellow-800">סגור</button>
      </div>

      <div className="lp-wrapper min-h-screen" style={{ background: bg, color: textColor }}>
        <div className="py-12 px-6 max-w-3xl mx-auto" style={{ textAlign: align }}>

          {design.logoUrl && (
            <div style={{ marginBottom: '1.5rem', textAlign: design.logoAlign || 'center' }}>
              <img src={design.logoUrl} alt="לוגו" style={{ height: '70px', maxWidth: '220px', objectFit: 'contain', display: 'inline-block' }} />
            </div>
          )}

          {page.headline && (
            <h1 style={{ fontSize: headingSize, fontWeight, color: textColor, marginBottom: '1rem', lineHeight: 1.2 }}>
              {page.headline}
            </h1>
          )}
          {page.subheadline && (
            <p style={{ color: textColor + 'cc', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: 1.6 }}>
              {page.subheadline}
            </p>
          )}

          {/* Content blocks */}
          {blocks.map((block) => (
            <div key={block.id} style={{ marginBottom: '2rem', textAlign: 'right' }}>
              {block.type === 'text' && (
                <div>
                  {block.title && (
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: accent, marginBottom: '0.5rem' }}>{block.title}</h3>
                  )}
                  <p style={{ color: textColor + 'cc', lineHeight: 1.7 }}>{block.content}</p>
                </div>
              )}

              {block.type === 'bullet' && (
                <div>
                  {block.title && (
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: textColor }}>{block.title}</h3>
                  )}
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {(block.items || '').split('\n').filter(Boolean).map((item, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.625rem', fontSize: '1rem' }}>
                        <span>{iconMap[block.icon || 'check']}</span>
                        <span style={{ color: textColor }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {block.type === 'testimonial' && (
                <div style={{
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: btnRadius,
                  padding: '1.5rem',
                  borderRight: `4px solid ${accent}`,
                  textAlign: 'right'
                }}>
                  <p style={{ fontSize: '1.05rem', fontStyle: 'italic', marginBottom: '0.75rem', color: textColor }}>"{block.content}"</p>
                  <p style={{ fontWeight: 700, color: accent }}>{block.author}</p>
                  {block.role && <p style={{ fontSize: '0.8rem', color: textColor + '99' }}>{block.role}</p>}
                  <div style={{ marginTop: '0.5rem', fontSize: '1rem' }}>{'⭐'.repeat(block.stars || 5)}</div>
                </div>
              )}

              {block.type === 'image' && block.src && (
                <div style={{ textAlign: 'center' }}>
                  <img src={block.src} alt={block.caption || ''} style={{ width: '100%', borderRadius: btnRadius, maxHeight: '400px', objectFit: 'cover' }} />
                  {block.caption && <p style={{ fontSize: '0.85rem', color: textColor + '88', marginTop: '0.5rem' }}>{block.caption}</p>}
                </div>
              )}

              {block.type === 'video' && block.src && (
                <div style={{ borderRadius: btnRadius, overflow: 'hidden', aspectRatio: '16/9' }}>
                  <iframe src={block.src} width="100%" height="100%" frameBorder="0" allowFullScreen style={{ display: 'block' }} title="video" />
                </div>
              )}

              {block.type === 'code' && block.content && (
                <div dangerouslySetInnerHTML={{ __html: block.content }} />
              )}
            </div>
          ))}

          {/* Lead form */}
          <LeadForm
            form={form}
            setForm={setForm}
            onSubmit={handleSubmit}
            submitted={submitted}
            ctaText={page.cta_text}
            accent={accent}
            textColor={textColor}
            btnCss={btnCss}
            btnRadius={btnRadius}
            font={font}
          />
        </div>
      </div>
    </div>
  );
}

function LeadForm({ form, setForm, onSubmit, submitted, ctaText, accent, textColor, btnCss, btnRadius, font }) {
  if (submitted) {
    return (
      <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: btnRadius, padding: '2rem', textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: textColor, marginBottom: '0.5rem' }}>תודה!</h3>
        <p style={{ color: textColor + 'cc' }}>פרטיך נשלחו בהצלחה, ניצור איתך קשר בקרוב.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} style={{ background: 'rgba(255,255,255,0.12)', borderRadius: btnRadius, padding: '1.75rem' }}>
      <p style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '1rem', color: textColor }}>השאר פרטים ונחזור אליך</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              border: 'none',
              background: 'rgba(255,255,255,0.85)',
              color: '#111827',
              fontSize: '0.875rem',
              fontFamily: `'${font}', sans-serif`,
              boxSizing: 'border-box',
              outline: 'none',
            }}
          />
        ))}
        <button
          type="submit"
          style={{
            ...btnCss,
            borderRadius: btnRadius,
            padding: '0.875rem',
            fontSize: '1rem',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: `'${font}', sans-serif`,
            width: '100%',
            transition: 'opacity 0.15s',
          }}
          onMouseOver={e => e.currentTarget.style.opacity = '0.85'}
          onMouseOut={e => e.currentTarget.style.opacity = '1'}
        >
          {ctaText || 'השאר פרטים'}
        </button>
      </div>
    </form>
  );
}
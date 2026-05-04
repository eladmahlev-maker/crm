import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  { q: 'האם צריך ידע טכני?', a: 'לא! המערכת בנויה בדיוק בשביל אנשים ללא רקע טכני. הכל drag & drop ו-AI שעושה את העבודה בשבילך.' },
  { q: 'מה קורה אחרי 14 הימים החינמיים?', a: 'אם המסלול מתאים לך — תמשיך לתשלום חודשי. אם לא — הכל נעלם ואתה לא משלם שקל. ללא כרטיס אשראי בהרשמה.' },
  { q: 'איך עובד ה-AI?', a: 'ה-AI שלנו יוצר דפי נחיתה, כותב תוכן, מעצב דפי ביו, ובונה קמפיינים אימייל — הכל בעברית, בקליק אחד. אתה רק עונה על כמה שאלות.' },
  { q: 'אני יכול לחבר דומיין משלי?', a: 'כמובן! כל המסלולים תומכים בדומיין מותאם אישית. פשוט מכוון CNAME ובתוך דקות האתר / דף הנחיתה שלך פעילים.' },
  { q: 'האם יש תמיכה בעברית?', a: 'כל המערכת בנויה מהיסוד בעברית — הממשק, ה-AI, התבניות, התמיכה. RTL מלא.' },
  { q: 'מה ההבדל ביניכם ל-Wix / WordPress?', a: 'אנחנו All-in-One: אתר + CRM + דיוור + קורסים + חנות + דפי נחיתה. במקום להרכיב פלאגינים — הכל מובנה ומסונכרן. ו-AI שבונה לך הכל.' },
  { q: 'יש התחייבות?', a: 'בכלל לא. תשלום חודשי, ביטול בלחיצה. ללא חוזים, ללא עמלות ביטול.' },
];

export default function LandingFAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section id="faq" style={{ padding: '120px 24px', position: 'relative' }}>
      <div style={{ maxWidth: 740, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span style={{ display: 'inline-block', fontSize: 12, fontWeight: 700, color: '#a5b4fc', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16, background: 'rgba(99,102,241,0.12)', padding: '6px 16px', borderRadius: 100, border: '1px solid rgba(99,102,241,0.2)' }}>
            שאלות נפוצות
          </span>
          <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 900, letterSpacing: '-0.03em', color: '#fff' }}>
            יש שאלות? יש תשובות
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {FAQS.map((faq, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={i} style={{
                borderRadius: 16, overflow: 'hidden',
                background: isOpen ? 'rgba(99,102,241,0.06)' : 'rgba(255,255,255,0.025)',
                border: `1px solid ${isOpen ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.06)'}`,
                transition: 'all 0.3s ease',
              }}>
                <button onClick={() => setOpenIdx(isOpen ? null : i)} style={{
                  width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '20px 24px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'right',
                }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: isOpen ? '#a5b4fc' : '#fff', flex: 1, paddingLeft: 16 }}>{faq.q}</span>
                  <ChevronDown size={18} color={isOpen ? '#a5b4fc' : 'rgba(255,255,255,0.3)'} style={{ transition: 'transform 0.3s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', flexShrink: 0 }} />
                </button>
                {isOpen && (
                  <div style={{ padding: '0 24px 20px' }}>
                    <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, margin: 0 }}>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
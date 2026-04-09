import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { ArrowRight, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TEMPLATE_STYLES = {
  vsl: { bg: 'from-gray-900 to-gray-800', accent: '#3b82f6' },
  hero: { bg: 'from-blue-900 to-blue-800', accent: '#60a5fa' },
  testimonial: { bg: 'from-purple-900 to-purple-800', accent: '#a78bfa' },
  minimal: { bg: 'from-white to-gray-50', accent: '#3b82f6', dark: false },
  splitscreen: { bg: 'from-slate-900 to-slate-800', accent: '#38bdf8' },
  countdown: { bg: 'from-red-900 to-orange-800', accent: '#f97316' },
  grid: { bg: 'from-indigo-900 to-indigo-800', accent: '#818cf8' },
  social: { bg: 'from-green-900 to-emerald-800', accent: '#34d399' },
  quiz: { bg: 'from-pink-900 to-pink-800', accent: '#f472b6' },
  long: { bg: 'from-gray-800 to-gray-900', accent: '#9ca3af' },
};

export default function LandingPagePreview() {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '' });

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

  const style = TEMPLATE_STYLES[page.template] || TEMPLATE_STYLES.vsl;
  const isDark = style.dark !== false;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${style.bg} flex flex-col`} dir="rtl">
      {/* Preview banner */}
      <div className="bg-yellow-400 text-yellow-900 text-sm font-semibold py-2 px-4 text-center flex items-center justify-center gap-2">
        <span>👁️ תצוגה מקדימה — כך ייראה הדף ללקוחות שלך</span>
        <button onClick={() => window.close()} className="underline text-xs">סגור</button>
      </div>

      {/* Page content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
          {page.template === 'vsl' && (
            <div className="text-center">
              <h1 className={`text-4xl md:text-5xl font-black mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {page.headline || 'הכותרת שלך כאן'}
              </h1>
              <p className={`text-lg mb-8 max-w-xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {page.subheadline || 'תיאור קצר שמסביר את הערך שלך'}
              </p>
              <div className={`rounded-2xl aspect-video mb-8 flex items-center justify-center text-6xl ${isDark ? 'bg-black/30' : 'bg-gray-100'}`}>
                🎥
              </div>
              <LeadForm form={form} setForm={setForm} onSubmit={handleSubmit} submitted={submitted} ctaText={page.cta_text} accent={style.accent} isDark={isDark} />
            </div>
          )}

          {page.template !== 'vsl' && (
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className={`text-4xl md:text-5xl font-black mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {page.headline || 'הכותרת שלך כאן'}
                </h1>
                <p className={`text-lg mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {page.subheadline || 'תיאור קצר שמסביר את הערך שלך'}
                </p>
                <div className={`rounded-2xl h-48 flex items-center justify-center text-5xl ${isDark ? 'bg-black/20' : 'bg-gray-100'}`}>
                  {({ vsl:'🎥',hero:'🖼️',testimonial:'⭐',minimal:'✨',splitscreen:'📐',countdown:'⏰',grid:'🔲',social:'🏆',quiz:'❓',long:'📄' })[page.template] || '🌐'}
                </div>
              </div>
              <div>
                <LeadForm form={form} setForm={setForm} onSubmit={handleSubmit} submitted={submitted} ctaText={page.cta_text} accent={style.accent} isDark={isDark} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function LeadForm({ form, setForm, onSubmit, submitted, ctaText, accent, isDark }) {
  if (submitted) {
    return (
      <div className="bg-white/10 backdrop-blur rounded-2xl p-8 text-center">
        <div className="text-5xl mb-4">🎉</div>
        <h3 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>תודה!</h3>
        <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>פרטיך נשלחו בהצלחה, ניצור איתך קשר בקרוב.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`rounded-2xl p-6 space-y-4 ${isDark ? 'bg-white/10 backdrop-blur' : 'bg-white shadow-xl border'}`}>
      <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>השאר פרטים ונחזור אליך</h3>
      <input
        type="text"
        placeholder="שם מלא *"
        value={form.name}
        onChange={e => setForm({...form, name: e.target.value})}
        required
        className="w-full px-4 py-3 rounded-xl border bg-white/80 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 text-sm"
        style={{ focusRingColor: accent }}
      />
      <input
        type="tel"
        placeholder="טלפון *"
        value={form.phone}
        onChange={e => setForm({...form, phone: e.target.value})}
        required
        className="w-full px-4 py-3 rounded-xl border bg-white/80 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 text-sm"
      />
      <input
        type="email"
        placeholder="אימייל (אופציונלי)"
        value={form.email}
        onChange={e => setForm({...form, email: e.target.value})}
        className="w-full px-4 py-3 rounded-xl border bg-white/80 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 text-sm"
      />
      <button
        type="submit"
        className="w-full py-3 rounded-xl font-bold text-white text-base transition-all hover:opacity-90 active:scale-95"
        style={{ background: accent }}
      >
        {ctaText || 'השאר פרטים'}
      </button>
    </form>
  );
}
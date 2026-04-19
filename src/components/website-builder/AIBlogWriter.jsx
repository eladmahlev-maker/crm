import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { X, Sparkles, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';

const TONES = ['מקצועי', 'ידידותי', 'שיווקי', 'אינפורמטיבי', 'סמכותי'];
const LENGTHS = [
  { label: 'קצר (500 מילים)', value: 500 },
  { label: 'בינוני (1000 מילים)', value: 1000 },
  { label: 'מפורט (2000 מילים)', value: 2000 },
];

export default function AIBlogWriter({ websiteId, onPostCreated, onClose }) {
  const [step, setStep] = useState('form'); // form | generating | result
  const [form, setForm] = useState({
    topic: '',
    keywords: '',
    tone: 'מקצועי',
    length: 1000,
    businessContext: '',
  });
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [showSEO, setShowSEO] = useState(false);
  const [saving, setSaving] = useState(false);

  const generate = async () => {
    if (!form.topic.trim()) return;
    setStep('generating');

    const prompt = `אתה מומחה SEO ועורך תוכן מוביל בישראל. כתוב פוסט בלוג מקיף בעברית על הנושא: "${form.topic}".

הנחיות:
- מילות מפתח לשילוב: ${form.keywords || 'בחר בעצמך מילות מפתח רלוונטיות'}
- אורך: כ-${form.length} מילים
- טון: ${form.tone}
- הקשר עסקי: ${form.businessContext || 'עסק כללי'}
- השתמש במבנה כותרות היררכי (H1 ראשי, H2 לפרקים, H3 לתתי-נושאים)
- כלול מבוא מושך, גוף מפורט עם דוגמאות, ומסקנה עם קריאה לפעולה
- הפוסט צריך לספק ערך אמיתי לקורא ולהיות עשיר בתוכן

פורמט HTML בלבד עם תגיות h1, h2, h3, p, ul, li, strong. ללא DOCTYPE/html/body/head.`;

    const seoPrompt = `בהתבסס על הנושא "${form.topic}" ומילות המפתח "${form.keywords}", צור:
1. כותרת SEO אופטימלית (עד 60 תווים)
2. תיאור meta מושך (עד 160 תווים)
3. 5 מילות מפתח נוספות רלוונטיות
4. כותרת רשתות חברתיות (OG title)
5. slug מומלץ לURL

החזר JSON בלבד.`;

    const [contentResult, seoResult] = await Promise.all([
      base44.integrations.Core.InvokeLLM({
        prompt,
        model: 'claude_sonnet_4_6',
      }),
      base44.integrations.Core.InvokeLLM({
        prompt: seoPrompt,
        response_json_schema: {
          type: 'object',
          properties: {
            seo_title: { type: 'string' },
            meta_description: { type: 'string' },
            keywords: { type: 'array', items: { type: 'string' } },
            og_title: { type: 'string' },
            slug: { type: 'string' },
          },
        },
      }),
    ]);

    // Extract title from H1
    const h1Match = contentResult.match(/<h1[^>]*>(.*?)<\/h1>/i);
    const title = h1Match ? h1Match[1].replace(/<[^>]+>/g, '') : form.topic;

    setResult({
      title,
      content: contentResult,
      seo: seoResult,
    });
    setStep('result');
  };

  const copyContent = () => {
    navigator.clipboard.writeText(result.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const savePost = async () => {
    setSaving(true);
    await base44.entities.BlogPost.create({
      website_id: websiteId,
      title: result.title,
      content: result.content,
      excerpt: result.seo?.meta_description || '',
      slug: result.seo?.slug || result.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '') + '-' + Date.now(),
      category: form.topic,
      status: 'draft',
      published_date: new Date().toISOString().split('T')[0],
    });
    setSaving(false);
    onPostCreated();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" dir="rtl">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-white font-bold text-sm">כותב תוכן AI</h2>
              <p className="text-gray-500 text-xs">יצירת פוסט בלוג מותאם SEO</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-300 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* FORM */}
          {step === 'form' && (
            <div className="p-5 space-y-4">
              <div>
                <Label className="text-xs text-gray-400 mb-1.5 block">נושא הפוסט *</Label>
                <Input
                  value={form.topic}
                  onChange={e => setForm(f => ({ ...f, topic: e.target.value }))}
                  placeholder="לדוגמה: 5 טיפים לשיווק דיגיטלי לעסקים קטנים"
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-600 h-9"
                  autoFocus
                />
              </div>

              <div>
                <Label className="text-xs text-gray-400 mb-1.5 block">מילות מפתח (אופציונלי, מופרדות בפסיק)</Label>
                <Input
                  value={form.keywords}
                  onChange={e => setForm(f => ({ ...f, keywords: e.target.value }))}
                  placeholder="שיווק דיגיטלי, קידום אתרים, SEO"
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-600 h-9"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs text-gray-400 mb-1.5 block">טון הכתיבה</Label>
                  <div className="flex flex-wrap gap-1.5">
                    {TONES.map(t => (
                      <button
                        key={t}
                        onClick={() => setForm(f => ({ ...f, tone: t }))}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${
                          form.tone === t
                            ? 'border-indigo-500 bg-indigo-500/20 text-indigo-300'
                            : 'border-gray-700 text-gray-500 hover:border-gray-500 hover:text-gray-300'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-xs text-gray-400 mb-1.5 block">אורך הפוסט</Label>
                  <div className="space-y-1">
                    {LENGTHS.map(l => (
                      <button
                        key={l.value}
                        onClick={() => setForm(f => ({ ...f, length: l.value }))}
                        className={`w-full text-right px-2.5 py-1.5 rounded-lg text-xs border transition-all ${
                          form.length === l.value
                            ? 'border-indigo-500 bg-indigo-500/20 text-indigo-300'
                            : 'border-gray-700 text-gray-500 hover:border-gray-500 hover:text-gray-300'
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-xs text-gray-400 mb-1.5 block">הקשר עסקי (אופציונלי)</Label>
                <Textarea
                  value={form.businessContext}
                  onChange={e => setForm(f => ({ ...f, businessContext: e.target.value }))}
                  placeholder="תאר בקצרה את העסק, קהל היעד, ומה ייחודי בך..."
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-600 resize-none text-xs h-16"
                />
              </div>

              <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-3 text-xs text-indigo-300">
                <span className="font-semibold">✨ AI מתקדם:</span> הפוסט ייווצר עם כותרות H1-H3, מילות מפתח משולבות, meta description, ו-slug לURL — הכל מותאם ל-SEO.
              </div>
            </div>
          )}

          {/* GENERATING */}
          {step === 'generating' && (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center animate-pulse" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div className="text-center">
                <p className="text-white font-semibold">הAI כותב את הפוסט שלך...</p>
                <p className="text-gray-500 text-xs mt-1">מחקר מילות מפתח + כתיבה + אופטימיזציית SEO</p>
              </div>
              <div className="flex gap-1 mt-2">
                {[0,1,2].map(i => (
                  <div key={i} className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          )}

          {/* RESULT */}
          {step === 'result' && result && (
            <div className="p-5 space-y-4">
              {/* SEO Panel */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden">
                <button
                  onClick={() => setShowSEO(!showSEO)}
                  className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-white hover:bg-gray-700/30 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-green-400">✓</span> נתוני SEO נוצרו
                  </span>
                  {showSEO ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>
                {showSEO && result.seo && (
                  <div className="px-4 pb-4 space-y-2 border-t border-gray-700/50 pt-3">
                    {[
                      { label: 'כותרת SEO', value: result.seo.seo_title },
                      { label: 'Meta Description', value: result.seo.meta_description },
                      { label: 'Slug', value: result.seo.slug },
                      { label: 'מילות מפתח', value: result.seo.keywords?.join(', ') },
                    ].map(item => item.value && (
                      <div key={item.label}>
                        <span className="text-[10px] text-gray-500 font-semibold uppercase">{item.label}</span>
                        <p className="text-xs text-gray-300 mt-0.5 bg-gray-900/50 rounded-lg px-2 py-1">{item.value}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Content Preview */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-xs text-gray-400">תוכן הפוסט</Label>
                  <button onClick={copyContent} className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                    {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copied ? 'הועתק!' : 'העתק HTML'}
                  </button>
                </div>
                <div
                  className="bg-white rounded-xl p-4 max-h-64 overflow-y-auto text-sm text-gray-800 leading-relaxed"
                  dir="rtl"
                  dangerouslySetInnerHTML={{ __html: result.content }}
                  style={{ fontFamily: 'Heebo, sans-serif' }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-800 shrink-0 flex gap-2">
          {step === 'form' && (
            <>
              <Button
                onClick={generate}
                disabled={!form.topic.trim()}
                className="flex-1 gap-2"
                style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
              >
                <Sparkles className="w-4 h-4" />
                צור פוסט עם AI
              </Button>
              <Button onClick={onClose} variant="outline" size="sm" className="border-gray-700 text-gray-400">ביטול</Button>
            </>
          )}
          {step === 'result' && (
            <>
              <Button onClick={savePost} disabled={saving} className="flex-1" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                {saving ? 'שומר...' : '💾 שמור כטיוטה'}
              </Button>
              <Button onClick={() => setStep('form')} variant="outline" size="sm" className="border-gray-700 text-gray-400">
                כתוב מחדש
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
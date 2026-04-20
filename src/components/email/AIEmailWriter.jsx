import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

export default function AIEmailWriter({ onGenerated }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fields, setFields] = useState({
    business_name: '',
    product: '',
    benefit: '',
    cta: '',
    tone: 'professional',
  });

  const TONES = [
    { value: 'professional', label: 'מקצועי' },
    { value: 'friendly', label: 'ידידותי' },
    { value: 'urgent', label: 'דחוף / מוגבל בזמן' },
    { value: 'inspiring', label: 'מעורר השראה' },
  ];

  const generate = async () => {
    if (!fields.product) return;
    setLoading(true);
    try {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `אתה מומחה לשיווק במייל. כתוב מייל שיווקי מקצועי בעברית.

פרטים:
- שם העסק: ${fields.business_name || 'העסק שלנו'}
- מוצר/שירות: ${fields.product}
- יתרון עיקרי / מה הלקוח מרוויח: ${fields.benefit || 'פתרון מושלם'}
- קריאה לפעולה: ${fields.cta || 'צור קשר עכשיו'}
- טון: ${fields.tone}

דרישות:
1. התחל עם "שלום {{name}}," (בדיוק כך, עם {{name}})
2. פסקת פתיחה קצרה ומושכת
3. הסבר ברור על המוצר/שירות ומה הלקוח מרוויח
4. 2-3 יתרונות בולטים (ניתן להשתמש בסימן ✓)
5. קריאה לפעולה ברורה ומשכנעת
6. סגירה חמה

החזר JSON עם שני שדות בדיוק:
- subject: נושא המייל (מפתה, עד 60 תווים)
- content: גוף המייל (טקסט רגיל עם ירידות שורה, ללא HTML)`,
        response_json_schema: {
          type: 'object',
          properties: {
            subject: { type: 'string' },
            content: { type: 'string' },
          },
        },
      });
      onGenerated(result.subject, result.content);
      setOpen(false);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <div className="border border-primary/30 rounded-xl bg-primary/5 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-2 px-4 py-3 text-right hover:bg-primary/10 transition-colors"
      >
        <Sparkles className="w-4 h-4 text-primary flex-shrink-0" />
        <span className="text-sm font-semibold text-primary flex-1">כתוב מייל עם AI</span>
        {open ? <ChevronUp className="w-4 h-4 text-primary" /> : <ChevronDown className="w-4 h-4 text-primary" />}
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-primary/20">
          <p className="text-[11px] text-muted-foreground pt-3">מלא את הפרטים ו-AI יכתוב עבורך מייל שיווקי מושלם</p>

          <div>
            <Label className="text-xs text-muted-foreground mb-1 block">שם העסק</Label>
            <Input
              value={fields.business_name}
              onChange={e => setFields(f => ({ ...f, business_name: e.target.value }))}
              placeholder="לדוגמה: סטודיו פיטנס של ליאת"
              className="h-8 text-sm"
            />
          </div>

          <div>
            <Label className="text-xs text-muted-foreground mb-1 block">מוצר / שירות *</Label>
            <Input
              value={fields.product}
              onChange={e => setFields(f => ({ ...f, product: e.target.value }))}
              placeholder="לדוגמה: קורס אונליין לירידה במשקל"
              className="h-8 text-sm"
            />
          </div>

          <div>
            <Label className="text-xs text-muted-foreground mb-1 block">מה הלקוח מרוויח / יתרון עיקרי</Label>
            <Input
              value={fields.benefit}
              onChange={e => setFields(f => ({ ...f, benefit: e.target.value }))}
              placeholder="לדוגמה: לרדת 5 ק״ג תוך 30 יום מהבית"
              className="h-8 text-sm"
            />
          </div>

          <div>
            <Label className="text-xs text-muted-foreground mb-1 block">קריאה לפעולה</Label>
            <Input
              value={fields.cta}
              onChange={e => setFields(f => ({ ...f, cta: e.target.value }))}
              placeholder="לדוגמה: הירשם עכשיו ב-50% הנחה"
              className="h-8 text-sm"
            />
          </div>

          <div>
            <Label className="text-xs text-muted-foreground mb-2 block">טון המייל</Label>
            <div className="flex flex-wrap gap-1.5">
              {TONES.map(t => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setFields(f => ({ ...f, tone: t.value }))}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                    fields.tone === t.value
                      ? 'bg-primary text-white border-primary'
                      : 'border-border text-muted-foreground hover:border-muted-foreground'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <Button
            type="button"
            onClick={generate}
            disabled={loading || !fields.product}
            className="w-full gap-2"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
          >
            <Sparkles className="w-4 h-4" />
            {loading ? 'כותב מייל...' : 'צור מייל עם AI'}
          </Button>
        </div>
      )}
    </div>
  );
}
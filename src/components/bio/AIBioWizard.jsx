import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Sparkles, Loader2, ChevronDown, ChevronUp } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

export default function AIBioWizard({ page, onGenerated }) {
  const [open, setOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [fields, setFields] = useState({
    profession: '',
    style: 'professional',
    links: '',
    socials: '',
  });

  const STYLES = [
    { value: 'professional', label: 'מקצועי' },
    { value: 'creative', label: 'יצירתי' },
    { value: 'minimal', label: 'מינימליסטי' },
    { value: 'bold', label: 'נועז' },
  ];

  const generate = async () => {
    if (!fields.profession) return;
    setLoading(true);
    try {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `צור דף ביו מקצועי ומרשים לאדם הבא:
שם: ${page.display_name}
עיסוק / תחום: ${fields.profession}
סגנון רצוי: ${fields.style}
קישורים שיש לו: ${fields.links || 'לא צוין'}
רשתות חברתיות: ${fields.socials || 'לא צוין'}

החזר JSON עם המבנה הבא:
{
  "bio": "תיאור קצר ומושך עד 120 תווים",
  "blocks": [
    { "type": "link", "id": "b1", "label": "...", "url": "#", "icon": "🔗" },
    { "type": "text", "id": "b2", "text": "..." },
    { "type": "social", "id": "b3", "links": [{"platform": "instagram", "url": "#"}] }
  ],
  "design": {
    "bgGradient": "linear-gradient(135deg, #... 0%, #... 100%)",
    "accentColor": "#hexcolor",
    "textColor": "#ffffff",
    "btnStyle": "rounded"
  }
}

הנחיות:
- צור 4-7 בלוקים מגוונים ורלוונטיים לתחום
- הצע עיצוב שמתאים לסגנון הרצוי
- כותרות הכפתורים בעברית
- השתמש בקישורי # אמיתיים שיוחלפו אח"כ`,
        response_json_schema: {
          type: 'object',
          properties: {
            bio: { type: 'string' },
            blocks: { type: 'array', items: { type: 'object' } },
            design: { type: 'object' },
          },
        },
      });

      onGenerated(
        result.blocks || [],
        result.design || null,
        result.bio ? { bio: result.bio } : {}
      );
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="border border-primary/20 rounded-xl bg-primary/5 p-6 flex flex-col items-center gap-3">
        <Loader2 className="w-6 h-6 text-primary animate-spin" />
        <p className="text-sm font-semibold text-primary">יוצר דף ביו מרהיב...</p>
      </div>
    );
  }

  return (
    <div className="border border-primary/30 rounded-xl bg-primary/5 overflow-hidden">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center gap-2 px-4 py-3 hover:bg-primary/10 transition-colors"
      >
        <Sparkles className="w-4 h-4 text-primary" />
        <span className="text-sm font-semibold text-primary flex-1 text-right">צור דף ביו עם AI</span>
        {open ? <ChevronUp className="w-4 h-4 text-primary" /> : <ChevronDown className="w-4 h-4 text-primary" />}
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-primary/20">
          <p className="text-[11px] text-muted-foreground pt-3">ה-AI יצור בשבילך עיצוב, בלוקים ותיאור מותאמים</p>

          <div>
            <Label className="text-xs text-muted-foreground mb-1 block">עיסוק / תחום *</Label>
            <Input
              value={fields.profession}
              onChange={e => setFields(f => ({ ...f, profession: e.target.value }))}
              placeholder="קואץ׳ עסקי, צלם חתונות, מאמן כושר..."
              className="h-8 text-sm"
            />
          </div>

          <div>
            <Label className="text-xs text-muted-foreground mb-2 block">סגנון</Label>
            <div className="flex flex-wrap gap-1.5">
              {STYLES.map(s => (
                <button
                  key={s.value}
                  onClick={() => setFields(f => ({ ...f, style: s.value }))}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${fields.style === s.value ? 'bg-primary text-white border-primary' : 'border-border text-muted-foreground hover:border-muted-foreground'}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-xs text-muted-foreground mb-1 block">קישורים שיש לך (אופציונלי)</Label>
            <Input
              value={fields.links}
              onChange={e => setFields(f => ({ ...f, links: e.target.value }))}
              placeholder="אתר, דף פייסבוק, קורס, חנות..."
              className="h-8 text-sm"
            />
          </div>

          <Button
            onClick={generate}
            disabled={!fields.profession}
            className="w-full gap-2"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
          >
            <Sparkles className="w-4 h-4" />
            צור דף ביו
          </Button>
        </div>
      )}
    </div>
  );
}
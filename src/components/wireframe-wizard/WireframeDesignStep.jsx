import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ArrowRight, Loader2, Palette, Link as LinkIcon, Wand2 } from 'lucide-react';

const STYLES = [
  { id: 'modern', label: 'מודרני ונקי', desc: 'מינימליסטי, רווחים נדיבים, צבעים שקטים', emoji: '✨' },
  { id: 'bold', label: 'נועז וצבעוני', desc: 'צבעים חזקים, גרדיאנטים, אנימציות', emoji: '🎨' },
  { id: 'elegant', label: 'אלגנטי ופרימיום', desc: 'כהה, זהוב, טיפוגרפיה יוקרתית', emoji: '👑' },
  { id: 'playful', label: 'שובב וצעיר', desc: 'צבעים פסטליים, אייקונים, עיגולים', emoji: '🌈' },
  { id: 'corporate', label: 'עסקי ורציני', desc: 'כחול, אפור, מבני ומקצועי', emoji: '🏢' },
  { id: 'dark', label: 'כהה ועוצמתי', desc: 'רקע שחור, ניאון, מודרני וטכנולוגי', emoji: '🌑' },
];

const PALETTES = [
  { id: 'indigo', colors: ['#6366f1', '#a855f7'], label: 'אינדיגו-סגול' },
  { id: 'emerald', colors: ['#10b981', '#06b6d4'], label: 'ירוק-טורקיז' },
  { id: 'rose', colors: ['#ec4899', '#f43f5e'], label: 'ורוד-אדום' },
  { id: 'amber', colors: ['#f59e0b', '#ef4444'], label: 'אמבר-אדום' },
  { id: 'slate', colors: ['#0f172a', '#475569'], label: 'אפור עסקי' },
  { id: 'navy', colors: ['#1e3a8a', '#3b82f6'], label: 'כחול נייבי' },
];

export default function WireframeDesignStep({ businessInfo, sections, onBack, onGenerate, loading }) {
  const [style, setStyle] = useState('modern');
  const [palette, setPalette] = useState('indigo');
  const [referenceUrl, setReferenceUrl] = useState('');
  const [designNotes, setDesignNotes] = useState('');

  const handleGenerate = () => {
    onGenerate({ style, palette, referenceUrl, designNotes });
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="px-8 py-5 border-b border-border bg-card flex items-center justify-between">
        <div>
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">שלב 3 — עיצוב</div>
          <h2 className="text-xl font-bold text-foreground">עכשיו נעצב את האתר שלך</h2>
          <p className="text-sm text-muted-foreground mt-1">בחר סגנון או הדבק רפרנס — ה-AI יעצב את האתר</p>
        </div>
        <Button variant="outline" onClick={onBack} className="gap-2">
          <ArrowRight className="w-4 h-4" />
          חזרה לעריכת השלד
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-3xl mx-auto space-y-8">

          {/* Style selection */}
          <div>
            <Label className="text-base font-bold flex items-center gap-2 mb-3">
              <Palette className="w-4 h-4" />
              בחר סגנון עיצוב
            </Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {STYLES.map(s => (
                <button
                  key={s.id}
                  onClick={() => setStyle(s.id)}
                  className={`p-4 rounded-2xl border-2 text-right transition-all ${style === s.id ? 'border-primary bg-primary/5 shadow-glow-sm' : 'border-border hover:border-primary/40'}`}
                >
                  <div className="text-3xl mb-2">{s.emoji}</div>
                  <div className="font-bold text-foreground text-sm">{s.label}</div>
                  <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{s.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Color palette */}
          <div>
            <Label className="text-base font-bold mb-3 block">פלטת צבעים</Label>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {PALETTES.map(p => (
                <button
                  key={p.id}
                  onClick={() => setPalette(p.id)}
                  className={`p-3 rounded-2xl border-2 transition-all ${palette === p.id ? 'border-primary shadow-glow-sm' : 'border-border hover:border-primary/40'}`}
                >
                  <div
                    className="h-12 rounded-xl mb-2"
                    style={{ background: `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})` }}
                  />
                  <div className="text-xs font-semibold text-foreground text-center">{p.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Reference URL */}
          <div>
            <Label className="text-base font-bold flex items-center gap-2 mb-2">
              <LinkIcon className="w-4 h-4" />
              לינק לאתר רפרנס (אופציונלי)
            </Label>
            <Input
              value={referenceUrl}
              onChange={e => setReferenceUrl(e.target.value)}
              placeholder="https://www.apple.com"
              dir="ltr"
            />
            <p className="text-xs text-muted-foreground mt-1.5">ה-AI ינתח את הרפרנס ויעצב בסגנון דומה</p>
          </div>

          {/* Design notes */}
          <div>
            <Label className="text-base font-bold mb-2 block">הערות עיצוב חופשיות (אופציונלי)</Label>
            <Textarea
              value={designNotes}
              onChange={e => setDesignNotes(e.target.value)}
              placeholder="לדוגמה: 'אתר מינימליסטי בסגנון נורדי, עם דגש על תמונות גדולות, בלי הרבה צבעים, וגרדיאנטים בהיר עד סגול'"
              rows={4}
              className="resize-none"
            />
          </div>

          {/* Summary */}
          <div className="p-5 rounded-2xl bg-muted/40 border border-border">
            <div className="text-sm font-semibold text-foreground mb-2">סיכום מה הוויזרד יבנה לך:</div>
            <div className="text-sm text-muted-foreground space-y-1">
              <div>✓ {sections.length} סקשנים מותאמים אישית</div>
              <div>✓ סגנון: {STYLES.find(s => s.id === style)?.label}</div>
              <div>✓ פלטה: {PALETTES.find(p => p.id === palette)?.label}</div>
              {referenceUrl && <div>✓ בהשראת: {referenceUrl}</div>}
            </div>
          </div>
        </div>
      </div>

      <div className="px-8 py-5 border-t border-border bg-card">
        <div className="max-w-3xl mx-auto">
          <Button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full gap-2 h-12 text-base"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                ה-AI מעצב את האתר... זה יכול לקחת רגע
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                בנה לי את האתר!
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
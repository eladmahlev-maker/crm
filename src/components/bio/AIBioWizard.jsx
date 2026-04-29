import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Sparkles, Loader2, ChevronDown, ChevronUp, Briefcase, Palette, Wand2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

// ─── Profession presets ─────────────────────────────────────────────────────
const PROFESSIONS = [
  { value: 'creator',      label: '🎨 יוצר תוכן',          desc: 'אינסטגרם, יוטיוב, טיקטוק' },
  { value: 'coach',        label: '🧠 קואצ׳ / מנטור',      desc: 'ייעוץ אישי / עסקי' },
  { value: 'photographer', label: '📷 צלם',                desc: 'חתונות, מוצרים, אירועים' },
  { value: 'trainer',      label: '🏋️ מאמן כושר',         desc: 'אימון אישי / קבוצתי' },
  { value: 'artist',       label: '🎵 אמן / מוזיקאי',     desc: 'הופעות, אלבומים' },
  { value: 'dj',           label: '🎧 DJ',                  desc: 'אירועים, מסיבות' },
  { value: 'influencer',   label: '⭐ משפיענית',           desc: 'בלוגרית, יוצרת' },
  { value: 'beauty',       label: '💅 יופי / אסתטיקה',    desc: 'איפור, שיער, ציפורניים' },
  { value: 'consultant',   label: '📊 יועץ',               desc: 'עסקים, שיווק, פיננסי' },
  { value: 'realestate',   label: '🏠 מתווך נדל"ן',       desc: 'נכסים, השקעות' },
  { value: 'shop',         label: '🛍️ חנות / מותג',       desc: 'מוצרים, אופנה' },
  { value: 'restaurant',   label: '🍽️ מסעדה / שף',       desc: 'אוכל, קייטרינג' },
  { value: 'designer',     label: '🎨 מעצב',               desc: 'גרפי, אתרים, פנים' },
  { value: 'developer',    label: '💻 מתכנת',              desc: 'פיתוח, אפליקציות' },
  { value: 'speaker',      label: '🎤 מרצה / דובר',       desc: 'הרצאות, סדנאות' },
  { value: 'other',        label: '✨ אחר',                 desc: 'תחום אחר' },
];

// ─── Style presets ──────────────────────────────────────────────────────────
const STYLES = [
  { value: 'dark_premium',  label: '🌑 פרימיום כהה',   colors: ['#050818', '#0d1117', '#6366f1'] },
  { value: 'bold_gradient', label: '🔥 גרדיאנט נועז',  colors: ['#1a0533', '#2d0b5a', '#e879f9'] },
  { value: 'sunset',        label: '🌅 שקיעה חמה',     colors: ['#2d1b1b', '#5a2424', '#f97316'] },
  { value: 'ocean',         label: '🌊 אוקיינוס',       colors: ['#042f2e', '#134e4a', '#14b8a6'] },
  { value: 'rose_gold',     label: '🌹 ורוד זהב',      colors: ['#1c1014', '#3d1f2c', '#ec4899'] },
  { value: 'mint_fresh',    label: '🌿 מנטה רענן',      colors: ['#052e16', '#064e3b', '#10b981'] },
  { value: 'royal_purple',  label: '👑 סגול מלכותי',    colors: ['#1e0a3c', '#3b1466', '#a855f7'] },
  { value: 'minimal_light', label: '☁️ בהיר ונקי',     colors: ['#fafafa', '#f4f4f5', '#18181b'] },
];

export default function AIBioWizard({ page, onGenerated }) {
  const [open, setOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    profession: '',
    style: 'bold_gradient',
    business_name: '',
    description: '',
    links: '',
    socials: '',
    cta_goal: '',
    extra: '',
  });

  const update = (key, value) => setData(d => ({ ...d, [key]: value }));
  const currentProfession = PROFESSIONS.find(p => p.value === data.profession);

  const styleGuide = {
    dark_premium:  { mood: 'Deep dark premium with floating glowing orbs, glassmorphism cards, single neon accent', colors: ['#050818','#0d1117','#6366f1'] },
    bold_gradient: { mood: 'Vibrant gradient mesh with deep purple to hot pink, dramatic glow, neon accent', colors: ['#1a0533','#2d0b5a','#e879f9'] },
    sunset:        { mood: 'Warm sunset gradient orange to deep red, cozy glow, premium feel', colors: ['#2d1b1b','#5a2424','#f97316'] },
    ocean:         { mood: 'Deep ocean teal gradient, fresh modern, glowing turquoise accent', colors: ['#042f2e','#134e4a','#14b8a6'] },
    rose_gold:     { mood: 'Elegant rose gold, dark plum to pink, luxurious feminine', colors: ['#1c1014','#3d1f2c','#ec4899'] },
    mint_fresh:    { mood: 'Fresh emerald mint gradient, clean energetic, glow accent', colors: ['#052e16','#064e3b','#10b981'] },
    royal_purple:  { mood: 'Royal deep purple gradient, luxurious magnetic, glowing violet', colors: ['#1e0a3c','#3b1466','#a855f7'] },
    minimal_light: { mood: 'Ultra minimal light, white with charcoal accent, refined elegant', colors: ['#fafafa','#f4f4f5','#18181b'] },
  };

  const generate = async () => {
    if (!data.profession) return;
    setLoading(true);

    const guide = styleGuide[data.style] || styleGuide.bold_gradient;
    const profLabel = currentProfession?.label || 'יוצר';
    const profDesc  = currentProfession?.desc  || '';

    const prompt = `אתה מעצב דפי "Link in Bio" ברמה של אינסטגרם וטיקטוק של ידוענים — Linktree premium / Beacons elite. צור דף ביו מרהיב, מודרני וממכר.

## פרטי האדם:
- שם תצוגה: ${page.display_name || 'לא צוין'}
- מקצוע: ${profLabel} (${profDesc})
${data.business_name ? `- שם עסק / מותג: ${data.business_name}` : ''}
${data.description ? `- תיאור עצמי: ${data.description}` : ''}
${data.links ? `- קישורים שיש: ${data.links}` : ''}
${data.socials ? `- רשתות חברתיות: ${data.socials}` : ''}
${data.cta_goal ? `- מטרה עיקרית: ${data.cta_goal}` : ''}
${data.extra ? `- הוראות נוספות: ${data.extra}` : ''}

## סגנון עיצובי: ${guide.mood}
צבעים בסיסיים: רקע ${guide.colors[0]}, רקע משני ${guide.colors[1]}, אקסנט ${guide.colors[2]}.

## עקרונות עיצוב elite — חובה:
1. **גרדיאנט mesh**: רקע עם שילוב של 2 צבעים עמוקים, נראה פרימיום
2. **צבע אקסנט אחד**: עז וזוהר, משמש לכל הכפתורים, אייקונים, הדגשות
3. **טיפוגרפיה**: הביו צריך להיות חד, ממכר, ספציפי. לא גנרי. 1-2 משפטים שגורמים לאדם להגיד "ואו, זה מעניין".
4. **כפתורים**: glassmorphism עדין, עם נגיעה של אקסנט, מסודרים בהיררכיה — הכי חשוב למעלה.
5. **אימוג׳י לכל קישור**: שמתאים לתוכן (לא חובה אבל מומלץ)

## בלוקים זמינים:
- link: { type: "link", id: "b1", label: "טקסט הכפתור", url: "#", icon: "🎵" }
- text: { type: "text", id: "b2", text: "פסקה קצרה" }
- social: { type: "social", id: "b3", links: [{ platform: "instagram"|"facebook"|"youtube"|"twitter"|"tiktok"|"linkedin", url: "#" }] }
- email_form: { type: "email_form", id: "b4", label: "הצטרף לרשימה", cta_text: "הירשם" }

## דרישה קריטית:
החזר 5-8 בלוקים מגוונים, מסודרים נכון:
1. social (רשתות חברתיות) — בראש, לפי הרשתות שצוינו
2. הקישור הכי חשוב (CTA העיקרי) — כפתור בולט עם אימוג׳י
3. עוד 3-5 קישורים רלוונטיים לתחום
4. אופציונלי: בלוק טקסט קצר או email_form

## פלט — JSON בלבד:
{
  "bio": "תיאור עצמי קצר 1-2 משפטים, ספציפי וממכר, בעברית",
  "design": {
    "bgGradient": "linear-gradient(135deg, ${guide.colors[0]} 0%, ${guide.colors[1]} 100%)",
    "bgColor": "${guide.colors[0]}",
    "accentColor": "${guide.colors[2]}",
    "textColor": "${data.style === 'minimal_light' ? '#18181b' : '#ffffff'}",
    "btnStyle": "rounded",
    "fontFamily": "Heebo"
  },
  "blocks": [...]
}

הכל בעברית רהוטה. היה ספציפי לתחום של ${profLabel}. הקישורים והטקסטים צריכים להרגיש אותנטיים ומקצועיים.`;

    try {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt,
        model: 'claude_opus_4_7',
        response_json_schema: {
          type: 'object',
          properties: {
            bio: { type: 'string' },
            blocks: { type: 'array', items: { type: 'object' } },
            design: { type: 'object' },
          },
        },
      });

      const blocks = (result.blocks || []).map((b, i) => ({ ...b, id: b.id || `block_${i}_${Date.now()}` }));

      onGenerated(
        blocks,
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
      <div className="border border-primary/20 rounded-xl bg-gradient-to-br from-primary/5 to-purple-500/5 p-6 flex flex-col items-center gap-3">
        <div className="relative">
          <Loader2 className="w-7 h-7 text-primary animate-spin" />
          <div className="absolute inset-0 blur-xl bg-primary/30 animate-pulse" />
        </div>
        <p className="text-sm font-bold text-foreground">יוצר דף ביו פרימיום עם AI...</p>
        <p className="text-xs text-muted-foreground">זה לוקח כ-15 שניות</p>
      </div>
    );
  }

  return (
    <div className="border border-primary/30 rounded-xl bg-gradient-to-br from-primary/5 to-purple-500/5 overflow-hidden">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center gap-2 px-4 py-3 hover:bg-primary/10 transition-colors"
      >
        <Wand2 className="w-4 h-4 text-primary" />
        <span className="text-sm font-bold text-foreground flex-1 text-right">צור דף ביו פרימיום עם AI</span>
        {open ? <ChevronUp className="w-4 h-4 text-primary" /> : <ChevronDown className="w-4 h-4 text-primary" />}
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-primary/20 pt-3">
          <p className="text-[11px] text-muted-foreground">ה-AI יבחר עיצוב, יכתוב ביו ויסדר בלוקים מותאמים אישית</p>

          {/* Profession */}
          <div>
            <Label className="text-xs font-semibold mb-1.5 block flex items-center gap-1">
              <Briefcase className="w-3 h-3" /> תחום עיסוק *
            </Label>
            <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto">
              {PROFESSIONS.map(p => (
                <button
                  key={p.value}
                  onClick={() => update('profession', p.value)}
                  className={`p-2 rounded-lg border-2 text-right transition-all duration-150 ${
                    data.profession === p.value
                      ? 'border-primary bg-primary/10 shadow-glow-sm'
                      : 'border-border hover:border-primary/40 bg-card/50'
                  }`}
                >
                  <div className="text-[11px] font-bold text-foreground leading-tight">{p.label}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{p.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Style */}
          <div>
            <Label className="text-xs font-semibold mb-1.5 block flex items-center gap-1">
              <Palette className="w-3 h-3" /> סגנון עיצובי *
            </Label>
            <div className="grid grid-cols-4 gap-1.5">
              {STYLES.map(s => (
                <button
                  key={s.value}
                  title={s.label}
                  onClick={() => update('style', s.value)}
                  className={`p-1.5 rounded-lg border-2 transition-all ${
                    data.style === s.value ? 'border-primary scale-105 shadow-glow-sm' : 'border-border hover:border-primary/40'
                  }`}
                >
                  <div className="flex gap-0.5 mb-1">
                    {s.colors.map((c, i) => (
                      <div key={i} className="w-2 h-2 rounded-full" style={{ background: c }} />
                    ))}
                  </div>
                  <div className="text-[9px] font-bold text-foreground leading-tight truncate">{s.label.replace(/^\S+\s/, '')}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Optional fields */}
          <div className="space-y-2">
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">תיאור עצמי / מותג (אופציונלי)</Label>
              <Textarea
                value={data.description}
                onChange={e => update('description', e.target.value)}
                placeholder="ספר על עצמך — מה אתה עושה, למי זה מיועד, מה מייחד אותך..."
                rows={2}
                className="resize-none text-sm"
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">קישורים חשובים (אופציונלי)</Label>
              <Input
                value={data.links}
                onChange={e => update('links', e.target.value)}
                placeholder="אתר, קורס, ספוטיפיי, אפליקציה..."
                className="h-8 text-sm"
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">רשתות חברתיות (אופציונלי)</Label>
              <Input
                value={data.socials}
                onChange={e => update('socials', e.target.value)}
                placeholder="אינסטגרם, יוטיוב, טיקטוק..."
                className="h-8 text-sm"
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">מטרה עיקרית (אופציונלי)</Label>
              <Input
                value={data.cta_goal}
                onChange={e => update('cta_goal', e.target.value)}
                placeholder="מה הכי חשוב שיעשו? לדוגמה: יזמינו תור, יקנו..."
                className="h-8 text-sm"
              />
            </div>
          </div>

          <Button
            onClick={generate}
            disabled={!data.profession}
            className="w-full gap-2 text-white"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
          >
            <Sparkles className="w-4 h-4" />
            צור דף ביו פרימיום
          </Button>
        </div>
      )}
    </div>
  );
}
import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Sparkles, ChevronLeft, ChevronRight, Loader2, Lightbulb, Zap } from 'lucide-react';
import PromptGeneratorDialog from '@/components/courses/PromptGeneratorDialog';
import PastePromptDialog from '@/components/courses/PastePromptDialog';

const STEPS = [
  {
    id: 'audience',
    title: 'למי הקורס מיועד?',
    subtitle: 'תאר את קהל היעד האידיאלי שלך',
    field: 'target_audience',
    placeholder: 'לדוגמה: יזמים בתחילת דרכם שרוצים ללמוד שיווק דיגיטלי מאפס',
    type: 'textarea',
  },
  {
    id: 'pain',
    title: 'מה הבעיה שהקורס פותר?',
    subtitle: 'מה הכאב / האתגר העיקרי של הלקוחות שלך?',
    field: 'pain_point',
    placeholder: 'לדוגמה: אנשים מוציאים הון על פרסום ולא מצליחים לייצר לידים איכותיים',
    type: 'textarea',
  },
  {
    id: 'result',
    title: 'מה התוצאה שהסטודנט ישיג?',
    subtitle: 'מה ישתנה בחייו לאחר הקורס?',
    field: 'desired_result',
    placeholder: 'לדוגמה: יוכל לנהל קמפיינים מניבים ולהכפיל את ההכנסות מהעסק שלו',
    type: 'textarea',
  },
  {
    id: 'testimonial',
    title: 'יש לך המלצה מסטודנט?',
    subtitle: 'ציטוט אמיתי מסטודנט שעבר את הקורס (אופציונלי)',
    field: 'testimonial',
    placeholder: 'לדוגמה: "הקורס הזה שינה לי את העסק. תוך חודש כפלתי את ההכנסות!" — דנה כ.',
    type: 'textarea',
  },
  {
    id: 'cta',
    title: 'מה הכפתור הראשי יאמר?',
    subtitle: 'טקסט ה-CTA לכפתור ההרשמה',
    field: 'cta_text',
    placeholder: 'לדוגמה: הצטרף עכשיו ב-₪497 בלבד',
    type: 'input',
  },
  {
    id: 'urgency',
    title: 'יש הצעה מוגבלת בזמן?',
    subtitle: 'מבצע, בונוס, או סיבה לפעול עכשיו (אופציונלי)',
    field: 'urgency',
    placeholder: 'לדוגמה: רק 20 מקומות נותרו! המחיר עולה ב-30.4.2026',
    type: 'input',
  },
];

export default function AIRegistrationWizard({ course, onGenerated, savedAnswers }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(savedAnswers || {});
  const [generating, setGenerating] = useState(false);
  const [showPromptGenerator, setShowPromptGenerator] = useState(false);
  const [showPastePrompt, setShowPastePrompt] = useState(false);

  const currentStep = STEPS[step];
  const isLast = step === STEPS.length - 1;
  const canProceed = answers[currentStep.field]?.trim() || currentStep.field === 'testimonial' || currentStep.field === 'urgency';

  const next = () => { if (step < STEPS.length - 1) setStep(s => s + 1); };
  const prev = () => { if (step > 0) setStep(s => s - 1); };

  const handleCustomPrompt = (customPrompt) => {
    setGenerating(true);
    const finalAnswers = { ...answers };
    
    // Use the custom prompt directly
    generateWithPrompt(customPrompt, finalAnswers);
  };

  const generateWithPrompt = async (prompt, finalAnswers) => {
    try {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt,
        response_json_schema: {
          type: 'object',
          properties: {
            blocks: { type: 'array', items: { type: 'object' } },
            design: { type: 'object', properties: { accentColor: { type: 'string' }, bgColor: { type: 'string' }, bgColor2: { type: 'string' } } },
          },
        },
      });

      onGenerated(result.blocks || [], result.design || null, finalAnswers);
    } catch (e) {
      console.error(e);
    }
    setGenerating(false);
  };

  const generate = async () => {
    setGenerating(true);
    // Save answers before generating
    const finalAnswers = { ...answers };
    try {
      const prompt = `אתה מומחה עולמי בבניית דפי מכירה ממירים לקורסים דיגיטליים — ברמה של דפי GoHighLevel, ClickFunnels ו-Ali Abdaal.

פרטי הקורס:
- שם הקורס: ${course.title}
- תיאור: ${course.description || 'לא צוין'}
- מחיר: ₪${course.price || 0}
- מחיר מקורי: ${course.original_price ? `₪${course.original_price}` : 'לא צוין'}
- שם המדריך: ${course.instructor_name || 'המדריך'}
- תחום: ${(course.what_you_learn || []).join(', ') || course.category || 'לא צוין'}

תשובות יוצר הקורס:
- קהל יעד: ${answers.target_audience || 'לא צוין'}
- כאב / בעיה: ${answers.pain_point || 'לא צוין'}
- תוצאה רצויה: ${answers.desired_result || 'לא צוין'}
- המלצה מסטודנט: ${answers.testimonial || 'לא צוין'}
- טקסט CTA: ${answers.cta_text || 'הצטרף עכשיו'}
- דחיפות: ${answers.urgency || 'לא צוין'}

צור דף מכירה ברמת WORLD CLASS עם JSON של בלוקים. כל בלוק יוצר חלק שונה בדף.

סוגי בלוקים זמינים:

1. hero: { type:"hero", eyebrow: string (משפט קצר מעל הכותרת), headline: string (כותרת ראשית דרמטית, מסקרנת, עד 15 מילים), subheadline: string, cta_text: string, sub_cta: string (טקסט קטן מתחת לכפתור כמו "ללא סיכון") }

2. no_excuses: { type:"no_excuses", title: string, items: [{ text: string }] } — בלוק שמסיר חסמים: "לא צריך X", "לא צריך Y", "לא צריך Z" — 3-4 פריטים. POWERFUL.

3. video: { type:"video", title: string, youtube_id: string (אם יש, אחרת null), sub_cta: string }

4. pain: { type:"pain", title: string, points: [{ icon: string, text: string }] } — נקודות כאב ספציפיות ומדויקות

5. social_proof: { type:"social_proof", stat1_number: string, stat1_label: string, stat2_number: string, stat2_label: string, stat3_number: string, stat3_label: string }

6. result: { type:"result", title: string, items: [{ icon: string, title: string, desc: string }] } — תוצאות ספציפיות שהסטודנט ישיג

7. vs: { type:"vs", left_title: string, left_price: string, left_items: [string], right_title: string, right_price: string, right_items: [string], cta_text: string } — השוואה דרמטית בין "הדרך הישנה" ל"דרך החדשה"

8. features: { type:"features", title: string, items: [{ title: string, desc: string }] } — מה כלול בקורס

9. bonuses: { type:"bonuses", title: string, items: [{ name: string, value: string, desc: string }] } — בונוסים עם ערך כספי

10. instructor: { type:"instructor", name: string, title: string, bio: string, achievements: [string] }

11. testimonials: { type:"testimonials", title: string, items: [{ quote: string, author: string, result: string }] } — 2-3 עדויות עם תוצאות ספציפיות

12. pricing: { type:"pricing", title: string, price: number, original_price: number, includes: [string], cta_text: string, urgency: string, guarantee: string }

13. faq: { type:"faq", title: string, items: [{ q: string, a: string }] } — 4-5 שאלות

בנה את הדף בסדר הזה: hero → no_excuses → pain → social_proof → result → vs → features → bonuses → instructor → testimonials → pricing → faq

הנחיות קריטיות:
- כתוב בעברית בלבד
- כותרות חייבות להיות דרמטיות, מסקרנות, וממכרות — לא גנריות!
- הכנס מספרים ספציפיים (לא "הרבה" אלא "10,000+")  
- הטקסטים חייבים לגרום לאדם להרגיש "זה בדיוק בשבילי"
- הפוך את ה-hero headline לחזקה, עם פסיק דרמטי ומילה מודגשת
- ה-VS block הוא הלב של הדף — תהיה ספציפי ומשכנע

עיצוב צבעים חובה — MODERN & LUXE:
- accentColor: "#00d9ff" (צירן זוהר)
- bgColor: "#0a0e27" (רקע כהה עמוק)
- bgColor2: "#1a1f3a" (רקע מעבר)

החזר JSON בדיוק כך:
{ "blocks": [...], "design": { "accentColor": "#00d9ff", "bgColor": "#0a0e27", "bgColor2": "#1a1f3a" } }`;

      const result = await base44.integrations.Core.InvokeLLM({
        prompt,
        response_json_schema: {
          type: 'object',
          properties: {
            blocks: { type: 'array', items: { type: 'object' } },
            design: { type: 'object', properties: { accentColor: { type: 'string' }, bgColor: { type: 'string' }, bgColor2: { type: 'string' } } },
          },
        },
      });

      onGenerated(result.blocks || [], result.design || null, finalAnswers);
    } catch (e) {
      console.error(e);
    }
    setGenerating(false);
  };

  if (generating) {
    return (
      <div className="border-2 border-dashed border-primary/30 rounded-2xl py-16 flex flex-col items-center gap-4 bg-primary/5">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
        <p className="font-semibold text-foreground">ה-AI בונה את דף ההרשמה שלך...</p>
        <p className="text-xs text-muted-foreground">זה לוקח כ-10 שניות</p>
      </div>
    );
  }

  return (
    <div className="border border-primary/20 rounded-2xl overflow-hidden bg-primary/5">
      {/* Quick paste button */}
      <div className="px-5 pt-3 pb-0 flex items-center justify-center gap-2">
        <button
          onClick={() => setShowPastePrompt(true)}
          className="text-xs text-primary hover:text-primary/80 flex items-center gap-1.5 transition-colors px-3 py-1.5 rounded-lg hover:bg-primary/10"
          title="אם יש לך כבר פרומפט מ-ChatGPT"
        >
          <Zap className="w-3.5 h-3.5" /> יש לי פרומפט - הדבק כאן
        </button>
      </div>

      {/* Progress */}
      <div className="px-5 pt-5 pb-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">יצירת דף הרשמה עם AI</span>
          </div>
          <button
            onClick={() => setShowPromptGenerator(true)}
            className="text-xs text-primary hover:text-primary/80 flex items-center gap-1 transition-colors"
            title="יוצר פרומפט מותאם עם ChatGPT"
          >
            <Lightbulb className="w-3.5 h-3.5" /> טיפ
          </button>
        </div>
        <div className="w-full h-1.5 bg-border rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${((step + 1) / STEPS.length) * 100}%`, background: 'linear-gradient(90deg, #6366f1, #a855f7)' }}
          />
        </div>
      </div>

      {/* Step */}
      <div className="px-5 pb-5 border-t border-primary/20 pt-5 space-y-3">
        <div>
          <p className="font-bold text-foreground text-base">{currentStep.title}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{currentStep.subtitle}</p>
        </div>

        {currentStep.type === 'textarea' ? (
          <Textarea
            value={answers[currentStep.field] || ''}
            onChange={e => setAnswers(a => ({ ...a, [currentStep.field]: e.target.value }))}
            placeholder={currentStep.placeholder}
            className="resize-none h-24 text-sm"
            dir="rtl"
            autoFocus
          />
        ) : (
          <Input
            value={answers[currentStep.field] || ''}
            onChange={e => setAnswers(a => ({ ...a, [currentStep.field]: e.target.value }))}
            placeholder={currentStep.placeholder}
            className="text-sm"
            dir="rtl"
            autoFocus
          />
        )}

        <div className="flex gap-2 pt-1">
          {step > 0 && (
            <Button variant="outline" onClick={prev} className="gap-1.5 text-xs h-8">
              <ChevronRight className="w-3.5 h-3.5" />
              הקודם
            </Button>
          )}
          <div className="flex-1" />
          {isLast ? (
            <>
              <Button
                onClick={() => setShowPastePrompt(true)}
                variant="outline"
                className="gap-1.5 text-xs"
                title="אם יש לך כבר פרומפט מ-ChatGPT"
              >
                <Zap className="w-4 h-4" />
                הדבק פרומפט
              </Button>
              <Button
                onClick={generate}
                style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
                className="gap-1.5 text-sm"
              >
                <Sparkles className="w-4 h-4" />
                צור דף הרשמה עם AI
              </Button>
            </>
          ) : (
            <Button
              onClick={next}
              disabled={!canProceed}
              style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
              className="gap-1.5 text-xs h-8"
            >
              הבא
              <ChevronLeft className="w-3.5 h-3.5" />
            </Button>
          )}
        </div>
      </div>

      <PromptGeneratorDialog open={showPromptGenerator} onClose={() => setShowPromptGenerator(false)} />
      <PastePromptDialog
        open={showPastePrompt}
        onClose={() => setShowPastePrompt(false)}
        onPromptPasted={handleCustomPrompt}
      />
    </div>
  );
}
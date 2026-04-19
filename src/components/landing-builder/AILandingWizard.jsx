import { useState, useRef } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import {
  Sparkles, Target, Users, Palette, ChevronLeft, ChevronRight,
  Upload, Link2, Wand2, CheckCircle2, X, Image
} from 'lucide-react';

const STEPS = [
  { id: 'goal',    icon: Target,   title: 'מטרת הדף',      subtitle: 'מה אתה רוצה להשיג?' },
  { id: 'avatar',  icon: Users,    title: 'קהל יעד',        subtitle: 'מי הלקוח האידיאלי שלך?' },
  { id: 'cta',     icon: Sparkles, title: 'קריאה לפעולה',   subtitle: 'מה הצעד הבא שאתה רוצה?' },
  { id: 'design',  icon: Palette,  title: 'כיוון עיצובי',   subtitle: 'איך הדף ייראה?' },
  { id: 'ref',     icon: Image,    title: 'השראה ורפרנס',   subtitle: 'תמונה או קישור (אופציונלי)' },
];

const GOAL_OPTIONS = [
  { value: 'leads',       label: '🎯 איסוף לידים', desc: 'שם, טלפון, אימייל' },
  { value: 'video_leads', label: '🎥 VSL + לידים', desc: 'סרטון מכירה + טופס' },
  { value: 'webinar',     label: '📅 רישום לאירוע', desc: 'וובינר, סמינר, קורס' },
  { value: 'product',     label: '🛍️ מכירת מוצר', desc: 'eCommerce או שירות' },
  { value: 'consult',     label: '📞 ייעוץ ראשוני', desc: 'שיחת היכרות חינם' },
  { value: 'course',      label: '🎓 קורס / תוכנית', desc: 'הרשמה לתכנית לימודים' },
];

const STYLE_OPTIONS = [
  { value: 'dark_premium',  label: '🌑 פרימיום כהה',   colors: ['#0f0c29', '#302b63', '#24243e'] },
  { value: 'bright_clean',  label: '☀️ בהיר ונקי',     colors: ['#ffffff', '#f8fafc', '#6366f1'] },
  { value: 'bold_gradient', label: '🔥 גרדיאנט נועז',  colors: ['#ee0979', '#ff6a00', '#1a1a2e'] },
  { value: 'nature_calm',   label: '🌿 טבעי ורגוע',    colors: ['#134e4a', '#0f766e', '#ccfbf1'] },
  { value: 'corporate',     label: '💼 עסקי ומקצועי',  colors: ['#1e3a5f', '#2563eb', '#f8fafc'] },
  { value: 'luxury_gold',   label: '✨ יוקרה וזהב',    colors: ['#1a1408', '#92702a', '#f5e6c8'] },
];

export default function AILandingWizard({ onComplete, onClose }) {
  const [step, setStep] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [uploadingRef, setUploadingRef] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);
  const fileInputRef = useRef(null);
  const heroInputRef = useRef(null);

  const handleHeroUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingHero(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    update('hero_image_url', file_url);
    setUploadingHero(false);
  };

  const [data, setData] = useState({
    goal: '',
    business_name: '',
    business_desc: '',
    avatar_desc: '',
    avatar_pain: '',
    avatar_dream: '',
    cta_action: '',
    cta_offer: '',
    style: '',
    custom_colors: '',
    ref_url: '',
    ref_image_url: '',
    extra_instructions: '',
  });

  const update = (key, value) => setData(d => ({ ...d, [key]: value }));

  const canProceed = () => {
    if (step === 0) return data.goal && data.business_name && data.business_desc;
    if (step === 1) return data.avatar_desc && data.avatar_pain;
    if (step === 2) return data.cta_action;
    if (step === 3) return data.style;
    return true;
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingRef(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    update('ref_image_url', file_url);
    setUploadingRef(false);
  };

  const handleGenerate = async () => {
    setGenerating(true);
    const styleObj = STYLE_OPTIONS.find(s => s.value === data.style);
    const goalObj = GOAL_OPTIONS.find(g => g.value === data.goal);

    const styleGuide = {
      dark_premium:  { mood: 'יוקרתי וכהה כמו Apple / Vercel. רקעים שחורים עמוקים (#050818, #0a0f1e), מבטא אחד זוהר חזק (violet/indigo/cyan)', colors: ['#050818','#0d1117','#6366f1'] },
      bright_clean:  { mood: 'נקי ומינימלי כמו Linear / Notion. רקע לבן טהור, מבטא אחד חזק בכחול/אינדיגו, whitespace נדיב', colors: ['#ffffff','#f8fafc','#4f46e5'] },
      bold_gradient: { mood: 'נועז ודרמטי כמו Stripe / Loom. גרדיאנט hero עז מ-deep purple ל-hot pink, מבטא ניאון', colors: ['#1a0533','#2d0b5a','#e879f9'] },
      nature_calm:   { mood: 'אורגני ומרגיע כמו Calm / Headspace. ירוקים עמוקים, cream/beige לסקשנים, מבטא emerald', colors: ['#042f1e','#064e3b','#10b981'] },
      corporate:     { mood: 'מקצועי ואמין כמו Salesforce / HubSpot. navy כהה, כחול-עסקי, לבן נקי', colors: ['#0c1445','#1e3a8a','#3b82f6'] },
      luxury_gold:   { mood: 'יוקרה עילאית כמו Rolex / Louis Vuitton. שחור-שמפניה-זהב, serif אלגנטי, minimal ומרוסן', colors: ['#0a0804','#1c1408','#c9a84c'] },
    };

    const guide = styleGuide[data.style] || styleGuide.dark_premium;

    const prompt = `You are a world-class landing page designer at the level of the best agencies in Silicon Valley (the ones that charge $50,000+ per project). Your work is featured in Awwwards, CSS Design Awards, and FWA.

## PROJECT BRIEF
**Business:** ${data.business_name}
**Description:** ${data.business_desc}
**Goal:** ${goalObj?.label} — ${goalObj?.desc}
**Target audience:** ${data.avatar_desc}
**Their main pain:** ${data.avatar_pain}
**Their dream outcome:** ${data.avatar_dream || 'not specified'}
**CTA action:** ${data.cta_action}
**Special offer:** ${data.cta_offer || 'none'}
**Design mood:** ${styleObj?.label} — ${guide.mood}
${data.custom_colors ? `**Brand colors:** ${data.custom_colors}` : ''}
${data.extra_instructions ? `**Extra notes:** ${data.extra_instructions}` : ''}
${data.ref_image_url ? '**Reference image provided — extract the color palette, mood and layout direction from it.**' : ''}

## YOUR TASK
Design a premium landing page that would cost $10,000+ on the market. Every decision must be intentional.

### COPYWRITING RULES (follow strictly):
- Headline: Emotionally resonant, speaks DIRECTLY to the pain/dream. Max 8 words. Power words. NO generic phrases like "הפתרון שלך" or "אנחנו כאן בשבילך"
- Subheadline: 1-2 sentences. Explain the transformation. Be specific with numbers/timeframes where possible
- Stats: Use REALISTIC, SPECIFIC numbers relevant to this exact business (not generic 500+/98%/10+)
- Features: Each feature title = benefit, not feature name. Each desc = 1 concrete sentence explaining HOW it helps
- Bullets: Specific, tangible deliverables. Start each with a strong verb
- Testimonial: Sound like a real person. Include a specific result ("חסכתי 3 שעות ביום", "הכנסות גדלו ב-40%"). Include realistic name

### DESIGN RULES (non-negotiable):
- bgColor: Deep, rich dark base — must be from this palette direction: ${guide.colors[0]}
- bgColor2: Slightly different dark tone for gradient depth: ${guide.colors[1]}  
- accentColor: ONE bold accent color, use it sparingly for maximum impact: ${guide.colors[2]}
- The accent color MUST feel intentional — not random. It should create contrast and draw the eye
- lightBg: For light sections — slightly tinted (not pure white), like #f0f2ff or #fafafa or #f5f0ff
- darkText: #0f172a or similar very dark for readability on light sections
- headingSize: Always "6xl" or "7xl" — go BIG on hero
- fontWeight: Always "black" — 900 weight for headings
- borderRadius: "2xl" or "3xl" for modern premium feel
- btnStyle: Always "gradient" — never flat

### CONTENT LANGUAGE: Everything in fluent Hebrew (עברית)

Return ONLY this JSON structure, no markdown, no explanation:
{
  "name": "short internal page name",
  "headline": "powerful Hebrew headline max 8 words",
  "subheadline": "1-2 sentences Hebrew subheadline with specific value prop",
  "cta_text": "short action-oriented Hebrew CTA",
  "design": {
    "bgColor": "hex",
    "bgColor2": "hex",
    "accentColor": "hex",
    "textColor": "#ffffff",
    "lightBg": "hex — slightly tinted light color",
    "darkText": "#0f172a",
    "fontFamily": "Heebo",
    "headingSize": "6xl",
    "fontWeight": "black",
    "borderRadius": "2xl",
    "btnStyle": "gradient"
  },
  "blocks": [
    {
      "id": "stats",
      "type": "stats",
      "items": [
        {"value": "SPECIFIC number relevant to THIS business", "label": "short uppercase label"},
        {"value": "SPECIFIC number", "label": "short uppercase label"},
        {"value": "SPECIFIC number", "label": "short uppercase label"}
      ]
    },
    {
      "id": "features",
      "type": "features",
      "title": "compelling section title",
      "items": [
        {"icon": "check", "title": "benefit-focused title", "desc": "1 concrete sentence"},
        {"icon": "star", "title": "benefit-focused title", "desc": "1 concrete sentence"},
        {"icon": "shield", "title": "benefit-focused title", "desc": "1 concrete sentence"},
        {"icon": "zap", "title": "benefit-focused title", "desc": "1 concrete sentence"}
      ]
    },
    {
      "id": "bullets",
      "type": "bullet",
      "title": "what they get section title",
      "items": "verb + specific deliverable 1\nverb + specific deliverable 2\nverb + specific deliverable 3\nverb + specific deliverable 4\nverb + specific deliverable 5\nverb + specific deliverable 6",
      "icon": "check"
    },
    {
      "id": "testimonial",
      "type": "testimonial",
      "content": "Specific result-focused testimonial that sounds like a real person. Include a concrete outcome.",
      "author": "realistic Israeli full name",
      "role": "specific job title / industry",
      "stars": 5
    }
  ]
}`;

    const result = await base44.integrations.Core.InvokeLLM({
      prompt,
      model: 'claude_sonnet_4_6',
      response_json_schema: {
        type: 'object',
        properties: {
          headline: { type: 'string' },
          subheadline: { type: 'string' },
          cta_text: { type: 'string' },
          blocks: { type: 'array', items: { type: 'object' } },
          design: { type: 'object' },
          name: { type: 'string' },
        }
      },
      ...(data.ref_image_url ? { file_urls: [data.ref_image_url] } : {}),
    });

    // If ref_image_url, add it as first image block
    const blocks = result.blocks || [];
    if (data.ref_image_url) {
      blocks.unshift({ id: 'ref-img', type: 'image', src: data.ref_image_url, caption: '' });
    }

    const pageData = {
      name: result.name || data.business_name,
      template: data.goal === 'video_leads' ? 'vsl' : 'hero',
      headline: result.headline,
      subheadline: result.subheadline,
      cta_text: result.cta_text,
      blocks,
      design: { ...result.design, ...(data.hero_image_url ? { heroBgImage: data.hero_image_url } : {}) },
      is_published: false,
      views: 0,
      conversions: 0,
    };

    const created = await base44.entities.LandingPage.create(pageData);
    setGenerating(false);
    onComplete(created);
  };

  const progress = ((step) / (STEPS.length)) * 100;
  const currentStep = STEPS[step];
  const Icon = currentStep.icon;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" dir="rtl">
      <div className="bg-card rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col" style={{ maxHeight: '90vh' }}>

        {/* Header */}
        <div className="relative px-8 pt-8 pb-6 border-b border-border">
          <button onClick={onClose} className="absolute left-5 top-5 p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors">
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
              <Wand2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">בנה דף נחיתה עם AI</h2>
              <p className="text-sm text-muted-foreground">{currentStep.subtitle}</p>
            </div>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">{currentStep.title}</span>
              <span>{step + 1} / {STEPS.length}</span>
            </div>
            <Progress value={progress + 20} className="h-1.5" />
          </div>

          {/* Step dots */}
          <div className="flex gap-2 mt-3 justify-center">
            {STEPS.map((s, i) => {
              const S = s.icon;
              return (
                <div key={s.id} className={`flex items-center justify-center w-7 h-7 rounded-full transition-all duration-300 text-xs ${
                  i < step ? 'bg-primary text-white' : i === step ? 'bg-primary/20 text-primary ring-2 ring-primary/40' : 'bg-muted text-muted-foreground'
                }`}>
                  {i < step ? <CheckCircle2 className="w-3.5 h-3.5" /> : <S className="w-3.5 h-3.5" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-5">

          {/* Step 0 — Goal */}
          {step === 0 && (
            <>
              <div>
                <Label className="text-sm font-semibold mb-3 block">מה מטרת הדף?</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {GOAL_OPTIONS.map(g => (
                    <button
                      key={g.value}
                      onClick={() => update('goal', g.value)}
                      className={`p-3 rounded-xl border-2 text-right transition-all duration-150 ${
                        data.goal === g.value ? 'border-primary bg-primary/8 shadow-glow-sm' : 'border-border hover:border-primary/40 hover:bg-muted/50'
                      }`}
                    >
                      <div className="text-sm font-bold text-foreground leading-tight">{g.label}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{g.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">שם העסק / המוצר *</Label>
                <Input value={data.business_name} onChange={e => update('business_name', e.target.value)} placeholder="לדוגמה: סטודיו יוגה שירה, קורס Dropshipping Pro..." />
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">תאר את העסק / השירות בכמה משפטים *</Label>
                <Textarea
                  value={data.business_desc}
                  onChange={e => update('business_desc', e.target.value)}
                  placeholder="מה אתה מוכר? מה הייחוד שלך? מה הלקוחות מקבלים?"
                  rows={3}
                  className="resize-none"
                />
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">
                  <Upload className="inline w-3.5 h-3.5 ml-1 -mt-0.5" />
                  תמונת Hero לדף (אופציונלי)
                </Label>
                <input ref={heroInputRef} type="file" accept="image/*" className="hidden" onChange={handleHeroUpload} />
                {data.hero_image_url ? (
                  <div className="relative rounded-xl overflow-hidden border border-border">
                    <img src={data.hero_image_url} alt="hero" className="w-full h-32 object-cover" />
                    <button
                      onClick={() => update('hero_image_url', '')}
                      className="absolute top-2 left-2 p-1 bg-black/60 rounded-lg text-white hover:bg-black/80 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => heroInputRef.current?.click()}
                    disabled={uploadingHero}
                    className="w-full h-24 border-2 border-dashed border-border hover:border-primary/50 rounded-xl flex flex-col items-center justify-center gap-1.5 text-muted-foreground hover:text-primary transition-all"
                  >
                    {uploadingHero ? (
                      <div className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        <span className="text-xs font-medium">לחץ להעלאה</span>
                      </>
                    )}
                  </button>
                )}
                <p className="text-xs text-muted-foreground mt-1.5">גודל נדרש: 1920×1080 פיקסלים (יחס 16:9)</p>
              </div>
            </>
          )}

          {/* Step 1 — Avatar */}
          {step === 1 && (
            <>
              <div className="bg-primary/5 border border-primary/15 rounded-xl px-4 py-3 text-sm text-primary font-medium">
                💡 ככל שתתאר את הלקוח שלך טוב יותר — כך ה-AI יכתוב קופי שפוגע ישר בלב
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">מי הלקוח האידיאלי שלך? *</Label>
                <Textarea
                  value={data.avatar_desc}
                  onChange={e => update('avatar_desc', e.target.value)}
                  placeholder="גיל, מין, מצב משפחתי, תחום עיסוק, מה הוא עושה ביום-יום..."
                  rows={2}
                  className="resize-none"
                />
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">מה הכאב / האתגר הגדול ביותר שלו? *</Label>
                <Textarea
                  value={data.avatar_pain}
                  onChange={e => update('avatar_pain', e.target.value)}
                  placeholder="מה מציק לו? מה מונע ממנו להתקדם? מה הוא מנסה לפתור?"
                  rows={2}
                  className="resize-none"
                />
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">מה החלום / התוצאה שהוא רוצה?</Label>
                <Textarea
                  value={data.avatar_dream}
                  onChange={e => update('avatar_dream', e.target.value)}
                  placeholder="לאן הוא רוצה להגיע? מה ישנה לו את החיים?"
                  rows={2}
                  className="resize-none"
                />
              </div>
            </>
          )}

          {/* Step 2 — CTA */}
          {step === 2 && (
            <>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">מה הפעולה שאתה רוצה שהמבקר יעשה? *</Label>
                <Input
                  value={data.cta_action}
                  onChange={e => update('cta_action', e.target.value)}
                  placeholder="לדוגמה: להשאיר פרטים לשיחת ייעוץ חינם, להירשם לוובינר..."
                />
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">יש הצעה מיוחדת? בונוס? דחיפות?</Label>
                <Textarea
                  value={data.cta_offer}
                  onChange={e => update('cta_offer', e.target.value)}
                  placeholder="לדוגמה: ייעוץ ראשוני חינם (שווי 500₪), 10 מקומות בלבד, הנחה עד סוף החודש..."
                  rows={2}
                  className="resize-none"
                />
              </div>
            </>
          )}

          {/* Step 3 — Design */}
          {step === 3 && (
            <>
              <div>
                <Label className="text-sm font-semibold mb-3 block">בחר סגנון עיצובי *</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {STYLE_OPTIONS.map(s => (
                    <button
                      key={s.value}
                      onClick={() => update('style', s.value)}
                      className={`p-3 rounded-xl border-2 transition-all duration-150 text-right ${
                        data.style === s.value ? 'border-primary shadow-glow-sm' : 'border-border hover:border-primary/40'
                      }`}
                    >
                      {/* Color preview */}
                      <div className="flex gap-1 mb-2">
                        {s.colors.map((c, i) => (
                          <div key={i} className="w-4 h-4 rounded-full" style={{ background: c }} />
                        ))}
                      </div>
                      <div className="text-sm font-semibold text-foreground">{s.label}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">צבעים מותאמים? (אופציונלי)</Label>
                <Input
                  value={data.custom_colors}
                  onChange={e => update('custom_colors', e.target.value)}
                  placeholder="לדוגמה: כחול #1e40af, זהב #d97706 — צבעי המותג שלך"
                />
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">הוראות עיצוב נוספות (אופציונלי)</Label>
                <Textarea
                  value={data.extra_instructions}
                  onChange={e => update('extra_instructions', e.target.value)}
                  placeholder="סגנון כתיבה, טון, מה לכלול / לא לכלול..."
                  rows={2}
                  className="resize-none"
                />
              </div>
            </>
          )}

          {/* Step 4 — Reference */}
          {step === 4 && (
            <>
              <div className="bg-muted/60 rounded-xl px-4 py-3 text-sm text-muted-foreground">
                שני השדות אופציונליים — ניתן לדלג ולהתחיל לייצר
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">
                  <Link2 className="inline w-3.5 h-3.5 ml-1 -mt-0.5" />
                  קישור לאתר / דף לרפרנס
                </Label>
                <Input
                  value={data.ref_url}
                  onChange={e => update('ref_url', e.target.value)}
                  placeholder="https://example.com"
                  dir="ltr"
                />
              </div>

              <div>
                <Label className="text-sm font-semibold mb-1.5 block">
                  <Upload className="inline w-3.5 h-3.5 ml-1 -mt-0.5" />
                  העלה תמונת רפרנס (screenshot, מוקאפ, עיצוב...)
                </Label>
                <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                {data.ref_image_url ? (
                  <div className="relative rounded-xl overflow-hidden border border-border">
                    <img src={data.ref_image_url} alt="reference" className="w-full h-40 object-cover" />
                    <button
                      onClick={() => update('ref_image_url', '')}
                      className="absolute top-2 left-2 p-1 bg-black/60 rounded-lg text-white hover:bg-black/80 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadingRef}
                    className="w-full h-28 border-2 border-dashed border-border hover:border-primary/50 rounded-xl flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-all"
                  >
                    {uploadingRef ? (
                      <div className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                    ) : (
                      <>
                        <Upload className="w-5 h-5" />
                        <span className="text-sm font-medium">לחץ להעלאה</span>
                        <span className="text-xs">PNG, JPG, WEBP</span>
                      </>
                    )}
                  </button>
                )}
                <p className="text-xs text-muted-foreground mt-1.5">גודל נדרש: 1920×1080 פיקסלים (יחס 16:9)</p>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-8 py-5 border-t border-border flex items-center justify-between gap-3">
          <Button
            variant="ghost"
            onClick={() => step === 0 ? onClose() : setStep(s => s - 1)}
            className="gap-2 text-muted-foreground"
          >
            <ChevronRight className="w-4 h-4" />
            {step === 0 ? 'ביטול' : 'חזור'}
          </Button>

          {step < STEPS.length - 1 ? (
            <Button
              onClick={() => setStep(s => s + 1)}
              disabled={!canProceed()}
              className="gap-2 px-6"
            >
              המשך
              <ChevronLeft className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={handleGenerate}
              disabled={generating}
              className="gap-2 px-8 text-white"
              style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
            >
              {generating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  הAI יוצר את הדף...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  צור דף נחיתה עם AI
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
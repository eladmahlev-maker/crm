import { useState, useRef } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import {
  Sparkles, Target, Users, Palette, ChevronLeft, ChevronRight,
  Upload, Link2, Wand2, CheckCircle2, X, Image, Briefcase
} from 'lucide-react';

// ─── Professions ────────────────────────────────────────────────────────────
const PROFESSIONS = [
  { value: 'lawyer',        label: '⚖️ עורך דין',       desc: 'משרד עורכי דין' },
  { value: 'plumber',       label: '🔧 אינסטלטור',      desc: 'שירותי אינסטלציה' },
  { value: 'cosmetics',     label: '💅 קוסמטיקאית',     desc: 'טיפולי יופי ועיצוב' },
  { value: 'nails',         label: '💅 לק ג׳ל / ציפורניים', desc: 'סטודיו ציפורניים' },
  { value: 'consultant',    label: '📊 יועץ עסקי',      desc: 'ייעוץ וליווי עסקים' },
  { value: 'garage',        label: '🚗 מוסך',            desc: 'תיקון רכבים' },
  { value: 'electrician',   label: '⚡ חשמלאי',          desc: 'עבודות חשמל' },
  { value: 'painter',       label: '🎨 צבעי',            desc: 'צביעה ושיפוץ' },
  { value: 'dentist',       label: '🦷 רופא שיניים',     desc: 'קליניקת שיניים' },
  { value: 'physiotherapy', label: '💪 פיזיותרפיסט',    desc: 'קליניקת פיזיותרפיה' },
  { value: 'accountant',    label: '📋 רואה חשבון',      desc: 'שירותי הנהלת חשבונות' },
  { value: 'architect',     label: '🏗️ אדריכל',          desc: 'תכנון ועיצוב' },
  { value: 'photographer',  label: '📷 צלם',             desc: 'צילום מקצועי' },
  { value: 'trainer',       label: '🏋️ מאמן כושר',      desc: 'אימון אישי' },
  { value: 'nutritionist',  label: '🥗 דיאטנית',         desc: 'ייעוץ תזונה' },
  { value: 'cleaning',      label: '🧹 ניקיון',          desc: 'חברת ניקיון' },
  { value: 'moving',        label: '📦 הובלות',           desc: 'חברת הובלות' },
  { value: 'realestate',    label: '🏠 מתווך נדל"ן',    desc: 'תיווך ונדל"ן' },
  { value: 'psychologist',  label: '🧠 פסיכולוג / מטפל', desc: 'קליניקת טיפול' },
  { value: 'webdesigner',   label: '🎨 מעצב אתרים',      desc: 'עיצוב ובניית אתרים' },
  { value: 'seo',          label: '📈 מקדם אתרים (SEO)', desc: 'קידום אורגני ופרסום' },
  { value: 'developer',    label: '💻 מתכנת',             desc: 'פיתוח תוכנה ואפליקציות' },
  { value: 'event_planner', label: '🎉 מנהל אירועים',     desc: 'הפקה וניהול אירועים' },
  { value: 'other',        label: '✨ אחר',               desc: 'כל עסק אחר' },
];

// Questions per profession
const PROFESSION_QUESTIONS = {
  lawyer: [
    { key: 'business_name', label: 'שם המשרד / שם עורך הדין', placeholder: 'לדוגמה: משרד כהן ושות׳' },
    { key: 'specialty', label: 'באילו תחומים המשרד מתמחה?', placeholder: 'לדוגמה: דיני עבודה, נזיקין, נדל"ן, משפחה...' },
    { key: 'experience', label: 'שנות ניסיון ומה מייחד אתכם?', placeholder: 'לדוגמה: 20 שנה, ייצגנו 500+ לקוחות, ניצחנו 95% מהתיקים' },
    { key: 'hours', label: 'שעות עבודה', placeholder: 'לדוגמה: ראשון–חמישי 9:00–18:00, טלפוני גם בערב' },
    { key: 'contact', label: 'דרכי התקשרות', placeholder: 'טלפון, אימייל, כתובת...' },
    { key: 'cta_action', label: 'מה הפעולה שרוצים מהמבקר?', placeholder: 'לדוגמה: קביעת ייעוץ ראשוני חינם' },
  ],
  plumber: [
    { key: 'business_name', label: 'שם העסק / שם האינסטלטור', placeholder: 'לדוגמה: אינסטלציה מלר' },
    { key: 'specialty', label: 'אילו שירותים אתה מציע?', placeholder: 'לדוגמה: תיקון נזילות, סתימות, התקנות...' },
    { key: 'area', label: 'אזורי שירות', placeholder: 'לדוגמה: תל אביב, מרכז, 24/7' },
    { key: 'experience', label: 'ניסיון ויתרונות', placeholder: 'לדוגמה: 15 שנה, מגיע תוך שעה, מחירים הוגנים' },
    { key: 'contact', label: 'טלפון ודרכי התקשרות', placeholder: 'טלפון לחירום, וואטסאפ...' },
    { key: 'cta_action', label: 'מה הפעולה שרוצים מהמבקר?', placeholder: 'לדוגמה: חייג עכשיו לשיחה חינם' },
  ],
  cosmetics: [
    { key: 'business_name', label: 'שם הסטודיו / שם הקוסמטיקאית', placeholder: 'לדוגמה: סטודיו יופי של שירה' },
    { key: 'specialty', label: 'אילו טיפולים מציעים?', placeholder: 'לדוגמה: הסרת שיער, טיפולי פנים, עיצוב גבות...' },
    { key: 'location', label: 'מיקום', placeholder: 'לדוגמה: תל אביב, ברחוב דיזנגוף 50' },
    { key: 'hours', label: 'שעות קבלה', placeholder: 'לדוגמה: ראשון–שישי 10:00–20:00' },
    { key: 'contact', label: 'טלפון ואינסטגרם', placeholder: 'טלפון, אינסטגרם, וואטסאפ...' },
    { key: 'cta_action', label: 'מה הפעולה שרוצים מהמבקר?', placeholder: 'לדוגמה: קבעי תור עכשיו' },
  ],
  nails: [
    { key: 'business_name', label: 'שם הסטודיו', placeholder: 'לדוגמה: ציפורניים של נועה' },
    { key: 'specialty', label: 'אילו שירותים מציעים?', placeholder: 'לדוגמה: לק ג׳ל, טיפול ספא, עיטור, nail art...' },
    { key: 'location', label: 'מיקום', placeholder: 'לדוגמה: רמת גן, בבית או בסטודיו' },
    { key: 'hours', label: 'שעות עבודה', placeholder: 'לדוגמה: ימים א׳–ו׳ לפי תיאום מראש' },
    { key: 'contact', label: 'טלפון ואינסטגרם', placeholder: 'טלפון, אינסטגרם...' },
    { key: 'cta_action', label: 'מה הפעולה שרוצים מהמבקר?', placeholder: 'לדוגמה: שלחי הודעה לקביעת תור' },
  ],
  consultant: [
    { key: 'business_name', label: 'שם / שם הייעוץ', placeholder: 'לדוגמה: ישי לוי — ייעוץ עסקי' },
    { key: 'specialty', label: 'במה אתה מתמחה?', placeholder: 'לדוגמה: הגדלת מכירות, בניית מותג, דיגיטל...' },
    { key: 'experience', label: 'ניסיון ותוצאות מוכחות', placeholder: 'לדוגמה: ליוויתי 200+ עסקים, הגדלתי הכנסות ב-300%' },
    { key: 'audience', label: 'למי מיועד הייעוץ?', placeholder: 'לדוגמה: עסקים קטנים, יזמים, מנהלים...' },
    { key: 'contact', label: 'דרכי התקשרות', placeholder: 'טלפון, אימייל, לינקדאין...' },
    { key: 'cta_action', label: 'מה הפעולה שרוצים מהמבקר?', placeholder: 'לדוגמה: קבע שיחת אבחון חינם' },
  ],
  garage: [
    { key: 'business_name', label: 'שם המוסך', placeholder: 'לדוגמה: מוסך ביטון — מומחים ביפנים' },
    { key: 'specialty', label: 'אילו שירותים מציע המוסך?', placeholder: 'לדוגמה: תיקון מנועים, פחחות, בדיקות טסט...' },
    { key: 'brands', label: 'אילו מותגי רכב?', placeholder: 'לדוגמה: כל הרכבים, מתמחים ביפניים/גרמנים...' },
    { key: 'location', label: 'כתובת ושעות', placeholder: 'לדוגמה: חולון, ראשון–חמישי 8:00–18:00' },
    { key: 'contact', label: 'טלפון', placeholder: 'טלפון, וואטסאפ...' },
    { key: 'cta_action', label: 'מה הפעולה שרוצים מהמבקר?', placeholder: 'לדוגמה: קבע תור לבדיקה חינם' },
  ],
  electrician: [
    { key: 'business_name', label: 'שם העסק / שם החשמלאי', placeholder: 'לדוגמה: חשמל ישראלי — מוסמך ומהיר' },
    { key: 'specialty', label: 'אילו עבודות מבצעים?', placeholder: 'לדוגמה: לוחות חשמל, נקודות, תאורה, תקלות דחופות...' },
    { key: 'area', label: 'אזורי שירות', placeholder: 'לדוגמה: גוש דן, 24/7 לחירום' },
    { key: 'license', label: 'רישיון ואישורים', placeholder: 'לדוגמה: חשמלאי מוסמך ממשרד העבודה, 10 שנה ניסיון' },
    { key: 'contact', label: 'טלפון', placeholder: 'טלפון לחירום, וואטסאפ...' },
    { key: 'cta_action', label: 'מה הפעולה שרוצים מהמבקר?', placeholder: 'לדוגמה: חייג עכשיו לאומדן חינם' },
  ],
  painter: [
    { key: 'business_name', label: 'שם העסק / שם הצבעי', placeholder: 'לדוגמה: צביעה מקצועית — יוסי' },
    { key: 'specialty', label: 'אילו שירותים מציעים?', placeholder: 'לדוגמה: צביעה פנים/חוץ, טפטים, דקורציה, בניינים...' },
    { key: 'area', label: 'אזורי עבודה', placeholder: 'לדוגמה: כל הארץ, תוצאה מובטחת' },
    { key: 'experience', label: 'ניסיון ויתרונות', placeholder: 'לדוגמה: 20 שנה, חומרים איכותיים, ניקיון אחרי עבודה' },
    { key: 'contact', label: 'טלפון', placeholder: 'טלפון, וואטסאפ...' },
    { key: 'cta_action', label: 'מה הפעולה שרוצים מהמבקר?', placeholder: 'לדוגמה: קבל הצעת מחיר חינם' },
  ],
  dentist: [
    { key: 'business_name', label: 'שם הקליניקה / שם הרופא', placeholder: 'לדוגמה: ד"ר כהן — קליניקת שיניים' },
    { key: 'specialty', label: 'אילו טיפולים מציעים?', placeholder: 'לדוגמה: השתלות, יישור, הלבנה, טיפולי שורש...' },
    { key: 'location', label: 'מיקום ושעות', placeholder: 'לדוגמה: רמת אביב, ראשון–חמישי 9:00–19:00' },
    { key: 'experience', label: 'ניסיון והתמחות', placeholder: 'לדוגמה: 15 שנה, מומחה בהשתלות, קורסים בחו"ל' },
    { key: 'contact', label: 'טלפון לתיאום', placeholder: 'טלפון, וואטסאפ...' },
    { key: 'cta_action', label: 'מה הפעולה שרוצים מהמבקר?', placeholder: 'לדוגמה: קבע תור לאבחון חינם' },
  ],
  webdesigner: [
    { key: 'business_name', label: 'שם / שם הסטודיו', placeholder: 'לדוגמה: סטודיו וב — עיצוב אתרים' },
    { key: 'specialty', label: 'אילו שירותים מציעים?', placeholder: 'לדוגמה: אתרי תדמית, חנויות, דפי נחיתה, עיצוב UI/UX...' },
    { key: 'experience', label: 'ניסיון ותיק עבודות', placeholder: 'לדוגמה: 8 שנות ניסיון, 150+ אתרים, לקוחות מובילים...' },
    { key: 'audience', label: 'למי מיועד השירות?', placeholder: 'לדוגמה: עסקים קטנים, סטארטאפים, מסחר אלקטרוני...' },
    { key: 'contact', label: 'דרכי התקשרות', placeholder: 'טלפון, אימייל, פורטפוליו...' },
    { key: 'cta_action', label: 'מה הפעולה שרוצים מהמבקר?', placeholder: 'לדוגמה: קבל הצעת מחיר חינם' },
  ],
  seo: [
    { key: 'business_name', label: 'שם / שם הסוכנות', placeholder: 'לדוגמה: ראנק פרו — קידום אתרים' },
    { key: 'specialty', label: 'אילו שירותים מציעים?', placeholder: 'לדוגמה: SEO, Google Ads, פרסום ברשתות חברתיות, קידום מקומי...' },
    { key: 'experience', label: 'ניסיון ותוצאות מוכחות', placeholder: 'לדוגמה: 10 שנות ניסיון, הגדלתי תנועה ב-300%, 200+ לקוחות' },
    { key: 'audience', label: 'למי מיועד השירות?', placeholder: 'לדוגמה: עסקים מקומיים, חנויות אונליין, סטארטאפים...' },
    { key: 'contact', label: 'דרכי התקשרות', placeholder: 'טלפון, אימייל, לינקדאין...' },
    { key: 'cta_action', label: 'מה הפעולה שרוצים מהמבקר?', placeholder: 'לדוגמה: קבל אבחון SEO חינם' },
  ],
  developer: [
    { key: 'business_name', label: 'שם / שם החברה', placeholder: 'לדוגמה: דב דב — פיתוח תוכנה' },
    { key: 'specialty', label: 'במה מתמחים?', placeholder: 'לדוגמה: אפליקציות מובייל, מערכות ניהול, API, אוטומציות...' },
    { key: 'experience', label: 'ניסיון וטכנולוגיות', placeholder: 'לדוגמה: React, Node, Python, 10 שנות ניסיון, 80+ פרויקטים' },
    { key: 'audience', label: 'למי מיועד השירות?', placeholder: 'לדוגמה: סטארטאפים, עסקים שרוצים דיגיטציה, יזמים...' },
    { key: 'contact', label: 'דרכי התקשרות', placeholder: 'טלפון, אימייל, GitHub, לינקדאין...' },
    { key: 'cta_action', label: 'מה הפעולה שרוצים מהמבקר?', placeholder: 'לדוגמה: קבע שיחת היכרות חינם' },
  ],
  event_planner: [
    { key: 'business_name', label: 'שם העסק / שם המפיק', placeholder: 'לדוגמה: הפקות שלומי — אירועים מושלמים' },
    { key: 'specialty', label: 'אילו סוגי אירועים אתם מפיקים?', placeholder: 'לדוגמה: חתונות, בר/בת מצווה, אירועי חברה, ימי הולדת...' },
    { key: 'experience', label: 'ניסיון ומה מייחד אתכם?', placeholder: 'לדוגמה: 12 שנה, 500+ אירועים, ספקים בלעדיים, ליווי A-Z' },
    { key: 'area', label: 'אזורי שירות', placeholder: 'לדוגמה: כל הארץ, גני אירועים, אולמות, מקומות מיוחדים' },
    { key: 'audience', label: 'למי מיועד השירות?', placeholder: 'לדוגמה: זוגות, חברות, משפחות שרוצות אירוע יוקרתי...' },
    { key: 'contact', label: 'דרכי התקשרות', placeholder: 'טלפון, וואטסאפ, אינסטגרם...' },
    { key: 'cta_action', label: 'מה הפעולה שרוצים מהמבקר?', placeholder: 'לדוגמה: קבעו פגישת ייעוץ חינם' },
  ],
  other: [
    { key: 'business_name', label: 'שם העסק', placeholder: 'שם העסק שלך' },
    { key: 'specialty', label: 'מה אתה מציע / מה השירות?', placeholder: 'תאר את השירות שלך...' },
    { key: 'audience', label: 'למי מיועד השירות?', placeholder: 'מי קהל היעד שלך?' },
    { key: 'experience', label: 'ניסיון ומה מייחד אותך?', placeholder: 'שנות ניסיון, הישגים, יתרונות...' },
    { key: 'hours', label: 'שעות פעילות', placeholder: 'מתי אתה זמין?' },
    { key: 'contact', label: 'דרכי התקשרות', placeholder: 'טלפון, אימייל, כתובת...' },
    { key: 'cta_action', label: 'מה הפעולה שרוצים מהמבקר?', placeholder: 'לדוגמה: השאר פרטים לשיחה חינם' },
  ],
};

// Default questions for professions not listed explicitly
const DEFAULT_QUESTIONS = PROFESSION_QUESTIONS.other;

const STYLE_OPTIONS = [
  { value: 'dark_premium',  label: '🌑 פרימיום כהה',   colors: ['#050818', '#0d1117', '#6366f1'] },
  { value: 'bright_clean',  label: '☀️ בהיר ונקי',     colors: ['#ffffff', '#f8fafc', '#4f46e5'] },
  { value: 'bold_gradient', label: '🔥 גרדיאנט נועז',  colors: ['#1a0533', '#2d0b5a', '#e879f9'] },
  { value: 'nature_calm',   label: '🌿 טבעי ורגוע',    colors: ['#042f1e', '#064e3b', '#10b981'] },
  { value: 'corporate',     label: '💼 עסקי ומקצועי',  colors: ['#0c1445', '#1e3a8a', '#3b82f6'] },
  { value: 'luxury_gold',   label: '✨ יוקרה וזהב',    colors: ['#0a0804', '#1c1408', '#c9a84c'] },
];

const STEPS = [
  { id: 'profession', icon: Briefcase,  title: 'בחר מקצוע',       subtitle: 'מה תחום העיסוק שלך?' },
  { id: 'details',    icon: Target,     title: 'פרטי העסק',        subtitle: 'ספר לנו על העסק שלך' },
  { id: 'design',     icon: Palette,    title: 'כיוון עיצובי',    subtitle: 'איך הדף ייראה?' },
  { id: 'ref',        icon: Image,      title: 'השראה ורפרנס',    subtitle: 'תמונה או קישור (אופציונלי)' },
];

export default function AILandingWizard({ onComplete, onClose }) {
  const [step, setStep] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [uploadingRef, setUploadingRef] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);
  const fileInputRef = useRef(null);
  const heroInputRef = useRef(null);

  const [data, setData] = useState({
    profession: '',
    style: '',
    custom_colors: '',
    ref_url: '',
    ref_image_url: '',
    hero_image_url: '',
    extra_instructions: '',
    // dynamic profession fields filled in step 1
    business_name: '',
    specialty: '',
    experience: '',
    hours: '',
    contact: '',
    cta_action: '',
    location: '',
    area: '',
    audience: '',
    brands: '',
    license: '',
  });

  const update = (key, value) => setData(d => ({ ...d, [key]: value }));

  const currentProfession = PROFESSIONS.find(p => p.value === data.profession);
  const professionQuestions = data.profession
    ? (PROFESSION_QUESTIONS[data.profession] || DEFAULT_QUESTIONS)
    : [];

  const canProceed = () => {
    if (step === 0) return !!data.profession;
    if (step === 1) return true; // all fields optional — AI generates from profession alone
    if (step === 2) return !!data.style;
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

  const handleHeroUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingHero(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    update('hero_image_url', file_url);
    setUploadingHero(false);
  };

  const handleGenerate = async () => {
    setGenerating(true);
    const styleObj = STYLE_OPTIONS.find(s => s.value === data.style);

    const styleGuide = {
      dark_premium:  { mood: 'Deep dark premium like Apple/Vercel. Near-black backgrounds, single glowing accent', colors: ['#050818','#0d1117','#6366f1'] },
      bright_clean:  { mood: 'Clean minimal like Linear/Notion. Pure white, generous whitespace, strong single accent', colors: ['#ffffff','#f8fafc','#4f46e5'] },
      bold_gradient: { mood: 'Bold dramatic like Stripe/Loom. Deep purple to hot pink gradient, neon accent', colors: ['#1a0533','#2d0b5a','#e879f9'] },
      nature_calm:   { mood: 'Organic calming like Calm/Headspace. Deep greens, cream sections, emerald accent', colors: ['#042f1e','#064e3b','#10b981'] },
      corporate:     { mood: 'Professional trustworthy like Salesforce. Dark navy, business blue, clean white', colors: ['#0c1445','#1e3a8a','#3b82f6'] },
      luxury_gold:   { mood: 'Ultra luxury like Rolex/LV. Black champagne gold, elegant minimal, restrained', colors: ['#0a0804','#1c1408','#c9a84c'] },
    };

    const guide = styleGuide[data.style] || styleGuide.dark_premium;

    // Build details summary from filled fields
    const details = professionQuestions
      .filter(q => data[q.key])
      .map(q => `${q.label}: ${data[q.key]}`)
      .join('\n');

    // ── Step 1: if ref_url provided, fetch it first to extract design tokens ──
    let refAnalysis = '';
    if (data.ref_url) {
      try {
        const refResult = await base44.integrations.Core.InvokeLLM({
          prompt: `You are an expert UI/UX analyst. Analyze this website: ${data.ref_url}
          
Extract PRECISELY:
1. COLOR PALETTE: exact hex codes for background(s), text, accent/CTA button, secondary elements
2. TYPOGRAPHY: font family names, heading sizes (in rem/px), font weights, letter-spacing values
3. LAYOUT STRUCTURE: section order (hero → stats → features → testimonial etc.), grid columns, spacing density (compact/airy)
4. VISUAL MOOD: dark/light, glassmorphism, gradients, shadows, border styles
5. CTA BUTTON STYLE: shape (rounded/pill/square), gradient/solid/outline, size

Return as JSON:
{
  "bgColor": "hex",
  "bgColor2": "hex or null",
  "accentColor": "hex",
  "textColor": "hex",
  "lightBg": "hex",
  "darkText": "hex",
  "fontFamily": "font name",
  "headingSize": "5xl or 6xl or 7xl",
  "fontWeight": "black or bold",
  "borderRadius": "none or md or xl or 2xl or 3xl",
  "btnStyle": "gradient or solid or outline",
  "mood": "one sentence description",
  "sectionOrder": ["hero","stats","features","bullets","testimonial"]
}`,
          add_context_from_internet: true,
          model: 'gemini_3_flash',
          response_json_schema: {
            type: 'object',
            properties: {
              bgColor: { type: 'string' }, bgColor2: { type: 'string' },
              accentColor: { type: 'string' }, textColor: { type: 'string' },
              lightBg: { type: 'string' }, darkText: { type: 'string' },
              fontFamily: { type: 'string' }, headingSize: { type: 'string' },
              fontWeight: { type: 'string' }, borderRadius: { type: 'string' },
              btnStyle: { type: 'string' }, mood: { type: 'string' },
              sectionOrder: { type: 'array', items: { type: 'string' } },
            }
          }
        });
        refAnalysis = `
## REFERENCE SITE ANALYSIS (${data.ref_url}):
YOU MUST replicate this exact design language:
- Background: ${refResult.bgColor} → ${refResult.bgColor2 || 'solid'}
- Accent/CTA color: ${refResult.accentColor}
- Text color: ${refResult.textColor}
- Light sections bg: ${refResult.lightBg}
- Font: ${refResult.fontFamily}, heading size: ${refResult.headingSize}, weight: ${refResult.fontWeight}
- Border radius style: ${refResult.borderRadius}
- Button style: ${refResult.btnStyle}
- Visual mood: ${refResult.mood}
- Section order to follow: ${(refResult.sectionOrder || []).join(' → ')}

OVERRIDE the default style guide below with these reference values. The reference site's design is the PRIMARY source of truth.
Use bgColor="${refResult.bgColor}", bgColor2="${refResult.bgColor2 || refResult.bgColor}", accentColor="${refResult.accentColor}", textColor="${refResult.textColor}", fontFamily="${refResult.fontFamily}", headingSize="${refResult.headingSize}", fontWeight="${refResult.fontWeight}", borderRadius="${refResult.borderRadius}", btnStyle="${refResult.btnStyle}" in the design JSON.`;
      } catch(e) {
        refAnalysis = `\nReference URL provided: ${data.ref_url} — use its visual style as inspiration.`;
      }
    }

    const profLabel = currentProfession?.label || 'עסק';
    const profDesc  = currentProfession?.desc  || 'עסק בישראל';

    const prompt = `You are a world-class landing page designer and copywriter. You specialize in high-converting Israeli service business landing pages.

## PROFESSION: ${profLabel} (${profDesc})

## BUSINESS DETAILS (use everything provided; if a field is empty, invent a realistic professional example for this profession):
${details || `Profession: ${profDesc} — generate a compelling, realistic example page for this type of business in Israel.`}
${data.extra_instructions ? `\nExtra instructions: ${data.extra_instructions}` : ''}
${data.ref_image_url ? '\nREFERENCE IMAGE PROVIDED: Extract its exact color palette, typography, layout density and visual mood — apply to design JSON.' : ''}
${refAnalysis}

## STYLE: ${styleObj?.label || 'פרימיום כהה'} — ${guide.mood}
${data.custom_colors ? `Brand colors override: ${data.custom_colors}` : ''}

## LAYOUT STRUCTURE — FOLLOW THIS EXACT SECTION ORDER:
The page must follow this wireframe layout precisely:

1. **HERO** (already rendered separately) — headline + subheadline + CTA button + trust badges
2. **SHORT BENEFITS** — 3 icon cards in a row (stats-style), each with a short title and 1-line description
3. **FEATURE DEEP-DIVE #1** — text on LEFT, image placeholder on RIGHT. H3 title + 2-3 paragraph body + CTA button
4. **FEATURE DEEP-DIVE #2** — image placeholder on LEFT, text on RIGHT. H3 title + 2-3 paragraph body + CTA button  
5. **FEATURE DEEP-DIVE #3** — text on LEFT, image placeholder on RIGHT. H3 title + 2-3 paragraph body + CTA button
6. **SOCIAL PROOF / LOGOS** — H2 intro + row of 6-8 trust badges / client logos (use text labels)
7. **TESTIMONIAL** — dark background, star rating, long quote, author name + role
8. **BULLET LIST** — H2 title + 6 specific promises with check icons
${data.hours ? `9. **HOURS & CONTACT** — dedicated text block showing: hours "${data.hours}"${data.contact ? ` and contact "${data.contact}"` : ''}` : ''}

## COPYWRITING RULES:
- ALL TEXT IN FLUENT NATURAL HEBREW
- Headline: powerful, speaks to customer pain. Uses business name if provided, otherwise craft one for ${profDesc}. Max 8 words.
- Subheadline: 1-2 sentences. Specific value proposition for this profession.
- Every section must reference REAL details from the business fields above (or realistic invented examples for this profession)
- CTA text everywhere: "${data.cta_action || 'השאר פרטים'}"
- Stats/numbers: use REAL numbers from the business details if provided, else realistic professional numbers
- Testimonial: realistic Israeli name, mentions specific service

## OUTPUT — Return ONLY valid JSON:
{
  "name": "short internal page name in Hebrew",
  "headline": "powerful Hebrew headline max 8 words",
  "subheadline": "1-2 sentences value proposition in Hebrew",
  "cta_text": "${data.cta_action || 'השאר פרטים'}",
  "design": {
    "bgColor": "${refAnalysis ? 'FROM REFERENCE ABOVE' : guide.colors[0]}",
    "bgColor2": "${refAnalysis ? 'FROM REFERENCE ABOVE' : guide.colors[1]}",
    "accentColor": "${refAnalysis ? 'FROM REFERENCE ABOVE' : guide.colors[2]}",
    "textColor": "#ffffff",
    "lightBg": "very light tinted hex for alternating white sections",
    "darkText": "#0f172a",
    "fontFamily": "${refAnalysis ? 'FROM REFERENCE ABOVE' : 'Heebo'}",
    "headingSize": "${refAnalysis ? 'FROM REFERENCE ABOVE' : '6xl'}",
    "fontWeight": "${refAnalysis ? 'FROM REFERENCE ABOVE' : 'black'}",
    "borderRadius": "${refAnalysis ? 'FROM REFERENCE ABOVE' : '2xl'}",
    "btnStyle": "${refAnalysis ? 'FROM REFERENCE ABOVE' : 'gradient'}"
  },
  "blocks": [
    {
      "id": "benefits",
      "type": "features",
      "title": "H2 short benefits section title in Hebrew",
      "items": [
        {"icon": "check", "title": "Short benefit 1", "desc": "One line description specific to this business"},
        {"icon": "star",  "title": "Short benefit 2", "desc": "One line description specific to this business"},
        {"icon": "zap",   "title": "Short benefit 3", "desc": "One line description specific to this business"}
      ]
    },
    {
      "id": "feature1",
      "type": "text",
      "title": "H3 core benefit / value prop title #1",
      "content": "2-3 paragraphs in Hebrew. Specific to this profession. Explain the service, the benefit to the customer, why choose this business. Include a CTA hint at the end."
    },
    {
      "id": "feature2",
      "type": "text",
      "title": "H3 core benefit / value prop title #2",
      "content": "2-3 paragraphs in Hebrew. Different angle — focus on process, trust, or results. Specific and compelling."
    },
    {
      "id": "feature3",
      "type": "text",
      "title": "H3 core benefit / value prop title #3",
      "content": "2-3 paragraphs in Hebrew. Third unique selling point. Could focus on guarantee, speed, pricing transparency, or unique method."
    },
    {
      "id": "logos",
      "type": "bullet",
      "title": "H2 social proof intro — e.g. לקוחות שכבר סמכו עלינו",
      "items": "לקוח / שותף 1\nלקוח / שותף 2\nלקוח / שותף 3\nלקוח / שותף 4\nלקוח / שותף 5\nלקוח / שותף 6",
      "icon": "star"
    },
    {
      "id": "testimonial",
      "type": "testimonial",
      "content": "Long realistic Hebrew testimonial (3-4 sentences) mentioning specific services of this business. Very specific and believable.",
      "author": "Realistic Israeli full name",
      "role": "profession or city — e.g. בעל עסק, תל אביב",
      "stars": 5
    },
    {
      "id": "bullets",
      "type": "bullet",
      "title": "H2 action-oriented section title — e.g. למה לבחור בנו?",
      "items": "Promise 1 specific to this business\nPromise 2\nPromise 3\nPromise 4\nPromise 5\nPromise 6",
      "icon": "check"
    }${data.hours || data.contact ? `,
    {
      "id": "contact_hours",
      "type": "text",
      "title": "שעות פעילות ויצירת קשר",
      "content": "${data.hours ? `שעות עבודה: ${data.hours}` : ''}${data.hours && data.contact ? ' | ' : ''}${data.contact ? `צרו קשר: ${data.contact}` : ''}"
    }` : ''}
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

    const blocks = result.blocks || [];
    if (data.ref_image_url) {
      blocks.unshift({ id: 'ref-img', type: 'image', src: data.ref_image_url, caption: '' });
    }

    const pageData = {
      name: result.name || data.business_name,
      template: 'hero',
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

  const progress = (step / STEPS.length) * 100 + 25;
  const currentStep = STEPS[step];
  const StepIcon = currentStep.icon;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" dir="rtl">
      <div className="bg-card rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col" style={{ maxHeight: '92vh' }}>

        {/* Header */}
        <div className="relative px-8 pt-7 pb-5 border-b border-border shrink-0">
          <button onClick={onClose} className="absolute left-5 top-5 p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors">
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
              <Wand2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">בנה דף נחיתה עם AI</h2>
              <p className="text-sm text-muted-foreground">{currentStep.subtitle}</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">{currentStep.title}</span>
              <span>{step + 1} / {STEPS.length}</span>
            </div>
            <Progress value={progress} className="h-1.5" />
          </div>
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
        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4">

          {/* Step 0 — Profession picker */}
          {step === 0 && (
            <>
              <p className="text-sm text-muted-foreground">בחר את המקצוע שלך — ה-AI יתאים את השאלות והעיצוב בהתאם</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {PROFESSIONS.map(p => (
                  <button
                    key={p.value}
                    onClick={() => update('profession', p.value)}
                    className={`p-3 rounded-xl border-2 text-right transition-all duration-150 ${
                      data.profession === p.value
                        ? 'border-primary bg-primary/8 shadow-glow-sm'
                        : 'border-border hover:border-primary/40 hover:bg-muted/50'
                    }`}
                  >
                    <div className="text-sm font-bold text-foreground leading-tight">{p.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{p.desc}</div>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Step 1 — Dynamic profession questions */}
          {step === 1 && (
            <>
              <div className="flex items-center gap-2 bg-primary/5 border border-primary/15 rounded-xl px-4 py-2.5">
                <span className="text-lg">{currentProfession?.label.split(' ')[0]}</span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{currentProfession?.label}</p>
                  <p className="text-xs text-muted-foreground">מלא את הפרטים ו-AI ייצור דף מותאם אישית</p>
                </div>
              </div>

              {professionQuestions.map((q) => (
                <div key={q.key}>
                  <Label className="text-sm font-semibold mb-1.5 block">{q.label}</Label>
                  {q.key === 'specialty' || q.key === 'experience' || q.key === 'audience' ? (
                    <Textarea
                      value={data[q.key] || ''}
                      onChange={e => update(q.key, e.target.value)}
                      placeholder={q.placeholder}
                      rows={2}
                      className="resize-none"
                    />
                  ) : (
                    <Input
                      value={data[q.key] || ''}
                      onChange={e => update(q.key, e.target.value)}
                      placeholder={q.placeholder}
                    />
                  )}
                </div>
              ))}

              {/* Hero image upload */}
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">
                  <Upload className="inline w-3.5 h-3.5 ml-1 -mt-0.5" />
                  תמונה לרקע ה-Hero (אופציונלי)
                </Label>
                <input ref={heroInputRef} type="file" accept="image/*" className="hidden" onChange={handleHeroUpload} />
                {data.hero_image_url ? (
                  <div className="relative rounded-xl overflow-hidden border border-border">
                    <img src={data.hero_image_url} alt="hero" className="w-full h-28 object-cover" />
                    <button onClick={() => update('hero_image_url', '')} className="absolute top-2 left-2 p-1 bg-black/60 rounded-lg text-white hover:bg-black/80">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => heroInputRef.current?.click()}
                    disabled={uploadingHero}
                    className="w-full h-20 border-2 border-dashed border-border hover:border-primary/50 rounded-xl flex items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-all text-xs font-medium"
                  >
                    {uploadingHero ? <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" /> : <><Upload className="w-4 h-4" /> לחץ להעלאה</>}
                  </button>
                )}
              </div>
            </>
          )}

          {/* Step 2 — Design */}
          {step === 2 && (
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
                      <div className="flex gap-1 mb-2">
                        {s.colors.map((c, i) => (
                          <div key={i} className="w-4 h-4 rounded-full border border-border/40" style={{ background: c }} />
                        ))}
                      </div>
                      <div className="text-sm font-semibold text-foreground">{s.label}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">צבעי מותג (אופציונלי)</Label>
                <Input value={data.custom_colors} onChange={e => update('custom_colors', e.target.value)} placeholder="לדוגמה: כחול #1e40af, זהב #d97706" />
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">הוראות נוספות (אופציונלי)</Label>
                <Textarea value={data.extra_instructions} onChange={e => update('extra_instructions', e.target.value)} placeholder="סגנון כתיבה, טון, מה לכלול / לא לכלול..." rows={2} className="resize-none" />
              </div>
            </>
          )}

          {/* Step 3 — Reference */}
          {step === 3 && (
            <>
              <div className="bg-muted/60 rounded-xl px-4 py-3 text-sm text-muted-foreground">
                שני השדות אופציונליים — ניתן לדלג ולייצר מיד
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">
                  <Link2 className="inline w-3.5 h-3.5 ml-1 -mt-0.5" />
                  קישור לאתר רפרנס
                </Label>
                <Input value={data.ref_url} onChange={e => update('ref_url', e.target.value)} placeholder="https://example.com" dir="ltr" />
              </div>
              <div>
                <Label className="text-sm font-semibold mb-1.5 block">
                  <Upload className="inline w-3.5 h-3.5 ml-1 -mt-0.5" />
                  תמונת רפרנס (screenshot, עיצוב...)
                </Label>
                <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                {data.ref_image_url ? (
                  <div className="relative rounded-xl overflow-hidden border border-border">
                    <img src={data.ref_image_url} alt="reference" className="w-full h-36 object-cover" />
                    <button onClick={() => update('ref_image_url', '')} className="absolute top-2 left-2 p-1 bg-black/60 rounded-lg text-white hover:bg-black/80">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadingRef}
                    className="w-full h-24 border-2 border-dashed border-border hover:border-primary/50 rounded-xl flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-all"
                  >
                    {uploadingRef
                      ? <div className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                      : <><Upload className="w-5 h-5" /><span className="text-sm font-medium">לחץ להעלאה</span></>
                    }
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-8 py-5 border-t border-border flex items-center justify-between gap-3 shrink-0 bg-card">
          <Button variant="ghost" onClick={() => step === 0 ? onClose() : setStep(s => s - 1)} className="gap-2 text-muted-foreground">
            <ChevronRight className="w-4 h-4" />
            {step === 0 ? 'ביטול' : 'חזור'}
          </Button>

          {step < STEPS.length - 1 ? (
            <Button onClick={() => setStep(s => s + 1)} disabled={!canProceed()} className="gap-2 px-6">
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
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />יוצר דף פרימיום...</>
              ) : (
                <><Wand2 className="w-4 h-4" />צור דף נחיתה עם AI</>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
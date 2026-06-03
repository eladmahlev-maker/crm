// Catalog of section types for the wireframe wizard.
// Each section has questions for the user + AI recommendations for what's next.

export const SECTION_TYPES = [
  {
    id: 'hero',
    label: 'Hero — כותרת ראשית',
    icon: '🦸',
    description: 'הסקשן הראשון שכל מבקר רואה. כותרת חזקה + הסבר קצר + כפתור פעולה.',
    required: true,
    fields: [
      { key: 'title', label: 'כותרת ראשית', type: 'text', placeholder: 'לדוגמה: הפתרון המוביל לעסק שלך', aiPrompt: 'כותרת ראשית קצרה ומשכנעת ל-Hero של עסק' },
      { key: 'subtitle', label: 'תת-כותרת', type: 'textarea', placeholder: 'הסבר קצר על מה שאתה מציע', optional: true, aiPrompt: 'תת-כותרת של משפט-שניים שמסבירה את הערך' },
      { key: 'cta_primary', label: 'כפתור ראשי', type: 'text', placeholder: 'התחל עכשיו', aiPrompt: 'טקסט קצר וממיר לכפתור CTA ראשי' },
      { key: 'cta_secondary', label: 'כפתור משני', type: 'text', placeholder: 'למד עוד', optional: true, aiPrompt: 'טקסט לכפתור משני' },
    ],
  },
  {
    id: 'about',
    label: 'אודות — הסיפור שלך',
    icon: '👤',
    description: 'ספר ללקוחות מי אתה, מה הסיפור והערכים שלך.',
    fields: [
      { key: 'title', label: 'כותרת הסקשן', type: 'text', placeholder: 'הסיפור שלנו', aiPrompt: 'כותרת לסקשן אודות' },
      { key: 'content', label: 'תוכן האודות', type: 'textarea', rows: 5, placeholder: 'ספר על העסק שלך, מה אתה עושה, מה הניסיון שלך...', aiPrompt: 'פסקת אודות לעסק (2-4 משפטים)' },
    ],
  },
  {
    id: 'features',
    label: 'יתרונות / שירותים',
    icon: '⚡',
    description: 'הצג 3-6 יתרונות/שירותים מרכזיים שלך עם אייקונים.',
    fields: [
      { key: 'title', label: 'כותרת', type: 'text', placeholder: 'למה לבחור בנו?', aiPrompt: 'כותרת לסקשן יתרונות' },
      { key: 'subtitle', label: 'תת-כותרת', type: 'text', optional: true, aiPrompt: 'תת-כותרת קצרה לסקשן יתרונות' },
      { key: 'items_text', label: 'יתרונות (אחד בשורה: כותרת | תיאור)', type: 'textarea', rows: 6, placeholder: 'מהיר | ביצועים מעולים\nמאובטח | אבטחה ברמה גבוהה\nתמיכה | זמינות 24/7', aiPrompt: 'שלושה יתרונות עיקריים בפורמט: כותרת | תיאור (שורה לכל יתרון)' },
    ],
  },
  {
    id: 'testimonials',
    label: 'המלצות לקוחות',
    icon: '⭐',
    description: 'הצג ביקורות והמלצות מלקוחות מרוצים — בונה אמון.',
    fields: [
      { key: 'title', label: 'כותרת', type: 'text', placeholder: 'מה אומרים עלינו', aiPrompt: 'כותרת לסקשן המלצות' },
      { key: 'items_text', label: 'המלצות (שם | תפקיד | תוכן בכל שורה)', type: 'textarea', rows: 6, placeholder: 'ישראל ישראלי | מנכ"ל | שירות מעולה ומקצועי\nשרה כהן | יזמית | תוצאות מדהימות', aiPrompt: '3 המלצות לקוחות בפורמט: שם | תפקיד | תוכן ההמלצה (שורה לכל המלצה)' },
    ],
  },
  {
    id: 'stats',
    label: 'סטטיסטיקות',
    icon: '📊',
    description: 'הצג מספרים מרשימים — שנים בתחום, לקוחות, פרויקטים.',
    fields: [
      { key: 'title', label: 'כותרת', type: 'text', optional: true, placeholder: 'המספרים מדברים', aiPrompt: 'כותרת לסקשן סטטיסטיקות' },
      { key: 'items_text', label: 'נתונים (מספר | תיאור בכל שורה)', type: 'textarea', rows: 4, placeholder: '500+ | לקוחות מרוצים\n10+ | שנות ניסיון\n98% | שביעות רצון', aiPrompt: 'ארבעה נתונים מרשימים בפורמט: ערך | תיאור' },
    ],
  },
  {
    id: 'pricing',
    label: 'מחירים / חבילות',
    icon: '💰',
    description: 'הצג את החבילות והמחירים שלך.',
    fields: [
      { key: 'title', label: 'כותרת', type: 'text', placeholder: 'מחירים שקופים', aiPrompt: 'כותרת לסקשן מחירים' },
      { key: 'subtitle', label: 'תת-כותרת', type: 'text', optional: true, aiPrompt: 'תת-כותרת לסקשן מחירים' },
      { key: 'plans_text', label: 'תוכניות (שם | מחיר | יתרון1, יתרון2, יתרון3 בכל שורה)', type: 'textarea', rows: 5, placeholder: 'בסיסי | ₪99 לחודש | עד 5 משתמשים, 10GB, תמיכה במייל\nמקצועי | ₪199 לחודש | עד 25 משתמשים, 50GB, תמיכה מלאה, API', aiPrompt: '3 חבילות מחיר בפורמט: שם | מחיר | יתרונות מופרדים בפסיק' },
    ],
  },
  {
    id: 'faq',
    label: 'שאלות נפוצות',
    icon: '❓',
    description: 'ענה על שאלות נפוצות — מקטין חיכוך.',
    fields: [
      { key: 'title', label: 'כותרת', type: 'text', placeholder: 'שאלות נפוצות', aiPrompt: 'כותרת לסקשן FAQ' },
      { key: 'items_text', label: 'שאלות (שאלה | תשובה בכל שורה)', type: 'textarea', rows: 6, placeholder: 'איך זה עובד? | תהליך פשוט בשלושה שלבים\nכמה זמן לוקח? | תוך 24 שעות', aiPrompt: '4 שאלות ותשובות נפוצות לעסק בפורמט: שאלה | תשובה' },
    ],
  },
  {
    id: 'steps',
    label: 'איך זה עובד',
    icon: '📋',
    description: 'הסבר את התהליך ב-3 שלבים פשוטים.',
    fields: [
      { key: 'title', label: 'כותרת', type: 'text', placeholder: 'איך זה עובד', aiPrompt: 'כותרת לסקשן שלבים' },
      { key: 'items_text', label: 'שלבים (כותרת | תיאור בכל שורה)', type: 'textarea', rows: 4, placeholder: 'נרשמים | הרשמה מהירה תוך דקות\nמגדירים | התאמה אישית של המערכת\nמצליחים | תוצאות מיידיות', aiPrompt: '3 שלבי תהליך בפורמט: כותרת | תיאור' },
    ],
  },
  {
    id: 'team',
    label: 'הצוות שלנו',
    icon: '👥',
    description: 'הכר את הצוות מאחורי העסק.',
    fields: [
      { key: 'title', label: 'כותרת', type: 'text', placeholder: 'הצוות שלנו', aiPrompt: 'כותרת לסקשן צוות' },
      { key: 'subtitle', label: 'תת-כותרת', type: 'text', optional: true, aiPrompt: 'תת-כותרת לסקשן צוות' },
      { key: 'members_text', label: 'חברי צוות (שם | תפקיד בכל שורה)', type: 'textarea', rows: 4, placeholder: 'ישראל ישראלי | מנכ"ל\nשרה כהן | מנהלת שיווק', aiPrompt: '3 חברי צוות בפורמט: שם | תפקיד' },
    ],
  },
  {
    id: 'gallery',
    label: 'גלריה',
    icon: '🖼️',
    description: 'הצג תמונות של העבודות / המוצרים שלך.',
    fields: [
      { key: 'title', label: 'כותרת', type: 'text', placeholder: 'הגלריה שלנו', aiPrompt: 'כותרת לסקשן גלריה' },
    ],
  },
  {
    id: 'cta',
    label: 'קריאה לפעולה',
    icon: '🎯',
    description: 'דחוף את המבקר לפעולה — להירשם, ליצור קשר, לקנות.',
    fields: [
      { key: 'title', label: 'כותרת', type: 'text', placeholder: 'מוכן להתחיל?', aiPrompt: 'כותרת קצרה ומגייסת לסקשן CTA' },
      { key: 'subtitle', label: 'תת-כותרת', type: 'text', optional: true, aiPrompt: 'תת-כותרת ל-CTA' },
      { key: 'cta_primary', label: 'טקסט הכפתור', type: 'text', placeholder: 'התחל עכשיו', aiPrompt: 'טקסט קצר וממיר לכפתור CTA' },
    ],
  },
  {
    id: 'contact',
    label: 'צור קשר',
    icon: '📬',
    description: 'טופס יצירת קשר ופרטי התקשרות.',
    required: true,
    fields: [
      { key: 'title', label: 'כותרת', type: 'text', placeholder: 'צור קשר', aiPrompt: 'כותרת לסקשן יצירת קשר' },
      { key: 'subtitle', label: 'תת-כותרת', type: 'text', optional: true, aiPrompt: 'תת-כותרת לסקשן צור קשר' },
      { key: 'phone', label: 'טלפון', type: 'text', optional: true },
      { key: 'email', label: 'אימייל', type: 'text', optional: true },
      { key: 'address', label: 'כתובת', type: 'text', optional: true },
    ],
  },
];

export function getSectionDef(id) {
  return SECTION_TYPES.find(s => s.id === id);
}

// Default recommended flow order
export const RECOMMENDED_FLOW = ['hero', 'about', 'features', 'testimonials', 'stats', 'pricing', 'faq', 'cta', 'contact'];

export function getNextRecommended(addedIds) {
  const set = new Set(addedIds);
  for (const id of RECOMMENDED_FLOW) {
    if (!set.has(id)) return id;
  }
  return null;
}
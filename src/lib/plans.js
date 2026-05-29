// הגדרת התוכניות והמכסות שלהן.
// מקור אחד לאמת — משמש גם בדף בחירת התוכנית וגם באכיפת המכסות באפליקציה.

export const PLANS = {
  starter: {
    id: 'starter',
    name: 'Starter',
    tagline: 'להתחלה מצוינת',
    price: 199,
    color: '#6366f1',
    features: {
      websites: 1,
      landing_pages: 5,
      courses: 1,
      bio_pages: 1,
      mailing_per_month: 250,
      automations: 3,
      crm_leads: 500,
      ai_credits: 50,
    },
    highlights: [
      'אתר ראשי אחד',
      'עד 5 דפי נחיתה',
      'קורס דיגיטלי אחד',
      'דף ביו אחד',
      'דיוור עד 250 נמענים בחודש',
      'עד 3 אוטומציות פעילות',
      'CRM עד 500 לידים',
    ],
  },
  growth: {
    id: 'growth',
    name: 'Growth',
    tagline: 'הכי פופולרי',
    price: 399,
    color: '#a855f7',
    popular: true,
    features: {
      websites: 1,
      landing_pages: 20,
      courses: 5,
      bio_pages: 2,
      mailing_per_month: 500,
      automations: 10,
      crm_leads: 5000,
      ai_credits: 250,
    },
    highlights: [
      'אתר ראשי + בלוג',
      'עד 20 דפי נחיתה',
      '5 קורסים דיגיטליים',
      '2 דפי ביו',
      'דיוור עד 500 נמענים בחודש',
      'עד 10 אוטומציות פעילות',
      'CRM עד 5,000 לידים',
    ],
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    tagline: 'ללא הגבלה',
    price: 799,
    color: '#ec4899',
    features: {
      websites: -1,
      landing_pages: -1,
      courses: -1,
      bio_pages: -1,
      mailing_per_month: 1500,
      automations: -1,
      crm_leads: -1,
      ai_credits: 1000,
    },
    highlights: [
      'אתרים ללא הגבלה',
      'דפי נחיתה ללא הגבלה',
      'קורסים ללא הגבלה',
      'דפי ביו ללא הגבלה',
      'דיוור עד 1,500 נמענים בחודש',
      'אוטומציות ללא הגבלה',
      'CRM ללא הגבלת לידים',
    ],
  },
};

export const PLAN_LIST = [PLANS.starter, PLANS.growth, PLANS.pro];

export const formatLimit = (v) => (v === -1 ? 'ללא הגבלה' : v.toLocaleString('he-IL'));
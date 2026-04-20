// ─── Block Templates Library ────────────────────────────────────────────────
// Each section type has multiple design variants.
// Each block has: id, type, label, category, variant, defaultData

export const BLOCK_CATEGORIES = [
  { id: 'navbar',      label: '🧭 תפריט',           icon: 'Menu' },
  { id: 'hero',        label: '🦸 Hero',           icon: 'Sparkles' },
  { id: 'about',       label: '👤 אודות',           icon: 'User' },
  { id: 'features',    label: '⚡ יתרונות',         icon: 'Zap' },
  { id: 'testimonials',label: '⭐ ביקורות',         icon: 'Star' },
  { id: 'contact',     label: '📬 צור קשר',         icon: 'Mail' },
  { id: 'pricing',     label: '💰 מחירים',          icon: 'DollarSign' },
  { id: 'gallery',     label: '🖼️ גלריה',           icon: 'Image' },
  { id: 'stats',       label: '📊 סטטיסטיקות',      icon: 'BarChart2' },
  { id: 'team',        label: '👥 צוות',             icon: 'Users' },
  { id: 'faq',         label: '❓ שאלות נפוצות',    icon: 'HelpCircle' },
  { id: 'cta',         label: '🎯 קריאה לפעולה',    icon: 'Target' },
  { id: 'blog',        label: '📝 בלוג',             icon: 'FileText' },
  { id: 'logo_bar',    label: '🏆 לוגואים',         icon: 'Award' },
  { id: 'video',       label: '🎬 וידאו',            icon: 'Play' },
  { id: 'steps',       label: '📋 שלבים',            icon: 'List' },
  { id: 'footer',      label: '🔻 פוטר',             icon: 'AlignBottom' },
  { id: 'ecommerce',   label: '🛍️ חנות',            icon: 'ShoppingCart' },
];

export const BLOCK_TEMPLATES = [

  // ═══════════════════════════════════════════
  // NAVBAR
  // ═══════════════════════════════════════════
  {
    id: 'navbar_light',
    category: 'navbar',
    variant: 1,
    label: 'תפריט בהיר',
    thumbnail: '🧭',
    defaultData: {
      type: 'navbar',
      variant: 'light',
      brand: 'המותג שלך',
      logo: '',
      links: [
        { label: 'ראשי', href: '#' },
        { label: 'אודות', href: '#' },
        { label: 'שירותים', href: '#' },
        { label: 'צור קשר', href: '#' },
      ],
      cta: 'התחל עכשיו',
    }
  },
  {
    id: 'navbar_dark',
    category: 'navbar',
    variant: 2,
    label: 'תפריט כהה',
    thumbnail: '🌑',
    defaultData: {
      type: 'navbar',
      variant: 'dark',
      brand: 'המותג שלך',
      logo: '',
      links: [
        { label: 'ראשי', href: '#' },
        { label: 'אודות', href: '#' },
        { label: 'שירותים', href: '#' },
        { label: 'צור קשר', href: '#' },
      ],
      cta: 'התחל עכשיו',
    }
  },
  {
    id: 'navbar_transparent',
    category: 'navbar',
    variant: 3,
    label: 'תפריט שקוף',
    thumbnail: '💎',
    defaultData: {
      type: 'navbar',
      variant: 'transparent',
      brand: 'המותג שלך',
      logo: '',
      links: [
        { label: 'ראשי', href: '#' },
        { label: 'אודות', href: '#' },
        { label: 'שירותים', href: '#' },
        { label: 'צור קשר', href: '#' },
      ],
      cta: 'צור קשר',
    }
  },

  // ═══════════════════════════════════════════
  // HERO
  // ═══════════════════════════════════════════
  {
    id: 'hero_centered',
    category: 'hero',
    variant: 1,
    label: 'Hero ממורכז',
    thumbnail: '🦸',
    defaultData: {
      type: 'hero',
      variant: 'centered',
      badge: 'הצעה מיוחדת',
      title: 'כותרת ראשית מרשימה',
      subtitle: 'תת-כותרת שמסבירה את הערך שלך בשני משפטים קצרים ומשכנעים.',
      cta_primary: 'התחל עכשיו',
      cta_secondary: 'למד עוד',
      image: '',
      bg_style: 'gradient',
    }
  },
  {
    id: 'hero_split',
    category: 'hero',
    variant: 2,
    label: 'Hero מפוצל',
    thumbnail: '🦸',
    defaultData: {
      type: 'hero',
      variant: 'split',
      badge: '',
      title: 'פתרון מוביל לעסק שלך',
      subtitle: 'תיאור קצר ומשכנע של השירות או המוצר שלך.',
      cta_primary: 'קבל הצעת מחיר',
      cta_secondary: '',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800',
      bg_style: 'white',
    }
  },
  {
    id: 'hero_dark',
    category: 'hero',
    variant: 3,
    label: 'Hero כהה',
    thumbnail: '🦸',
    defaultData: {
      type: 'hero',
      variant: 'dark',
      badge: 'חדש',
      title: 'עוצמה. מהירות. דיוק.',
      subtitle: 'הפלטפורמה המתקדמת ביותר לניהול העסק שלך.',
      cta_primary: 'נסה חינם',
      cta_secondary: 'צפה בדמו',
      image: '',
      bg_style: 'dark',
    }
  },
  {
    id: 'hero_video',
    category: 'hero',
    variant: 4,
    label: 'Hero עם וידאו',
    thumbnail: '🎬',
    defaultData: {
      type: 'hero',
      variant: 'video',
      badge: '',
      title: 'ראה את הפתרון שלנו בפעולה',
      subtitle: 'הצג את המוצר שלך עם וידאו משכנע.',
      cta_primary: 'צפה בסרטון',
      cta_secondary: 'דבר איתנו',
      video_url: '',
      bg_style: 'dark',
    }
  },

  // ═══════════════════════════════════════════
  // ABOUT
  // ═══════════════════════════════════════════
  {
    id: 'about_simple',
    category: 'about',
    variant: 1,
    label: 'אודות פשוט',
    thumbnail: '👤',
    defaultData: {
      type: 'about',
      variant: 'simple',
      title: 'הסיפור שלנו',
      content: 'אנחנו עסק מוביל עם ניסיון של שנים רבות בתחום. המטרה שלנו היא לספק את הפתרון הטוב ביותר ללקוחותינו.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
      stats: [
        { value: '10+', label: 'שנות ניסיון' },
        { value: '500+', label: 'לקוחות מרוצים' },
        { value: '98%', label: 'שביעות רצון' },
      ]
    }
  },
  {
    id: 'about_team_focus',
    category: 'about',
    variant: 2,
    label: 'אודות עם ערכים',
    thumbnail: '💡',
    defaultData: {
      type: 'about',
      variant: 'values',
      title: 'למה אנחנו?',
      subtitle: 'הערכים שמנחים אותנו בכל מה שאנחנו עושים',
      values: [
        { icon: '🎯', title: 'מקצועיות', desc: 'אנחנו מחויבים לאיכות הגבוהה ביותר' },
        { icon: '🤝', title: 'אמינות', desc: 'אנחנו כאן בשבילך תמיד' },
        { icon: '💡', title: 'חדשנות', desc: 'תמיד מחפשים את הפתרון הטוב ביותר' },
      ]
    }
  },

  // ═══════════════════════════════════════════
  // FEATURES
  // ═══════════════════════════════════════════
  {
    id: 'features_grid',
    category: 'features',
    variant: 1,
    label: 'יתרונות גריד',
    thumbnail: '⚡',
    defaultData: {
      type: 'features',
      variant: 'grid',
      title: 'למה לבחור בנו?',
      subtitle: 'כל מה שצריך כדי להצליח',
      items: [
        { icon: '⚡', title: 'מהיר', desc: 'ביצועים מעולים בכל מצב' },
        { icon: '🔒', title: 'מאובטח', desc: 'אבטחה ברמה הגבוהה ביותר' },
        { icon: '🎯', title: 'מדויק', desc: 'תוצאות מדויקות בכל פעם' },
        { icon: '💰', title: 'משתלם', desc: 'מחיר הוגן עם ערך עצום' },
        { icon: '🤝', title: 'תמיכה', desc: 'צוות תמיכה זמין 24/7' },
        { icon: '🚀', title: 'מתקדם', desc: 'טכנולוגיה חדשנית ומתקדמת' },
      ]
    }
  },
  {
    id: 'features_alternating',
    category: 'features',
    variant: 2,
    label: 'יתרונות לסירוגין',
    thumbnail: '🔄',
    defaultData: {
      type: 'features',
      variant: 'alternating',
      title: 'הפתרון המלא לעסק שלך',
      items: [
        { title: 'ניהול קל ופשוט', desc: 'ממשק אינטואיטיבי שכל אחד יכול להשתמש בו ללא הכשרה מיוחדת.', image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600' },
        { title: 'תוצאות מוכחות', desc: 'לקוחותינו רואים שיפור ממוצע של 40% בתוצאות תוך 30 יום.', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600' },
        { title: 'תמיכה מלאה', desc: 'צוות מומחים זמין לעזור לך בכל שאלה ובכל שלב.', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600' },
      ]
    }
  },
  {
    id: 'features_list',
    category: 'features',
    variant: 3,
    label: 'יתרונות רשימה',
    thumbnail: '✅',
    defaultData: {
      type: 'features',
      variant: 'list',
      title: 'כל מה שכלול',
      items: [
        'גישה מלאה לכל הכלים',
        'עדכונים אוטומטיים ללא עלות',
        'גיבוי יומי של הנתונים',
        'דוחות מפורטים ואנליטיקה',
        'API מלא לאינטגרציות',
        'אחסון ללא הגבלה',
      ]
    }
  },

  // ═══════════════════════════════════════════
  // TESTIMONIALS
  // ═══════════════════════════════════════════
  {
    id: 'testimonials_cards',
    category: 'testimonials',
    variant: 1,
    label: 'ביקורות כרטיסים',
    thumbnail: '⭐',
    defaultData: {
      type: 'testimonials',
      variant: 'cards',
      title: 'מה אומרים עלינו',
      subtitle: 'לקוחות מרוצים מכל הארץ',
      items: [
        { name: 'ישראל ישראלי', role: 'מנכ"ל, חברת אלפא', content: 'שירות מעולה! הצוות מקצועי ומהיר. ממליץ בחום לכל מי שמחפש פתרון אמיתי.', stars: 5, avatar: '' },
        { name: 'שרה כהן', role: 'בעלת עסק', content: 'השתמשתי בהרבה פתרונות אבל זה ברמה אחרת לגמרי. פשוט וקל לשימוש.', stars: 5, avatar: '' },
        { name: 'דוד לוי', role: 'יזם', content: 'התוצאות דיברו בעד עצמן. כבר בחודש הראשון ראיתי שיפור משמעותי.', stars: 5, avatar: '' },
      ]
    }
  },
  {
    id: 'testimonials_single',
    category: 'testimonials',
    variant: 2,
    label: 'ביקורת גדולה',
    thumbnail: '💬',
    defaultData: {
      type: 'testimonials',
      variant: 'single',
      title: 'מה אומרים עלינו',
      content: 'זה הפתרון הטוב ביותר שמצאתי אחרי שנים של חיפוש. הצוות מקצועי, התוצאות מדהימות, וההשקעה החזירה את עצמה תוך שבועות ספורים.',
      name: 'ישראל ישראלי',
      role: 'מנכ"ל, חברת טופ',
      stars: 5,
    }
  },
  {
    id: 'testimonials_wall',
    category: 'testimonials',
    variant: 3,
    label: 'קיר ביקורות',
    thumbnail: '🧱',
    defaultData: {
      type: 'testimonials',
      variant: 'wall',
      title: 'אלפי לקוחות מרוצים',
      items: [
        { name: 'ישראל י.', content: 'מעולה! ממליץ בחום.', stars: 5 },
        { name: 'שרה כ.', content: 'שירות מדהים, מחיר הוגן.', stars: 5 },
        { name: 'דוד ל.', content: 'בדיוק מה שחיפשתי.', stars: 5 },
        { name: 'רחל מ.', content: 'הפתרון הכי טוב בשוק.', stars: 5 },
        { name: 'אבי ש.', content: 'תוצאות מהירות ומשמעותיות.', stars: 5 },
        { name: 'מיכל ר.', content: 'שינה לי את החיים!', stars: 5 },
      ]
    }
  },

  // ═══════════════════════════════════════════
  // CONTACT
  // ═══════════════════════════════════════════
  {
    id: 'contact_simple',
    category: 'contact',
    variant: 1,
    label: 'טופס פשוט',
    thumbnail: '📬',
    defaultData: {
      type: 'contact',
      variant: 'simple',
      title: 'צור קשר',
      subtitle: 'נשמח לשמוע ממך, נחזור אליך תוך 24 שעות',
      fields: ['name', 'phone', 'email', 'message'],
      cta: 'שלח הודעה',
      show_info: false,
    }
  },
  {
    id: 'contact_with_info',
    category: 'contact',
    variant: 2,
    label: 'טופס עם פרטי קשר',
    thumbnail: '📍',
    defaultData: {
      type: 'contact',
      variant: 'with_info',
      title: 'דברו איתנו',
      subtitle: 'צוות המומחים שלנו כאן לעזור לך',
      fields: ['name', 'phone', 'email', 'message'],
      cta: 'שלח',
      show_info: true,
      phone: '050-0000000',
      email: 'info@example.com',
      address: 'תל אביב, ישראל',
      hours: 'ראשון-חמישי 9:00-18:00',
    }
  },
  {
    id: 'contact_lead',
    category: 'contact',
    variant: 3,
    label: 'טופס לידים',
    thumbnail: '🎯',
    defaultData: {
      type: 'contact',
      variant: 'lead',
      title: 'קבל ייעוץ חינם',
      subtitle: 'השאר פרטים ונחזור אליך תוך שעה',
      fields: ['name', 'phone'],
      cta: 'אני רוצה ייעוץ חינם',
      show_info: false,
    }
  },

  // ═══════════════════════════════════════════
  // PRICING
  // ═══════════════════════════════════════════
  {
    id: 'pricing_cards',
    category: 'pricing',
    variant: 1,
    label: 'כרטיסי מחירים',
    thumbnail: '💰',
    defaultData: {
      type: 'pricing',
      variant: 'cards',
      title: 'מחירים שקופים',
      subtitle: 'בחר את התוכנית המתאימה לך',
      plans: [
        { name: 'בסיסי', price: '₪99', period: 'לחודש', features: ['5 משתמשים', '10GB אחסון', 'תמיכה בסיסית'], cta: 'התחל', highlighted: false },
        { name: 'מקצועי', price: '₪199', period: 'לחודש', features: ['25 משתמשים', '50GB אחסון', 'תמיכה מלאה', 'API גישה'], cta: 'התחל עכשיו', highlighted: true },
        { name: 'ארגוני', price: 'צור קשר', period: '', features: ['משתמשים ללא הגבלה', 'אחסון ללא הגבלה', 'תמיכה 24/7', 'SLA מותאם'], cta: 'דבר איתנו', highlighted: false },
      ]
    }
  },
  {
    id: 'pricing_simple',
    category: 'pricing',
    variant: 2,
    label: 'מחיר אחד',
    thumbnail: '🏷️',
    defaultData: {
      type: 'pricing',
      variant: 'simple',
      title: 'מחיר אחד פשוט',
      price: '₪199',
      period: 'לחודש',
      description: 'כל מה שצריך ללא הגבלות',
      features: ['תכונה 1', 'תכונה 2', 'תכונה 3', 'תכונה 4'],
      cta: 'התחל עכשיו',
    }
  },

  // ═══════════════════════════════════════════
  // GALLERY
  // ═══════════════════════════════════════════
  {
    id: 'gallery_grid',
    category: 'gallery',
    variant: 1,
    label: 'גלריה גריד',
    thumbnail: '🖼️',
    defaultData: {
      type: 'gallery',
      variant: 'grid',
      title: 'גלריה',
      images: [
        { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400', alt: 'תמונה 1' },
        { src: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=400', alt: 'תמונה 2' },
        { src: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400', alt: 'תמונה 3' },
        { src: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=400', alt: 'תמונה 4' },
        { src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400', alt: 'תמונה 5' },
        { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400', alt: 'תמונה 6' },
      ]
    }
  },
  {
    id: 'gallery_masonry',
    category: 'gallery',
    variant: 2,
    label: 'גלריה מסוניות',
    thumbnail: '🎨',
    defaultData: {
      type: 'gallery',
      variant: 'masonry',
      title: 'הפרויקטים שלנו',
      images: [
        { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400', alt: 'פרויקט 1' },
        { src: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=400', alt: 'פרויקט 2' },
        { src: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400', alt: 'פרויקט 3' },
        { src: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=400', alt: 'פרויקט 4' },
      ]
    }
  },

  // ═══════════════════════════════════════════
  // STATS
  // ═══════════════════════════════════════════
  {
    id: 'stats_row',
    category: 'stats',
    variant: 1,
    label: 'סטטיסטיקות שורה',
    thumbnail: '📊',
    defaultData: {
      type: 'stats',
      variant: 'row',
      title: '',
      bg: 'accent',
      items: [
        { value: '10,000+', label: 'לקוחות פעילים' },
        { value: '98%', label: 'שביעות רצון' },
        { value: '50M+', label: 'עסקאות מטופלות' },
        { value: '24/7', label: 'זמינות שירות' },
      ]
    }
  },
  {
    id: 'stats_cards',
    category: 'stats',
    variant: 2,
    label: 'סטטיסטיקות כרטיסים',
    thumbnail: '🃏',
    defaultData: {
      type: 'stats',
      variant: 'cards',
      title: 'המספרים מדברים בעד עצמם',
      items: [
        { value: '500+', label: 'לקוחות', icon: '👥' },
        { value: '99.9%', label: 'זמן פעילות', icon: '⚡' },
        { value: '4.9/5', label: 'דירוג', icon: '⭐' },
        { value: '10+', label: 'שנות ניסיון', icon: '🏆' },
      ]
    }
  },

  // ═══════════════════════════════════════════
  // TEAM
  // ═══════════════════════════════════════════
  {
    id: 'team_grid',
    category: 'team',
    variant: 1,
    label: 'צוות גריד',
    thumbnail: '👥',
    defaultData: {
      type: 'team',
      variant: 'grid',
      title: 'הצוות שלנו',
      subtitle: 'אנשי מקצוע מנוסים ומסורים',
      members: [
        { name: 'ישראל ישראלי', role: 'מייסד ומנכ"ל', image: '', bio: '' },
        { name: 'שרה כהן', role: 'מנהלת שיווק', image: '', bio: '' },
        { name: 'דוד לוי', role: 'מפתח ראשי', image: '', bio: '' },
      ]
    }
  },

  // ═══════════════════════════════════════════
  // FAQ
  // ═══════════════════════════════════════════
  {
    id: 'faq_accordion',
    category: 'faq',
    variant: 1,
    label: 'שאלות ותשובות',
    thumbnail: '❓',
    defaultData: {
      type: 'faq',
      variant: 'accordion',
      title: 'שאלות נפוצות',
      subtitle: 'כל מה שרצית לדעת',
      items: [
        { q: 'איך זה עובד?', a: 'תהליך פשוט בשלושה שלבים: נרשמים, מגדירים, ומתחילים להרוויח.' },
        { q: 'כמה זמן לוקח להתחיל?', a: 'תוך 10 דקות תהיה מוכן לחלוטין.' },
        { q: 'האם יש התחייבות?', a: 'אין התחייבות — ניתן לבטל בכל עת.' },
        { q: 'האם יש תמיכה בעברית?', a: 'כן! כל הצוות שלנו דובר עברית ומשרת לקוחות ישראלים.' },
      ]
    }
  },
  {
    id: 'faq_two_col',
    category: 'faq',
    variant: 2,
    label: 'שאלות שתי עמודות',
    thumbnail: '📋',
    defaultData: {
      type: 'faq',
      variant: 'two_col',
      title: 'יש לך שאלות?',
      items: [
        { q: 'שאלה 1?', a: 'תשובה מפורטת לשאלה הראשונה.' },
        { q: 'שאלה 2?', a: 'תשובה מפורטת לשאלה השנייה.' },
        { q: 'שאלה 3?', a: 'תשובה מפורטת לשאלה השלישית.' },
        { q: 'שאלה 4?', a: 'תשובה מפורטת לשאלה הרביעית.' },
      ]
    }
  },

  // ═══════════════════════════════════════════
  // CTA
  // ═══════════════════════════════════════════
  {
    id: 'cta_centered',
    category: 'cta',
    variant: 1,
    label: 'CTA ממורכז',
    thumbnail: '🎯',
    defaultData: {
      type: 'cta',
      variant: 'centered',
      title: 'מוכן להתחיל?',
      subtitle: 'הצטרף לאלפי עסקים שכבר משתמשים בפלטפורמה שלנו',
      cta_primary: 'התחל עכשיו בחינם',
      cta_secondary: 'דבר איתנו',
      bg: 'accent',
    }
  },
  {
    id: 'cta_banner',
    category: 'cta',
    variant: 2,
    label: 'CTA באנר',
    thumbnail: '📣',
    defaultData: {
      type: 'cta',
      variant: 'banner',
      title: 'הצעה מוגבלת בזמן — עד סוף החודש!',
      subtitle: '30% הנחה על כל התוכניות. אל תפספס.',
      cta_primary: 'לנצל את ההנחה',
      bg: 'dark',
    }
  },
  {
    id: 'cta_split',
    category: 'cta',
    variant: 3,
    label: 'CTA מפוצל',
    thumbnail: '🔀',
    defaultData: {
      type: 'cta',
      variant: 'split',
      title: 'יש לך שאלות? נדבר.',
      subtitle: 'צוות המומחים שלנו זמין לכל שאלה',
      cta_primary: 'קבע שיחה',
      cta_secondary: 'שלח מייל',
      phone: '050-0000000',
      bg: 'light',
    }
  },

  // ═══════════════════════════════════════════
  // LOGO BAR
  // ═══════════════════════════════════════════
  {
    id: 'logo_bar_simple',
    category: 'logo_bar',
    variant: 1,
    label: 'לוגואים פשוט',
    thumbnail: '🏆',
    defaultData: {
      type: 'logo_bar',
      variant: 'simple',
      title: 'סומכים עלינו',
      logos: [
        { name: 'חברה א', image: '' },
        { name: 'חברה ב', image: '' },
        { name: 'חברה ג', image: '' },
        { name: 'חברה ד', image: '' },
        { name: 'חברה ה', image: '' },
      ]
    }
  },

  // ═══════════════════════════════════════════
  // BLOG
  // ═══════════════════════════════════════════
  {
    id: 'blog_grid',
    category: 'blog',
    variant: 1,
    label: 'פוסטים גריד',
    thumbnail: '📝',
    defaultData: {
      type: 'blog',
      variant: 'grid',
      title: 'מהבלוג שלנו',
      subtitle: 'טיפים, עדכונים ותובנות',
      count: 3,
    }
  },
  {
    id: 'blog_featured',
    category: 'blog',
    variant: 2,
    label: 'פוסט מודגש',
    thumbnail: '📌',
    defaultData: {
      type: 'blog',
      variant: 'featured',
      title: 'מהבלוג',
      count: 4,
    }
  },

  // ═══════════════════════════════════════════
  // VIDEO
  // ═══════════════════════════════════════════
  {
    id: 'video_centered',
    category: 'video',
    variant: 1,
    label: 'וידאו ממורכז',
    thumbnail: '🎬',
    defaultData: {
      type: 'video',
      variant: 'centered',
      title: 'ראה איך זה עובד',
      subtitle: 'הסבר קצר של 2 דקות',
      video_url: '',
    }
  },

  // ═══════════════════════════════════════════
  // STEPS
  // ═══════════════════════════════════════════
  // ═══════════════════════════════════════════
  // FOOTER
  // ═══════════════════════════════════════════
  {
    id: 'footer_columns',
    category: 'footer',
    variant: 1,
    label: 'פוטר עמודות',
    thumbnail: '🔻',
    defaultData: {
      type: 'footer',
      variant: 'columns',
      brand: 'המותג שלך',
      description: 'תיאור קצר של החברה ומה שאנחנו מציעים ללקוחותינו.',
      email: 'info@example.com',
      phone: '050-0000000',
      columns: [
        { title: 'המוצר', links: [{ label: 'תכונות', href: '#' }, { label: 'מחירים', href: '#' }, { label: 'בלוג', href: '#' }] },
        { title: 'חברה', links: [{ label: 'אודות', href: '#' }, { label: 'צוות', href: '#' }, { label: 'קריירה', href: '#' }] },
        { title: 'תמיכה', links: [{ label: 'צור קשר', href: '#' }, { label: 'מדריכים', href: '#' }, { label: 'שאלות נפוצות', href: '#' }] },
      ],
    }
  },
  {
    id: 'footer_dark',
    category: 'footer',
    variant: 2,
    label: 'פוטר כהה',
    thumbnail: '🌑',
    defaultData: {
      type: 'footer',
      variant: 'dark',
      brand: 'המותג שלך',
      description: 'תיאור קצר של החברה ומה שאנחנו מציעים ללקוחותינו.',
      email: 'info@example.com',
      phone: '050-0000000',
      columns: [
        { title: 'מוצר', links: [{ label: 'תכונות', href: '#' }, { label: 'מחירים', href: '#' }] },
        { title: 'חברה', links: [{ label: 'אודות', href: '#' }, { label: 'צוות', href: '#' }] },
        { title: 'משפטי', links: [{ label: 'פרטיות', href: '#' }, { label: 'תנאי שימוש', href: '#' }] },
      ],
    }
  },
  {
    id: 'footer_minimal',
    category: 'footer',
    variant: 3,
    label: 'פוטר מינימלי',
    thumbnail: '➖',
    defaultData: {
      type: 'footer',
      variant: 'minimal',
      brand: 'המותג שלך',
      links: [
        { label: 'ראשי', href: '#' },
        { label: 'אודות', href: '#' },
        { label: 'צור קשר', href: '#' },
        { label: 'מדיניות פרטיות', href: '#' },
      ],
    }
  },

  {
    id: 'steps_numbered',
    category: 'steps',
    variant: 1,
    label: 'שלבים ממוספרים',
    thumbnail: '📋',
    defaultData: {
      type: 'steps',
      variant: 'numbered',
      title: 'איך זה עובד?',
      subtitle: 'שלושה שלבים פשוטים להצלחה',
      items: [
        { number: '01', title: 'נרשמים', desc: 'הרשמה מהירה ופשוטה תוך דקות' },
        { number: '02', title: 'מגדירים', desc: 'מגדירים את המערכת לפי הצרכים שלך' },
        { number: '03', title: 'מצליחים', desc: 'רואים תוצאות מיידיות ומשמעותיות' },
      ]
    }
  },
  // ═══════════════════════════════════════════
  // ECOMMERCE
  // ═══════════════════════════════════════════
  {
    id: 'ecommerce_grid',
    category: 'ecommerce',
    variant: 1,
    label: 'חנות מוצרים',
    thumbnail: '🛍️',
    defaultData: {
      type: 'ecommerce',
      variant: 'grid',
      title: 'החנות שלנו',
      subtitle: 'מוצרים איכותיים במחירים הוגנים',
      currency: '₪',
      coupon_code: '',
      coupon_discount: 10,
      products: [
        { name: 'מוצר לדוגמה 1', desc: 'תיאור קצר של המוצר', price: '99', original_price: '149', image: '', badge: 'מבצע', category: 'כללי', stock: '', id: 'p1' },
        { name: 'מוצר לדוגמה 2', desc: 'תיאור קצר של המוצר', price: '149', original_price: '', image: '', badge: '', category: 'כללי', stock: '', id: 'p2' },
        { name: 'מוצר לדוגמה 3', desc: 'תיאור קצר של המוצר', price: '199', original_price: '', image: '', badge: 'חדש', category: 'כללי', stock: '', id: 'p3' },
      ]
    }
  },
];

export function getTemplatesByCategory(categoryId) {
  return BLOCK_TEMPLATES.filter(t => t.category === categoryId);
}

export function getTemplateById(id) {
  return BLOCK_TEMPLATES.find(t => t.id === id);
}
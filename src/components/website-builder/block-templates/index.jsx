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
  {
    id: 'navbar_glass',
    category: 'navbar',
    variant: 4,
    label: 'תפריט זכוכית',
    thumbnail: '🪟',
    defaultData: {
      type: 'navbar',
      variant: 'glass',
      brand: 'המותג שלך',
      logo: '',
      links: [
        { label: 'ראשי', href: '#' },
        { label: 'תכונות', href: '#' },
        { label: 'מחירים', href: '#' },
        { label: 'בלוג', href: '#' },
      ],
      cta: 'התחל חינם',
    }
  },
  {
    id: 'navbar_pill',
    category: 'navbar',
    variant: 5,
    label: 'תפריט גלולה',
    thumbnail: '💊',
    defaultData: {
      type: 'navbar',
      variant: 'pill',
      brand: 'המותג שלך',
      logo: '',
      links: [
        { label: 'ראשי', href: '#' },
        { label: 'אודות', href: '#' },
        { label: 'שירותים', href: '#' },
        { label: 'צור קשר', href: '#' },
      ],
      cta: 'התחל',
    }
  },
  {
    id: 'navbar_centered',
    category: 'navbar',
    variant: 6,
    label: 'תפריט ממורכז',
    thumbnail: '🎯',
    defaultData: {
      type: 'navbar',
      variant: 'centered',
      brand: 'המותג שלך',
      logo: '',
      links: [
        { label: 'ראשי', href: '#' },
        { label: 'אודות', href: '#' },
        { label: 'שירותים', href: '#' },
        { label: 'צור קשר', href: '#' },
      ],
      cta: 'דבר איתנו',
    }
  },
  {
    id: 'navbar_minimal',
    category: 'navbar',
    variant: 7,
    label: 'תפריט מינימלי',
    thumbnail: '✨',
    defaultData: {
      type: 'navbar',
      variant: 'minimal',
      brand: 'המותג שלך',
      logo: '',
      links: [
        { label: 'עבודות', href: '#' },
        { label: 'אודות', href: '#' },
        { label: 'יומן', href: '#' },
        { label: 'קשר', href: '#' },
      ],
      cta: '',
    }
  },
  {
    id: 'navbar_gradient',
    category: 'navbar',
    variant: 8,
    label: 'תפריט גרדיאנט',
    thumbnail: '🌈',
    defaultData: {
      type: 'navbar',
      variant: 'gradient',
      brand: 'המותג שלך',
      logo: '',
      links: [
        { label: 'ראשי', href: '#' },
        { label: 'מוצרים', href: '#' },
        { label: 'מחירים', href: '#' },
        { label: 'בלוג', href: '#' },
      ],
      cta: 'הצטרף',
    }
  },
  {
    id: 'navbar_split',
    category: 'navbar',
    variant: 9,
    label: 'תפריט מפוצל',
    thumbnail: '⚖️',
    defaultData: {
      type: 'navbar',
      variant: 'split',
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
    id: 'navbar_premium',
    category: 'navbar',
    variant: 10,
    label: 'תפריט פרימיום',
    thumbnail: '👑',
    defaultData: {
      type: 'navbar',
      variant: 'premium',
      brand: 'המותג שלך',
      logo: '',
      links: [
        { label: 'ראשי', href: '#' },
        { label: 'אודות', href: '#' },
        { label: 'שירותים', href: '#' },
        { label: 'בלוג', href: '#' },
      ],
      cta: 'גש למערכת',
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
  {
    id: 'hero_glass',
    category: 'hero',
    variant: 5,
    label: 'Hero זכוכית',
    thumbnail: '🪟',
    defaultData: {
      type: 'hero',
      variant: 'glass',
      badge: 'חדש 2026',
      title: 'הדור הבא של פתרונות עסקיים',
      subtitle: 'טכנולוגיה מתקדמת עם עיצוב זכוכית מודרני שמרגיש קל ומקצועי.',
      cta_primary: 'התחל עכשיו',
      cta_secondary: 'צפה בדמו',
      bg_style: 'glass',
    }
  },
  {
    id: 'hero_gradient_mesh',
    category: 'hero',
    variant: 6,
    label: 'Hero גרדיאנט',
    thumbnail: '🎨',
    defaultData: {
      type: 'hero',
      variant: 'gradient_mesh',
      badge: '⚡ הצעה מוגבלת',
      title: 'בנה. שגר. הצלח.',
      subtitle: 'הפלטפורמה שמשנה את הדרך בה עסקים גדלים בעולם הדיגיטלי.',
      cta_primary: 'התחל בחינם',
      cta_secondary: 'למד עוד',
      bg_style: 'gradient',
    }
  },
  {
    id: 'hero_minimal',
    category: 'hero',
    variant: 7,
    label: 'Hero מינימלי',
    thumbnail: '✨',
    defaultData: {
      type: 'hero',
      variant: 'minimal',
      badge: '',
      title: 'פשוט. אלגנטי. עוצמתי.',
      subtitle: 'פחות זה יותר. תיאור קצר וברור של מה שאתה מציע.',
      cta_primary: 'התחל',
      cta_secondary: '',
      bg_style: 'white',
    }
  },
  {
    id: 'hero_image_overlay',
    category: 'hero',
    variant: 8,
    label: 'Hero עם רקע',
    thumbnail: '🖼️',
    defaultData: {
      type: 'hero',
      variant: 'image_overlay',
      badge: '',
      title: 'חוויה ויזואלית מרהיבה',
      subtitle: 'תמונת רקע מלאה עם אפקט כהה וטקסט שבולט.',
      cta_primary: 'גלה עכשיו',
      cta_secondary: 'צור קשר',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600',
      bg_style: 'image',
    }
  },
  {
    id: 'hero_split_dark',
    category: 'hero',
    variant: 9,
    label: 'Hero מפוצל כהה',
    thumbnail: '🌓',
    defaultData: {
      type: 'hero',
      variant: 'split_dark',
      badge: 'חדש',
      title: 'עוצמה בכל פיקסל',
      subtitle: 'עיצוב כהה אלגנטי עם דגש על תוכן ותמונה. מושלם למותגים פרימיום.',
      cta_primary: 'התחל עכשיו',
      cta_secondary: 'דבר איתנו',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800',
      bg_style: 'dark',
    }
  },
  {
    id: 'hero_animated',
    category: 'hero',
    variant: 10,
    label: 'Hero אנימציה',
    thumbnail: '🌟',
    defaultData: {
      type: 'hero',
      variant: 'animated',
      badge: '🚀 משוחרר',
      title: 'בנה את העתיד עוד היום',
      subtitle: 'אורבים זוהרים, אנימציות חלקות, וחוויית משתמש שמרשימה מהשנייה הראשונה.',
      cta_primary: 'התחל את המסע',
      cta_secondary: 'צפה בסרטון',
      bg_style: 'animated',
    }
  },
  {
    id: 'hero_luxe',
    category: 'hero',
    variant: 11,
    label: 'Hero Luxe (בלוב + כרטיסיות)',
    thumbnail: '💗',
    defaultData: {
      type: 'hero',
      variant: 'luxe',
      badge: 'Hi, there!',
      title: 'LUXE כאן בשבילך',
      subtitle: 'אני כאן ומוכן לעזור לך ליצור מוצרים דיגיטליים יצירתיים',
      cta_primary: "Let's Discuss",
      cta_secondary: '',
      image: '',
      stat1_value: '2K+', stat1_label: 'Projects',
      stat2_value: '4.8', stat2_label: 'Satisfaction',
      stat3_value: 'Product Designer', stat3_label: '5 Years',
    }
  },
  {
    id: 'hero_breeze',
    category: 'hero',
    variant: 12,
    label: 'Hero Breeze (הילה עגולה)',
    thumbnail: '🌸',
    defaultData: {
      type: 'hero',
      variant: 'breeze',
      badge: 'Trendy Collections',
      title: "Lets Create your Style",
      subtitle: 'מציאת הסגנון המושלם שמתאים בדיוק לך, עם תוצאות מקצועיות וטרנדיות.',
      cta_primary: 'Shop Now',
      cta_secondary: '25% OFF',
      image: '',
    }
  },
  {
    id: 'hero_loqo',
    category: 'hero',
    variant: 13,
    label: 'Hero Loqo (חלל זוהר)',
    thumbnail: '🔮',
    defaultData: {
      type: 'hero',
      variant: 'loqo',
      badge: '',
      title: 'AI-powered DESIGN strategist',
      subtitle: 'שותף ה-AI שלך שיעזור לך לחלום, ליצור ולסיעור מוחות עיצובי.',
      cta_primary: 'Get Started for FREE!',
      cta_secondary: 'Learn More',
      image: '',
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
  {
    id: 'about_vision_mission',
    category: 'about',
    variant: 3,
    label: 'חזון ושליחות',
    thumbnail: '🎯',
    defaultData: {
      type: 'about',
      variant: 'vision_mission',
      title: 'מי אנחנו',
      vision_title: 'החזון שלנו',
      vision_text: 'להיות החברה המובילה בתחום ולשנות את חייהם של אלפי לקוחות. אנחנו רואים עתיד שבו כל אחד יוכל להגיע למיטב הפוטנציאל שלו.',
      vision_image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800',
      mission_title: 'השליחות שלנו',
      mission_text: 'לספק את הפתרונות הטובים ביותר, החדשניים ביותר והמותאמים ביותר לצרכי הלקוח. אנחנו מאמינים בעבודה קשה, יושר וחדשנות.',
      mission_image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
    }
  },
  {
    id: 'about_timeline',
    category: 'about',
    variant: 4,
    label: 'ציר זמן',
    thumbnail: '📅',
    defaultData: {
      type: 'about',
      variant: 'timeline',
      title: 'הסיפור שלנו',
      subtitle: 'אבני דרך לאורך השנים',
      milestones: [
        { year: '2018', title: 'הקמת החברה', desc: 'התחלנו עם חזון לשנות את התעשייה' },
        { year: '2020', title: 'לקוח ה-100', desc: 'הגענו לאבן דרך משמעותית עם מאות לקוחות מרוצים' },
        { year: '2022', title: 'הרחבה לחו"ל', desc: 'הרחבנו את הפעילות לשווקים בינלאומיים' },
        { year: '2024', title: 'פריצת דרך', desc: 'השקת המוצר החדשני שלנו שמשנה את כללי המשחק' },
      ]
    }
  },
  {
    id: 'about_stats_focus',
    category: 'about',
    variant: 5,
    label: 'אודות עם דגש מספרים',
    thumbnail: '📊',
    defaultData: {
      type: 'about',
      variant: 'stats_focus',
      title: 'המספרים שמספרים את הסיפור',
      subtitle: 'שנים של עבודה קשה והצלחות',
      content: 'אנחנו מאמינים שהמספרים מדברים בעד עצמם. הנה מה שהשגנו עד היום בזכות הלקוחות הנפלאים שלנו והעבודה הקשה של הצוות.',
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800',
      stats: [
        { value: '500+', label: 'לקוחות' },
        { value: '15K', label: 'פרויקטים' },
        { value: '98%', label: 'שביעות רצון' },
        { value: '24/7', label: 'תמיכה' },
      ]
    }
  },
  {
    id: 'about_quote_card',
    category: 'about',
    variant: 6,
    label: 'אודות עם ציטוט מנכ"ל',
    thumbnail: '💬',
    defaultData: {
      type: 'about',
      variant: 'quote_card',
      title: 'מילה ממייסד החברה',
      quote: 'הקמנו את החברה מתוך אמונה אמיתית שאפשר לעשות את זה אחרת — באיכות גבוהה יותר, בשירות אישי יותר, ובמחיר הוגן יותר. וזה בדיוק מה שאנחנו עושים כל יום.',
      author: 'ישראל ישראלי',
      role: 'מייסד ומנכ"ל',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
      bg_image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200',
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
  {
    id: 'features_glass',
    category: 'features',
    variant: 4,
    label: 'יתרונות זכוכית',
    thumbnail: '🪟',
    defaultData: {
      type: 'features',
      variant: 'glass',
      title: 'יתרונות שאי אפשר להתעלם מהם',
      subtitle: 'כל מה שצריך כדי להוביל בתחום שלך',
      items: [
        { icon: '⚡', title: 'מהירות בלתי מתפשרת', desc: 'ביצועים מעולים שמרגישים מיד' },
        { icon: '🔐', title: 'אבטחה ברמה גבוהה', desc: 'הצפנה מלאה והגנה מתקדמת' },
        { icon: '🎯', title: 'דיוק מקסימלי', desc: 'תוצאות מדויקות בכל פעם' },
        { icon: '🤖', title: 'אוטומציה חכמה', desc: 'AI שעובד בשבילך ברקע' },
        { icon: '📊', title: 'ניתוחים מתקדמים', desc: 'תובנות עסקיות בזמן אמת' },
        { icon: '🚀', title: 'סקלביליות מלאה', desc: 'גדל איתך ללא הגבלה' },
      ]
    }
  },
  {
    id: 'features_bento',
    category: 'features',
    variant: 5,
    label: 'יתרונות בנטו',
    thumbnail: '🍱',
    defaultData: {
      type: 'features',
      variant: 'bento',
      title: 'הכל במקום אחד',
      subtitle: 'פתרון מלא לעסק שלך',
      items: [
        { icon: '⚡', title: 'מהירות', desc: 'ביצועים מעולים בכל מצב', size: 'large' },
        { icon: '🔒', title: 'אבטחה', desc: 'הגנה ברמה גבוהה' },
        { icon: '🎨', title: 'עיצוב', desc: 'ממשק יפה ונוח' },
        { icon: '📊', title: 'אנליטיקה', desc: 'תובנות מעמיקות', size: 'large' },
        { icon: '🤝', title: 'תמיכה', desc: '24/7' },
      ]
    }
  },
  {
    id: 'features_icons_dark',
    category: 'features',
    variant: 6,
    label: 'יתרונות כהים',
    thumbnail: '🌑',
    defaultData: {
      type: 'features',
      variant: 'icons_dark',
      title: 'תכונות מנצחות',
      subtitle: 'כל מה שצריך, בעיצוב כהה ואלגנטי',
      items: [
        { icon: '⚡', title: 'מהיר במיוחד', desc: 'ביצועים שלא ראית כמותם' },
        { icon: '🔐', title: 'מאובטח לחלוטין', desc: 'הצפנה מלאה מקצה לקצה' },
        { icon: '🎯', title: 'מדויק לפיקסל', desc: 'תוצאות שאפשר לסמוך עליהן' },
        { icon: '💎', title: 'איכות פרימיום', desc: 'חוויה ברמה הגבוהה ביותר' },
      ]
    }
  },
  {
    id: 'features_numbered',
    category: 'features',
    variant: 7,
    label: 'יתרונות ממוספרים',
    thumbnail: '🔢',
    defaultData: {
      type: 'features',
      variant: 'numbered',
      title: 'למה אנחנו השונים',
      subtitle: 'הסיבות שלקוחות בוחרים בנו',
      items: [
        { title: 'איכות ללא פשרות', desc: 'אנחנו לא מתפשרים על איכות בשום שלב, בכל פרט קטן' },
        { title: 'מענה אישי ומקצועי', desc: 'כל לקוח מקבל יחס אישי ומקצועי לכל אורך הדרך' },
        { title: 'חדשנות מתמדת', desc: 'אנחנו תמיד צעד אחד קדימה עם הטכנולוגיות החדשות' },
        { title: 'תוצאות מוכחות', desc: 'מאות לקוחות מרוצים שמעידים על האיכות שלנו' },
      ]
    }
  },
  {
    id: 'features_centered_grid',
    category: 'features',
    variant: 8,
    label: 'יתרונות ממורכזים',
    thumbnail: '⊕',
    defaultData: {
      type: 'features',
      variant: 'centered_grid',
      title: 'תכונות שעושות הבדל',
      subtitle: 'כל מה שצריך כדי להצליח',
      items: [
        { icon: '⚡', title: 'מהירות', desc: 'ביצועים מהירים' },
        { icon: '🎯', title: 'דיוק', desc: 'תוצאות מדויקות' },
        { icon: '🔒', title: 'אבטחה', desc: 'הגנה מקסימלית' },
        { icon: '💡', title: 'חדשנות', desc: 'טכנולוגיה חדשה' },
        { icon: '🚀', title: 'מהירות', desc: 'תוצאות מיידיות' },
        { icon: '⭐', title: 'איכות', desc: 'ברמה גבוהה' },
      ]
    }
  },
  {
    id: 'features_cards_glow',
    category: 'features',
    variant: 9,
    label: 'יתרונות זוהרים',
    thumbnail: '✨',
    defaultData: {
      type: 'features',
      variant: 'cards_glow',
      title: 'תכונות שמאירות',
      subtitle: 'הפתרון הזוהר ביותר בשוק',
      items: [
        { icon: '⚡', title: 'מהירות אור', desc: 'תגובה מיידית בכל פעולה' },
        { icon: '🔮', title: 'AI חכם', desc: 'בינה מלאכותית שעוזרת לך' },
        { icon: '🌟', title: 'חוויה זוהרת', desc: 'עיצוב מרשים שלא תשכח' },
      ]
    }
  },
  {
    id: 'features_split_image',
    category: 'features',
    variant: 10,
    label: 'יתרונות עם תמונה',
    thumbnail: '🖼️',
    defaultData: {
      type: 'features',
      variant: 'split_image',
      title: 'יתרונות שמדברים בעד עצמם',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800',
      items: [
        { icon: '✓', title: 'קל לשימוש', desc: 'ממשק אינטואיטיבי' },
        { icon: '✓', title: 'מהיר', desc: 'ביצועים מעולים' },
        { icon: '✓', title: 'בטוח', desc: 'הגנה מלאה' },
        { icon: '✓', title: 'גמיש', desc: 'מתאים לכל עסק' },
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
  {
    id: 'testimonials_glass',
    category: 'testimonials',
    variant: 4,
    label: 'ביקורות זכוכית',
    thumbnail: '🪟',
    defaultData: {
      type: 'testimonials',
      variant: 'glass',
      title: 'מה אומרים עלינו',
      subtitle: 'לקוחות מרוצים מכל העולם',
      items: [
        { name: 'ישראל ישראלי', role: 'מנכ"ל, חברת טכנולוגיה', content: 'הפלטפורמה הזו שינתה את הדרך שבה אנחנו עובדים. תוצאות מדהימות בזמן קצר.', stars: 5, avatar: '' },
        { name: 'שרה כהן', role: 'בעלת עסק', content: 'שירות יוצא דופן וצוות מקצועי. ממליצה בחום על כל מי שמחפש פתרון איכותי.', stars: 5, avatar: '' },
        { name: 'דוד לוי', role: 'יזם', content: 'ההשקעה החזירה את עצמה תוך חודש. הצוות תמיד זמין ומקצועי.', stars: 5, avatar: '' },
      ]
    }
  },
  {
    id: 'testimonials_carousel',
    category: 'testimonials',
    variant: 5,
    label: 'קרוסלה',
    thumbnail: '🎠',
    defaultData: {
      type: 'testimonials',
      variant: 'carousel',
      title: 'מה הלקוחות שלנו אומרים',
      items: [
        { name: 'ישראל ישראלי', role: 'מנכ"ל', content: 'שירות מקצועי ברמה הגבוהה ביותר. הצוות תמיד שם בשבילך.', stars: 5, avatar: '' },
        { name: 'שרה כהן', role: 'בעלת עסק', content: 'התוצאות מדברות בעד עצמן. השינוי בעסק שלי היה דרמטי.', stars: 5, avatar: '' },
        { name: 'דוד לוי', role: 'יזם', content: 'ההמלצה החמה שלי לכל מי שרציני לגבי הצמיחה של העסק שלו.', stars: 5, avatar: '' },
        { name: 'רחל מאיר', role: 'מנהלת שיווק', content: 'הפלטפורמה הכי טובה שעבדתי איתה. פשוט מעולה.', stars: 5, avatar: '' },
      ]
    }
  },
  {
    id: 'testimonials_minimal',
    category: 'testimonials',
    variant: 6,
    label: 'ביקורות מינימליות',
    thumbnail: '✨',
    defaultData: {
      type: 'testimonials',
      variant: 'minimal',
      title: 'הקול שמדבר',
      items: [
        { name: 'ישראל ישראלי', role: 'מנכ"ל', content: '"הפלטפורמה הטובה ביותר שעבדתי איתה."' },
        { name: 'שרה כהן', role: 'יזמית', content: '"שירות יוצא דופן ותוצאות מרשימות."' },
        { name: 'דוד לוי', role: 'מומחה תוכן', content: '"שינה את הדרך שבה אני עובד."' },
      ]
    }
  },
  {
    id: 'testimonials_video',
    category: 'testimonials',
    variant: 7,
    label: 'ביקורות עם תמונות',
    thumbnail: '📸',
    defaultData: {
      type: 'testimonials',
      variant: 'video',
      title: 'סיפורי הצלחה',
      subtitle: 'הסיפורים האמיתיים של הלקוחות שלנו',
      items: [
        { name: 'ישראל ישראלי', role: 'מנכ"ל TechCo', content: 'הפלטפורמה עזרה לנו לצמוח ב-300% תוך חצי שנה. הצוות תמיד שם בשבילנו.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200', image: 'https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=600', stars: 5 },
        { name: 'שרה כהן', role: 'מייסדת Studio Co', content: 'תוצאות מדהימות. הלקוחות שלנו פשוט מתלהבים מהשירות החדש שאנחנו מציעים.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600', stars: 5 },
      ]
    }
  },
  {
    id: 'testimonials_stats',
    category: 'testimonials',
    variant: 8,
    label: 'ביקורות עם נתונים',
    thumbnail: '📊',
    defaultData: {
      type: 'testimonials',
      variant: 'stats',
      title: 'הצלחה במספרים וביקורות',
      stats: [
        { value: '4.9/5', label: 'דירוג ממוצע' },
        { value: '10K+', label: 'לקוחות מרוצים' },
        { value: '98%', label: 'שביעות רצון' },
      ],
      items: [
        { name: 'ישראל ישראלי', role: 'מנכ"ל', content: 'שירות מעולה!', stars: 5 },
        { name: 'שרה כהן', role: 'יזמית', content: 'תוצאות מדהימות.', stars: 5 },
      ]
    }
  },
  {
    id: 'testimonials_quotes',
    category: 'testimonials',
    variant: 9,
    label: 'ציטוטים מעוצבים',
    thumbnail: '💬',
    defaultData: {
      type: 'testimonials',
      variant: 'quotes',
      title: 'ציטוטים מהלקוחות',
      items: [
        { name: 'ישראל ישראלי', role: 'מנכ"ל', content: 'הצוות הזה הוא פשוט יוצא מן הכלל. ההשקעה החזירה את עצמה תוך זמן קצר.', stars: 5 },
        { name: 'שרה כהן', role: 'יזמית', content: 'שירות מקצועי, מחיר הוגן, ותוצאות מרשימות. בדיוק מה שחיפשתי.', stars: 5 },
        { name: 'דוד לוי', role: 'בעל עסק', content: 'הפלטפורמה הטובה ביותר ששימשה אותי. ממליץ בחום לכל מי שרציני.', stars: 5 },
      ]
    }
  },
  {
    id: 'testimonials_dark_grid',
    category: 'testimonials',
    variant: 10,
    label: 'ביקורות כהות',
    thumbnail: '🌑',
    defaultData: {
      type: 'testimonials',
      variant: 'dark_grid',
      title: 'הקול שמשנה',
      subtitle: 'מאות לקוחות מרוצים מספרים',
      items: [
        { name: 'ישראל י.', role: 'מנכ"ל', content: 'מעולה! המוצר עוזר לנו כל יום בעבודה.', stars: 5 },
        { name: 'שרה כ.', role: 'יזמית', content: 'תוצאות מצוינות. ממליצה בחום!', stars: 5 },
        { name: 'דוד ל.', role: 'מנהל', content: 'הפתרון הטוב ביותר שמצאתי.', stars: 5 },
        { name: 'רחל מ.', role: 'יועצת', content: 'שירות מקצועי וצוות מדהים.', stars: 5 },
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
  {
    id: 'contact_glass',
    category: 'contact',
    variant: 4,
    label: 'טופס זכוכית',
    thumbnail: '🪟',
    defaultData: {
      type: 'contact',
      variant: 'glass',
      title: 'דברו איתנו',
      subtitle: 'נחזור אליך תוך 24 שעות',
      fields: ['name', 'phone', 'email', 'message'],
      cta: 'שלח הודעה',
    }
  },
  {
    id: 'contact_split_image',
    category: 'contact',
    variant: 5,
    label: 'טופס עם תמונה',
    thumbnail: '🖼️',
    defaultData: {
      type: 'contact',
      variant: 'split_image',
      title: 'נשמח לשמוע ממך',
      subtitle: 'השאר פרטים ונחזור אליך בהקדם',
      fields: ['name', 'phone', 'email', 'message'],
      cta: 'שלח',
      image: 'https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=800',
    }
  },
  {
    id: 'contact_minimal',
    category: 'contact',
    variant: 6,
    label: 'טופס מינימלי',
    thumbnail: '✨',
    defaultData: {
      type: 'contact',
      variant: 'minimal',
      title: 'בואו נדבר',
      subtitle: '',
      fields: ['name', 'email', 'message'],
      cta: 'שלח',
    }
  },
  {
    id: 'contact_card_floating',
    category: 'contact',
    variant: 7,
    label: 'טופס צף',
    thumbnail: '🎈',
    defaultData: {
      type: 'contact',
      variant: 'card_floating',
      title: 'מוכנים להתחיל?',
      subtitle: 'מלא את הטופס ונצור איתך קשר',
      fields: ['name', 'phone', 'email'],
      cta: 'התחל עכשיו',
    }
  },
  {
    id: 'contact_dark_premium',
    category: 'contact',
    variant: 8,
    label: 'טופס פרימיום',
    thumbnail: '👑',
    defaultData: {
      type: 'contact',
      variant: 'dark_premium',
      title: 'הגיע הזמן לדבר',
      subtitle: 'צור קשר ונחזור אליך בהקדם האפשרי',
      fields: ['name', 'phone', 'email', 'message'],
      cta: 'שלח הודעה',
      phone: '050-0000000',
      email: 'info@example.com',
    }
  },
  {
    id: 'contact_multi_step',
    category: 'contact',
    variant: 9,
    label: 'טופס מודרני',
    thumbnail: '📋',
    defaultData: {
      type: 'contact',
      variant: 'modern',
      title: 'בואו ננצור קשר',
      subtitle: 'מלאו את הטופס ונחזור אליכם',
      fields: ['name', 'phone', 'email', 'message'],
      cta: 'שלח',
      phone: '050-0000000',
      email: 'info@example.com',
      address: 'תל אביב, ישראל',
    }
  },
  {
    id: 'contact_centered_box',
    category: 'contact',
    variant: 10,
    label: 'טופס תיבה ממורכזת',
    thumbnail: '📨',
    defaultData: {
      type: 'contact',
      variant: 'centered_box',
      title: 'מעוניינים לקבל פרטים?',
      subtitle: 'מלא את הטופס וקבל מענה אישי תוך זמן קצר',
      fields: ['name', 'phone', 'email'],
      cta: 'אני רוצה לקבל פרטים',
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
  {
    id: 'pricing_glass',
    category: 'pricing',
    variant: 3,
    label: 'מחירים זכוכית',
    thumbnail: '🪟',
    defaultData: {
      type: 'pricing',
      variant: 'glass',
      title: 'תכניות מותאמות לכולם',
      subtitle: 'בחר את התכנית שמתאימה לך',
      plans: [
        { name: 'התחלה', price: '₪99', period: 'לחודש', features: ['5 משתמשים', '10GB אחסון', 'תמיכה בסיסית'], cta: 'התחל', highlighted: false },
        { name: 'מקצועי', price: '₪199', period: 'לחודש', features: ['25 משתמשים', '50GB אחסון', 'תמיכה מלאה', 'API מלא'], cta: 'התחל עכשיו', highlighted: true },
        { name: 'ארגוני', price: 'התאמה', period: '', features: ['ללא הגבלה', 'ללא הגבלה', 'תמיכה 24/7', 'SLA'], cta: 'דבר איתנו', highlighted: false },
      ]
    }
  },
  {
    id: 'pricing_toggle',
    category: 'pricing',
    variant: 4,
    label: 'מחירים עם בורר',
    thumbnail: '🎚️',
    defaultData: {
      type: 'pricing',
      variant: 'toggle',
      title: 'מחירים שקופים',
      subtitle: 'בחר חיוב חודשי או שנתי וחסוך',
      plans: [
        { name: 'בסיסי', price_monthly: '₪99', price_yearly: '₪990', period_monthly: 'לחודש', period_yearly: 'לשנה', features: ['5 משתמשים', '10GB', 'תמיכה'], cta: 'התחל', highlighted: false },
        { name: 'פרו', price_monthly: '₪199', price_yearly: '₪1990', period_monthly: 'לחודש', period_yearly: 'לשנה', features: ['25 משתמשים', '50GB', 'תמיכה מלאה', 'API'], cta: 'התחל', highlighted: true },
        { name: 'ארגוני', price_monthly: '₪499', price_yearly: '₪4990', period_monthly: 'לחודש', period_yearly: 'לשנה', features: ['ללא הגבלה', 'ללא הגבלה', '24/7'], cta: 'דבר איתנו', highlighted: false },
      ]
    }
  },
  {
    id: 'pricing_compare',
    category: 'pricing',
    variant: 5,
    label: 'טבלת השוואה',
    thumbnail: '⚖️',
    defaultData: {
      type: 'pricing',
      variant: 'compare',
      title: 'השווה תכניות',
      subtitle: 'מצא את התכנית המתאימה לך',
      plans: [
        { name: 'בסיסי', price: '₪99', period: 'לחודש', cta: 'בחר', highlighted: false },
        { name: 'פרו', price: '₪199', period: 'לחודש', cta: 'בחר', highlighted: true },
        { name: 'ארגוני', price: 'התאמה', period: '', cta: 'דבר איתנו', highlighted: false },
      ],
      compare_features: [
        { name: 'משתמשים', values: ['5', '25', 'ללא הגבלה'] },
        { name: 'אחסון', values: ['10GB', '50GB', 'ללא הגבלה'] },
        { name: 'תמיכה', values: ['בסיסית', 'מלאה', '24/7'] },
        { name: 'API מלא', values: ['❌', '✓', '✓'] },
        { name: 'SLA', values: ['❌', '❌', '✓'] },
      ]
    }
  },
  {
    id: 'pricing_dark_premium',
    category: 'pricing',
    variant: 6,
    label: 'מחירים פרימיום',
    thumbnail: '👑',
    defaultData: {
      type: 'pricing',
      variant: 'dark_premium',
      title: 'תכניות פרימיום',
      subtitle: 'איכות ללא פשרות',
      plans: [
        { name: 'בסיסי', price: '₪99', period: 'לחודש', features: ['5 משתמשים', '10GB אחסון', 'תמיכה'], cta: 'התחל', highlighted: false },
        { name: 'פרימיום', price: '₪299', period: 'לחודש', features: ['ללא הגבלה', '100GB', 'תמיכה VIP', 'AI מתקדם'], cta: 'בחר פרימיום', highlighted: true },
        { name: 'ארגוני', price: 'התאמה', period: '', features: ['פתרון מותאם', 'מנהל אישי', 'SLA'], cta: 'דבר איתנו', highlighted: false },
      ]
    }
  },
  {
    id: 'pricing_minimal',
    category: 'pricing',
    variant: 7,
    label: 'מחירים מינימליים',
    thumbnail: '✨',
    defaultData: {
      type: 'pricing',
      variant: 'minimal',
      title: 'מחירים פשוטים',
      plans: [
        { name: 'בסיסי', price: '₪99', period: '/חודש', features: ['5 משתמשים', '10GB', 'תמיכה'], cta: 'התחל', highlighted: false },
        { name: 'מקצועי', price: '₪199', period: '/חודש', features: ['25 משתמשים', '50GB', 'API'], cta: 'התחל', highlighted: true },
        { name: 'ארגוני', price: '₪499', period: '/חודש', features: ['ללא הגבלה', '24/7', 'SLA'], cta: 'התחל', highlighted: false },
      ]
    }
  },
  {
    id: 'pricing_two_plans',
    category: 'pricing',
    variant: 8,
    label: 'שתי תכניות',
    thumbnail: '⚖️',
    defaultData: {
      type: 'pricing',
      variant: 'two_plans',
      title: 'בחר את התכנית שלך',
      subtitle: 'שתי אפשרויות פשוטות',
      plans: [
        { name: 'אישי', price: '₪99', period: 'לחודש', description: 'לעצמאיים ויחידים', features: ['1 משתמש', '10GB אחסון', 'תמיכה במייל', 'גישה בסיסית'], cta: 'בחר אישי', highlighted: false },
        { name: 'עסקי', price: '₪299', period: 'לחודש', description: 'לעסקים גדלים', features: ['10 משתמשים', '100GB אחסון', 'תמיכה VIP', 'גישה מלאה', 'API מלא', 'דוחות מתקדמים'], cta: 'בחר עסקי', highlighted: true },
      ]
    }
  },
  {
    id: 'pricing_gradient',
    category: 'pricing',
    variant: 9,
    label: 'מחירים גרדיאנט',
    thumbnail: '🌈',
    defaultData: {
      type: 'pricing',
      variant: 'gradient',
      title: 'תכניות מנצחות',
      subtitle: 'בחר את הצמיחה שלך',
      plans: [
        { name: 'התחל', price: '₪99', period: 'לחודש', features: ['בסיסי', '10GB', 'תמיכה'], cta: 'בחר', highlighted: false },
        { name: 'גדל', price: '₪199', period: 'לחודש', features: ['מתקדם', '50GB', 'API', 'אנליטיקה'], cta: 'בחר', highlighted: true },
        { name: 'הצלח', price: '₪499', period: 'לחודש', features: ['ללא הגבלה', 'ללא הגבלה', 'VIP'], cta: 'בחר', highlighted: false },
      ]
    }
  },
  {
    id: 'pricing_feature_focus',
    category: 'pricing',
    variant: 10,
    label: 'מחירים מודגשים',
    thumbnail: '🎯',
    defaultData: {
      type: 'pricing',
      variant: 'feature_focus',
      title: 'תכניות שעובדות',
      subtitle: 'הכל כלול. אין הפתעות.',
      plans: [
        { name: 'בסיסי', price: '₪99', period: 'לחודש', features: ['עד 100 פעולות', 'תמיכה במייל', 'דוחות בסיסיים'], cta: 'התחל', highlighted: false },
        { name: 'מקצועי', price: '₪249', period: 'לחודש', features: ['עד 1000 פעולות', 'תמיכה VIP', 'דוחות מתקדמים', 'API מלא', 'אינטגרציות'], cta: 'בחר עכשיו', highlighted: true, badge: 'מומלץ' },
        { name: 'מתקדם', price: '₪499', period: 'לחודש', features: ['ללא הגבלה', 'מנהל אישי', 'SLA מלא', 'הדרכה אישית'], cta: 'דבר איתנו', highlighted: false },
      ]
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
  {
    id: 'stats_dark_glow',
    category: 'stats',
    variant: 3,
    label: 'סטטיסטיקות זוהרות',
    thumbnail: '✨',
    defaultData: {
      type: 'stats',
      variant: 'dark_glow',
      title: 'הצלחה במספרים',
      items: [
        { value: '10K+', label: 'לקוחות פעילים', icon: '🚀' },
        { value: '99%', label: 'שביעות רצון', icon: '⭐' },
        { value: '24/7', label: 'תמיכה זמינה', icon: '💬' },
        { value: '50+', label: 'מדינות', icon: '🌍' },
      ]
    }
  },
  {
    id: 'stats_big_numbers',
    category: 'stats',
    variant: 4,
    label: 'מספרים ענקיים',
    thumbnail: '🔢',
    defaultData: {
      type: 'stats',
      variant: 'big_numbers',
      title: 'הישגים מרשימים',
      items: [
        { value: '500+', label: 'פרויקטים' },
        { value: '98%', label: 'שביעות רצון' },
        { value: '15Y', label: 'ניסיון' },
        { value: '24/7', label: 'תמיכה' },
      ]
    }
  },
  {
    id: 'stats_gradient_boxes',
    category: 'stats',
    variant: 5,
    label: 'תיבות גרדיאנט',
    thumbnail: '🌈',
    defaultData: {
      type: 'stats',
      variant: 'gradient_boxes',
      title: 'התוצאות שלנו',
      items: [
        { value: '300%', label: 'צמיחה', icon: '📈' },
        { value: '5K+', label: 'משתמשים', icon: '👥' },
        { value: '#1', label: 'בתחום', icon: '🏆' },
        { value: '4.9★', label: 'ביקורות', icon: '⭐' },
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
  {
    id: 'team_portraits',
    category: 'team',
    variant: 2,
    label: 'דיוקנאות גדולים',
    thumbnail: '🎨',
    defaultData: {
      type: 'team',
      variant: 'portraits',
      title: 'הפנים שמאחורי המותג',
      subtitle: 'הכירו את הצוות שלנו',
      members: [
        { name: 'ישראל ישראלי', role: 'מייסד ומנכ"ל', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400', bio: 'יזם סדרתי עם 15 שנות ניסיון' },
        { name: 'שרה כהן', role: 'מנהלת שיווק', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400', bio: 'מומחית למיתוג דיגיטלי' },
        { name: 'דוד לוי', role: 'מפתח ראשי', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400', bio: 'מנהל הצוות הטכנולוגי' },
      ]
    }
  },
  {
    id: 'team_dark_cards',
    category: 'team',
    variant: 3,
    label: 'צוות כהה זוהר',
    thumbnail: '🌑',
    defaultData: {
      type: 'team',
      variant: 'dark_cards',
      title: 'הצוות המוביל',
      subtitle: 'אנשי המקצוע שעומדים מאחורי ההצלחה',
      members: [
        { name: 'ישראל ישראלי', role: 'CEO', image: '', bio: 'מוביל את החזון' },
        { name: 'שרה כהן', role: 'CMO', image: '', bio: 'מנהלת אסטרטגיה' },
        { name: 'דוד לוי', role: 'CTO', image: '', bio: 'אחראי הטכנולוגיה' },
        { name: 'רחל מאיר', role: 'COO', image: '', bio: 'תפעול וצמיחה' },
      ]
    }
  },
  {
    id: 'team_minimal',
    category: 'team',
    variant: 4,
    label: 'צוות מינימלי',
    thumbnail: '✨',
    defaultData: {
      type: 'team',
      variant: 'minimal',
      title: 'הצוות שלנו',
      members: [
        { name: 'ישראל ישראלי', role: 'מייסד', image: '' },
        { name: 'שרה כהן', role: 'שיווק', image: '' },
        { name: 'דוד לוי', role: 'טכנולוגיה', image: '' },
        { name: 'רחל מאיר', role: 'תפעול', image: '' },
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
  {
    id: 'faq_dark_glass',
    category: 'faq',
    variant: 3,
    label: 'שאלות כהות זוהרות',
    thumbnail: '🌌',
    defaultData: {
      type: 'faq',
      variant: 'dark_glass',
      title: 'שאלות נפוצות',
      subtitle: 'התשובות לשאלות הנפוצות ביותר',
      items: [
        { q: 'איך מתחילים?', a: 'תהליך פשוט בשלושה שלבים: נרשמים, מגדירים, ומתחילים.' },
        { q: 'כמה זמן זה לוקח?', a: 'תוך 10 דקות תהיה מוכן לחלוטין לעבודה.' },
        { q: 'יש התחייבות?', a: 'אין התחייבות — ניתן לבטל בכל עת ללא קנסות.' },
        { q: 'יש תמיכה?', a: 'כן! צוות מומחים זמין 24/7 לכל שאלה.' },
      ]
    }
  },
  {
    id: 'faq_split',
    category: 'faq',
    variant: 4,
    label: 'שאלות מפוצלות',
    thumbnail: '⚖️',
    defaultData: {
      type: 'faq',
      variant: 'split',
      title: 'יש לך שאלות? יש לנו תשובות.',
      subtitle: 'מצאנו את הזמן לאסוף את השאלות הכי נפוצות ולענות עליהן בפירוט מלא.',
      items: [
        { q: 'איך זה עובד?', a: 'תהליך פשוט וקל לכל אחד.' },
        { q: 'כמה זה עולה?', a: 'יש לנו מספר תוכניות מתאימות לכל תקציב.' },
        { q: 'יש ניסיון חינם?', a: 'כן, ניתן להתנסות 14 יום בחינם ללא כרטיס אשראי.' },
        { q: 'איך מבטלים?', a: 'ניתן לבטל בכל עת מההגדרות, ללא שאלות.' },
      ]
    }
  },
  {
    id: 'faq_boxed',
    category: 'faq',
    variant: 5,
    label: 'שאלות בקופסאות',
    thumbnail: '📦',
    defaultData: {
      type: 'faq',
      variant: 'boxed',
      title: 'מענה לכל השאלות',
      subtitle: 'כל מה שצריך לדעת',
      items: [
        { q: 'מהי המערכת?', a: 'מערכת מקיפה לניהול עסק קטן עד גדול.' },
        { q: 'אילו אינטגרציות יש?', a: 'מעל 50 אינטגרציות עם הכלים הפופולריים בשוק.' },
        { q: 'האם המידע מאובטח?', a: 'כן! אנחנו עומדים בכל תקני האבטחה הבינלאומיים.' },
        { q: 'יש אפליקציה?', a: 'כן, יש אפליקציה לאייפון ולאנדרואיד.' },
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
  {
    id: 'cta_glow',
    category: 'cta',
    variant: 4,
    label: 'CTA זוהר פרימיום',
    thumbnail: '🌌',
    defaultData: {
      type: 'cta',
      variant: 'glow',
      title: 'הגיע הזמן לשנות הכל',
      subtitle: 'הצטרף לאלפי לקוחות מרוצים והתחל את המסע שלך עוד היום',
      cta_primary: 'התחל בחינם',
      cta_secondary: 'צפה בדמו',
    }
  },
  {
    id: 'cta_card',
    category: 'cta',
    variant: 5,
    label: 'CTA כרטיס מרחף',
    thumbnail: '💎',
    defaultData: {
      type: 'cta',
      variant: 'card',
      title: 'מוכן להתחיל את המסע?',
      subtitle: 'הצטרף עוד היום וקבל גישה מיידית לכל הכלים שצריך כדי להצליח.',
      cta_primary: 'התחל עכשיו',
      cta_secondary: 'למד עוד',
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
  {
    id: 'blog_magazine',
    category: 'blog',
    variant: 3,
    label: 'בלוג מגזין',
    thumbnail: '📰',
    defaultData: {
      type: 'blog',
      variant: 'magazine',
      title: 'מגזין הבלוג',
      subtitle: 'התוכן הכי חם והכי עדכני',
      count: 5,
    }
  },
  {
    id: 'blog_list',
    category: 'blog',
    variant: 4,
    label: 'בלוג רשימה',
    thumbnail: '📋',
    defaultData: {
      type: 'blog',
      variant: 'list',
      title: 'מאמרים אחרונים',
      subtitle: 'קרא, למד והתעדכן',
      count: 5,
    }
  },
  {
    id: 'blog_minimal',
    category: 'blog',
    variant: 5,
    label: 'בלוג מינימלי',
    thumbnail: '✨',
    defaultData: {
      type: 'blog',
      variant: 'minimal',
      title: 'הבלוג שלנו',
      count: 4,
    }
  },
  {
    id: 'blog_dark_cards',
    category: 'blog',
    variant: 6,
    label: 'בלוג כהה',
    thumbnail: '🌑',
    defaultData: {
      type: 'blog',
      variant: 'dark_cards',
      title: 'מהבלוג שלנו',
      subtitle: 'תובנות, מדריכים ועדכונים',
      count: 3,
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
  {
    id: 'video_dark_glow',
    category: 'video',
    variant: 2,
    label: 'וידאו זוהר כהה',
    thumbnail: '🌌',
    defaultData: {
      type: 'video',
      variant: 'dark_glow',
      title: 'צפה בסרטון התדמית',
      subtitle: 'חוויה ויזואלית מרהיבה',
      video_url: '',
    }
  },
  {
    id: 'video_split',
    category: 'video',
    variant: 3,
    label: 'וידאו מפוצל',
    thumbnail: '🎞️',
    defaultData: {
      type: 'video',
      variant: 'split',
      title: 'ראה את המוצר בפעולה',
      subtitle: 'הצג את היתרונות שלך עם וידאו משכנע שמסביר הכל ב-2 דקות.',
      cta_primary: 'התחל עכשיו',
      video_url: '',
    }
  },
  {
    id: 'video_framed',
    category: 'video',
    variant: 4,
    label: 'וידאו במסגרת',
    thumbnail: '🖼️',
    defaultData: {
      type: 'video',
      variant: 'framed',
      title: 'הסיפור שלנו',
      subtitle: 'הכירו את הצוות והחזון',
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

import { EXTRA_TEMPLATES } from './extraTemplates.jsx';
const ALL = [...BLOCK_TEMPLATES, ...EXTRA_TEMPLATES];
export function getTemplatesByCategory(categoryId) { return ALL.filter(t => t.category === categoryId); }
export function getTemplateById(id) { return ALL.find(t => t.id === id); }
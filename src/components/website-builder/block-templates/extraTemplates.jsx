// Additional premium block templates — added separately to keep main index.jsx manageable.
// These are merged into BLOCK_TEMPLATES in index.jsx.

export const EXTRA_TEMPLATES = [
  // ─── STEPS ─────────────────────────────────
  {
    id: 'steps_timeline',
    category: 'steps',
    variant: 2,
    label: 'ציר זמן אנכי',
    thumbnail: '📊',
    defaultData: {
      type: 'steps',
      variant: 'timeline',
      title: 'התהליך שלנו',
      subtitle: 'מהרגע הראשון ועד התוצאה הסופית',
      items: [
        { number: '1', title: 'התייעצות ראשונית', desc: 'נכיר אותך ואת הצרכים שלך לעומק' },
        { number: '2', title: 'תכנון אסטרטגי', desc: 'נבנה תוכנית מותאמת אישית למטרות שלך' },
        { number: '3', title: 'יישום', desc: 'נבצע את התוכנית בדיוק ובמקצועיות' },
        { number: '4', title: 'תוצאות', desc: 'נמדוד את ההצלחה ונשפר באופן רציף' },
      ]
    }
  },
  {
    id: 'steps_dark_cards',
    category: 'steps',
    variant: 3,
    label: 'שלבים זוהרים כהים',
    thumbnail: '🌌',
    defaultData: {
      type: 'steps',
      variant: 'dark_cards',
      title: 'המסע שלך מתחיל כאן',
      subtitle: 'תהליך ברור ומובנה להצלחה',
      items: [
        { number: '01', title: 'התחלה', desc: 'בחר את התוכנית המתאימה לך' },
        { number: '02', title: 'הגדרה', desc: 'הצוות שלנו יעזור לך להתחיל' },
        { number: '03', title: 'צמיחה', desc: 'תראה תוצאות מיידיות ומדידות' },
      ]
    }
  },
  {
    id: 'steps_horizontal',
    category: 'steps',
    variant: 4,
    label: 'שלבים אופקיים',
    thumbnail: '➡️',
    defaultData: {
      type: 'steps',
      variant: 'horizontal',
      title: 'התהליך בקלות',
      subtitle: 'ארבעה שלבים פשוטים',
      items: [
        { number: '1', title: 'הזמנה', desc: 'הזמן בלחיצת כפתור' },
        { number: '2', title: 'תשלום', desc: 'אבטחה מלאה' },
        { number: '3', title: 'משלוח', desc: 'מהיר ואמין' },
        { number: '4', title: 'הנאה', desc: 'תיהנה מהמוצר!' },
      ]
    }
  },

  // ─── FOOTER ─────────────────────────────────
  {
    id: 'footer_gradient',
    category: 'footer',
    variant: 4,
    label: 'פוטר גרדיאנט פרימיום',
    thumbnail: '🌈',
    defaultData: {
      type: 'footer',
      variant: 'gradient',
      brand: 'המותג שלך',
      description: 'תיאור קצר ומשכנע של החברה שלך.',
      email: 'info@example.com',
      phone: '050-0000000',
      columns: [
        { title: 'מוצר', links: [{ label: 'תכונות', href: '#' }, { label: 'מחירים', href: '#' }] },
        { title: 'חברה', links: [{ label: 'אודות', href: '#' }, { label: 'בלוג', href: '#' }] },
        { title: 'משפטי', links: [{ label: 'פרטיות', href: '#' }, { label: 'תנאים', href: '#' }] },
      ],
    }
  },
  {
    id: 'footer_centered',
    category: 'footer',
    variant: 5,
    label: 'פוטר ממורכז עם רשתות חברתיות',
    thumbnail: '🎯',
    defaultData: {
      type: 'footer',
      variant: 'centered',
      brand: 'המותג שלך',
      description: 'אנחנו כאן כדי לעזור לעסק שלך להצליח. צרו איתנו קשר בכל שאלה.',
      links: [
        { label: 'ראשי', href: '#' },
        { label: 'אודות', href: '#' },
        { label: 'שירותים', href: '#' },
        { label: 'בלוג', href: '#' },
        { label: 'צור קשר', href: '#' },
      ],
    }
  },

  // ─── BLOG (Premium) ─────────────────────────
  {
    id: 'blog_premium_gradient',
    category: 'blog',
    variant: 7,
    label: '✨ בלוג פרימיום זוהר',
    thumbnail: '💎',
    defaultData: {
      type: 'blog',
      variant: 'premium_gradient',
      title: 'תוכן שמניע אותך קדימה',
      subtitle: 'מאמרים, מדריכים ותובנות מהמומחים שלנו',
      count: 3,
    }
  },
  {
    id: 'blog_premium_luxury',
    category: 'blog',
    variant: 8,
    label: '👑 בלוג לאקשרי',
    thumbnail: '🏆',
    defaultData: {
      type: 'blog',
      variant: 'premium_luxury',
      title: 'כתבות נבחרות',
      subtitle: 'תוכן איכותי שנבחר בקפידה',
      count: 3,
    }
  },

  // ─── ECOMMERCE (Premium) ────────────────────
  {
    id: 'ecommerce_premium_dark',
    category: 'ecommerce',
    variant: 2,
    label: '✨ חנות פרימיום כהה',
    thumbnail: '🌌',
    defaultData: {
      type: 'ecommerce',
      variant: 'premium_dark',
      title: 'הקולקציה שלנו',
      subtitle: 'מוצרים נבחרים מהשורה הראשונה',
      currency: '₪',
      coupon_code: '',
      coupon_discount: 10,
      products: [
        { name: 'מוצר פרימיום 1', desc: 'איכות יוצאת דופן', price: '299', original_price: '499', image: '', badge: 'מבצע', category: 'פרימיום', stock: '', id: 'p1' },
        { name: 'מוצר פרימיום 2', desc: 'בחירה מובילה', price: '399', original_price: '', image: '', badge: 'חדש', category: 'פרימיום', stock: '', id: 'p2' },
        { name: 'מוצר פרימיום 3', desc: 'נמכר במהירות', price: '499', original_price: '', image: '', badge: 'הכי נמכר', category: 'פרימיום', stock: '', id: 'p3' },
      ]
    }
  },
  {
    id: 'ecommerce_premium_luxury',
    category: 'ecommerce',
    variant: 3,
    label: '👑 חנות לאקשרי',
    thumbnail: '💎',
    defaultData: {
      type: 'ecommerce',
      variant: 'premium_luxury',
      title: 'הקולקציה האקסקלוסיבית',
      subtitle: 'מוצרים נדירים שנבחרו בקפידה',
      currency: '₪',
      coupon_code: '',
      coupon_discount: 10,
      products: [
        { name: 'מהדורה מוגבלת 1', desc: 'אלגנטיות בכל פרט', price: '999', original_price: '', image: '', badge: 'בלעדי', category: 'לאקשרי', stock: '', id: 'p1' },
        { name: 'מהדורה מוגבלת 2', desc: 'מעוצב במיוחד עבורך', price: '1299', original_price: '', image: '', badge: '', category: 'לאקשרי', stock: '', id: 'p2' },
        { name: 'מהדורה מוגבלת 3', desc: 'איכות ללא פשרות', price: '1599', original_price: '', image: '', badge: 'נדיר', category: 'לאקשרי', stock: '', id: 'p3' },
      ]
    }
  },
];
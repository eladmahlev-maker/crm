import { Shield } from 'lucide-react';

export default function PrivacyPolicy() {
  const lastUpdated = '5 במאי 2026';

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-3xl mx-auto bg-card rounded-2xl shadow-card border border-border overflow-hidden">
        {/* Header */}
        <div className="gradient-primary px-8 py-10 text-white">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Shield className="w-6 h-6" />
            </div>
            <h1 className="text-3xl font-bold">מדיניות פרטיות</h1>
          </div>
          <p className="text-white/80 text-sm">עודכן לאחרונה: {lastUpdated}</p>
        </div>

        {/* Content */}
        <div className="px-8 py-10 space-y-8 text-foreground">
          <section>
            <p className="text-muted-foreground leading-relaxed">
              אנו מכבדים את פרטיותך ומחויבים להגן על המידע האישי שלך. מדיניות פרטיות זו מסבירה
              איזה מידע אנו אוספים, כיצד אנו משתמשים בו, וכיצד אנו שומרים עליו.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">1. מידע שאנו אוספים</h2>
            <p className="text-muted-foreground leading-relaxed mb-2">
              אנו עשויים לאסוף את סוגי המידע הבאים:
            </p>
            <ul className="list-disc pr-6 space-y-1 text-muted-foreground">
              <li>פרטי קשר: שם, כתובת אימייל, מספר טלפון</li>
              <li>מידע על השימוש במערכת ובאתר</li>
              <li>נתונים שנשלחו דרך טפסים, קמפיינים ולידים</li>
              <li>מידע טכני כגון כתובת IP וסוג הדפדפן</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">2. שימוש במידע</h2>
            <p className="text-muted-foreground leading-relaxed mb-2">
              אנו משתמשים במידע שנאסף למטרות הבאות:
            </p>
            <ul className="list-disc pr-6 space-y-1 text-muted-foreground">
              <li>ניהול ותפעול השירות שלך</li>
              <li>תקשורת איתך בנוגע לחשבונך, שירותים ועדכונים</li>
              <li>שיפור המערכת והתאמתה לצרכייך</li>
              <li>עמידה בדרישות חוקיות</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">3. שיתוף מידע עם צדדים שלישיים</h2>
            <p className="text-muted-foreground leading-relaxed">
              איננו מוכרים את המידע האישי שלך. ייתכן שנשתף מידע עם ספקי שירות מהימנים
              (כגון פייסבוק, גוגל, ושירותי דיוור) לצורך תפעול המערכת בלבד, ובכפוף להסכמי
              סודיות מתאימים.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">4. אבטחת מידע</h2>
            <p className="text-muted-foreground leading-relaxed">
              אנו נוקטים באמצעי אבטחה טכניים וארגוניים סבירים כדי להגן על המידע שלך מפני
              גישה לא מורשית, שינוי, חשיפה או השמדה.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">5. עוגיות (Cookies)</h2>
            <p className="text-muted-foreground leading-relaxed">
              אנו משתמשים בעוגיות וטכנולוגיות דומות לצורך שיפור החוויה, אנליטיקה ותפעול
              המערכת. ניתן להגדיר את הדפדפן לחסום עוגיות, אך הדבר עלול להשפיע על תפקוד השירות.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">6. הזכויות שלך</h2>
            <p className="text-muted-foreground leading-relaxed mb-2">
              עומדות לרשותך הזכויות הבאות:
            </p>
            <ul className="list-disc pr-6 space-y-1 text-muted-foreground">
              <li>גישה למידע האישי שאנו מחזיקים עליך</li>
              <li>תיקון או עדכון של מידע לא מדויק</li>
              <li>בקשה למחיקת המידע האישי שלך</li>
              <li>הסרה מרשימות תפוצה ושיווק</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">7. שינויים במדיניות</h2>
            <p className="text-muted-foreground leading-relaxed">
              אנו עשויים לעדכן מדיניות פרטיות זו מעת לעת. השינויים ייכנסו לתוקף מיד עם
              פרסומם בעמוד זה. תאריך העדכון האחרון מופיע בראש המסמך.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3">8. יצירת קשר</h2>
            <p className="text-muted-foreground leading-relaxed">
              לכל שאלה, בקשה או פנייה בנושא פרטיות, ניתן לפנות אלינו באימייל:{' '}
              <a href="mailto:eladmahlev@gmail.com" className="text-primary font-semibold hover:underline">
                eladmahlev@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
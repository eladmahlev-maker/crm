import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Check, Sparkles, Crown, Zap, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { PLAN_LIST, PLANS } from '@/lib/plans';

const PLAN_ICONS = { starter: Zap, growth: Sparkles, pro: Crown };

export default function PlanSelection() {
  const [current, setCurrent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const init = async () => {
      const me = await base44.auth.me();
      setIsAdmin(me?.role === 'admin');
      const plans = await base44.entities.AppPlan.list('-created_date', 1);
      if (plans[0]) setCurrent(plans[0]);
      setLoading(false);
    };
    init();
  }, []);

  const selectPlan = async (planId) => {
    if (!isAdmin) return;
    setSaving(planId);
    const me = await base44.auth.me();
    const payload = {
      selected_plan: planId,
      selected_at: new Date().toISOString(),
      selected_by: me.email,
    };
    if (current?.id) {
      const updated = await base44.entities.AppPlan.update(current.id, payload);
      setCurrent(updated);
    } else {
      const created = await base44.entities.AppPlan.create(payload);
      setCurrent(created);
    }
    setSaving(null);
    toast({ title: `התוכנית ${PLANS[planId].name} הופעלה!`, description: 'המכסות של המופע עודכנו בהתאם.' });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center h-96 text-muted-foreground" dir="rtl">
        <div className="text-center">
          <Shield className="w-12 h-12 mx-auto mb-3 opacity-40" />
          <p className="font-semibold">גישה לאדמינים בלבד</p>
          <p className="text-sm mt-1">בחירת תוכנית מתבצעת ע"י מנהל המערכת</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto" dir="rtl">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold mb-4">
          <Shield className="w-3.5 h-3.5" />
          הגדרת אדמין
        </div>
        <h1 className="text-3xl font-black text-foreground mb-2">בחר את התוכנית של הלקוח</h1>
        <p className="text-muted-foreground">
          התוכנית שתבחר תקבע את המכסות והפיצ'רים שיהיו זמינים במופע המשוכפל הזה
        </p>
        {current && (
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold">
            <Check className="w-4 h-4" />
            תוכנית פעילה כעת: {PLANS[current.selected_plan]?.name}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {PLAN_LIST.map(plan => {
          const Icon = PLAN_ICONS[plan.id];
          const isActive = current?.selected_plan === plan.id;
          const isSaving = saving === plan.id;
          return (
            <div
              key={plan.id}
              className="relative bg-card rounded-3xl border-2 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col"
              style={{
                borderColor: isActive ? plan.color : (plan.popular ? plan.color + '40' : 'hsl(var(--border))'),
                boxShadow: isActive ? `0 20px 60px ${plan.color}33` : undefined,
              }}
            >
              {plan.popular && !isActive && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[11px] font-bold text-white" style={{ background: plan.color }}>
                  הכי פופולרי
                </div>
              )}
              {isActive && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[11px] font-bold text-white flex items-center gap-1" style={{ background: plan.color }}>
                  <Check className="w-3 h-3" />
                  פעיל כעת
                </div>
              )}

              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: plan.color + '15', color: plan.color }}>
                <Icon className="w-6 h-6" strokeWidth={2.25} />
              </div>

              <h3 className="text-2xl font-black text-foreground tracking-tight">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mt-1 mb-4">{plan.tagline}</p>

              <div className="flex items-baseline gap-1 mb-5 pb-5 border-b border-border">
                <span className="text-4xl font-black text-foreground tabular-nums">₪{plan.price}</span>
                <span className="text-sm text-muted-foreground">/חודש</span>
              </div>

              <ul className="space-y-2.5 flex-1 mb-6">
                {plan.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                    <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: plan.color }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={() => selectPlan(plan.id)}
                disabled={isActive || isSaving}
                className="w-full font-bold"
                style={{
                  background: isActive ? '#10b981' : plan.color,
                  color: '#fff',
                }}
              >
                {isSaving ? 'מפעיל...' : isActive ? '✓ פעיל' : 'הפעל תוכנית זו'}
              </Button>
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-sm text-amber-800" dir="rtl">
        <p className="font-bold mb-1">💡 איך זה עובד?</p>
        <p>שינוי תוכנית מעדכן באופן מיידי את המכסות בכל האפליקציה — מספר דפי הביו, נמעני דיוור חודשיים, אוטומציות ועוד. הנתונים הקיימים נשמרים גם אם עוברים לתוכנית מצומצמת יותר.</p>
      </div>
    </div>
  );
}
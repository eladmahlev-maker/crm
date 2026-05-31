import { useState, useEffect } from 'react';
import { Check, Crown, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { PLAN_LIST, formatLimit } from '@/lib/plans';
import { useToast } from '@/components/ui/use-toast';

export default function StepPlanSelection({ onNext, onBack }) {
  const [selectedPlan, setSelectedPlan] = useState('growth');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    base44.entities.AppPlan.list().then(plans => {
      if (plans?.[0]?.selected_plan) setSelectedPlan(plans[0].selected_plan);
      setLoading(false);
    });
  }, []);

  const handleNext = async () => {
    setSaving(true);
    const existing = await base44.entities.AppPlan.list();
    const me = await base44.auth.me();
    const payload = {
      selected_plan: selectedPlan,
      selected_at: new Date().toISOString(),
      selected_by: me?.email,
    };
    if (existing?.[0]) {
      await base44.entities.AppPlan.update(existing[0].id, payload);
    } else {
      await base44.entities.AppPlan.create(payload);
    }
    setSaving(false);
    toast({ title: `התוכנית נשמרה: ${selectedPlan.toUpperCase()}` });
    onNext();
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-4">
      <div className="text-center mb-8">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center bg-amber-100">
          <Crown className="w-7 h-7 text-amber-600" />
        </div>
        <h2 className="text-2xl md:text-3xl font-black text-foreground mb-2">בחירת תוכנית</h2>
        <p className="text-muted-foreground">איזו תוכנית מתאימה ללקוח?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {PLAN_LIST.map(plan => {
          const isSelected = selectedPlan === plan.id;
          return (
            <button
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`relative text-right p-5 rounded-3xl border-2 transition-all duration-200 ${
                isSelected
                  ? 'border-primary bg-primary/5 shadow-glow scale-[1.02]'
                  : 'border-border bg-card hover:border-primary/40'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-2 right-4 px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
                  style={{ background: plan.color }}>
                  הכי פופולרי
                </div>
              )}
              {isSelected && (
                <div className="absolute top-3 left-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 text-white" />
                </div>
              )}

              <h3 className="text-xl font-black text-foreground" style={{ color: plan.color }}>
                {plan.name}
              </h3>
              <p className="text-xs text-muted-foreground mb-3">{plan.tagline}</p>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl font-black text-foreground">₪{plan.price}</span>
                <span className="text-xs text-muted-foreground">/חודש</span>
              </div>

              <ul className="space-y-1.5 text-xs text-foreground">
                {plan.highlights.slice(0, 5).map((h, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>

      <div className="flex gap-3 justify-between">
        <Button variant="outline" onClick={onBack}>← חזרה</Button>
        <Button
          onClick={handleNext}
          disabled={saving}
          className="gap-2 px-6"
          style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'המשך'}
        </Button>
      </div>
    </div>
  );
}
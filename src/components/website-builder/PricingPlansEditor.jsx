import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Plus, X, Star, ChevronUp, ChevronDown } from 'lucide-react';

const FIELD_LABELS = {
  name: 'שם התוכנית',
  price: 'מחיר',
  price_monthly: 'מחיר חודשי',
  price_yearly: 'מחיר שנתי',
  period: 'תקופה (לדוגמה: לחודש)',
  period_monthly: 'תקופה (חודשי)',
  period_yearly: 'תקופה (שנתי)',
  description: 'תיאור',
  cta: 'טקסט כפתור',
  badge: 'תג (אופציונלי)',
};

function emptyPlan(template = {}) {
  return {
    name: 'תוכנית חדשה',
    price: '₪99',
    period: 'לחודש',
    description: '',
    features: ['תכונה 1', 'תכונה 2'],
    cta: 'התחל עכשיו',
    highlighted: false,
    ...template,
  };
}

export default function PricingPlansEditor({ plans = [], onChange }) {
  const addPlan = () => onChange([...plans, emptyPlan()]);
  const removePlan = (i) => onChange(plans.filter((_, idx) => idx !== i));
  const updatePlan = (i, key, val) => {
    const next = [...plans];
    next[i] = { ...next[i], [key]: val };
    onChange(next);
  };
  const movePlan = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= plans.length) return;
    const next = [...plans];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  const updateFeature = (planIdx, featIdx, value) => {
    const features = [...(plans[planIdx].features || [])];
    features[featIdx] = value;
    updatePlan(planIdx, 'features', features);
  };
  const addFeature = (planIdx) => {
    const features = [...(plans[planIdx].features || []), ''];
    updatePlan(planIdx, 'features', features);
  };
  const removeFeature = (planIdx, featIdx) => {
    const features = (plans[planIdx].features || []).filter((_, idx) => idx !== featIdx);
    updatePlan(planIdx, 'features', features);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <Label className="text-xs font-bold text-muted-foreground">תוכניות תמחור ({plans.length})</Label>
        <button onClick={addPlan} className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 font-medium transition-colors">
          <Plus className="w-3 h-3" /> הוסף תוכנית
        </button>
      </div>

      <div className="space-y-3">
        {plans.map((plan, i) => (
          <div key={i} className="border border-border rounded-xl p-3 bg-muted/20 space-y-2.5">
            {/* Header */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                {plan.highlighted && <Star className="w-3 h-3 text-amber-500 fill-amber-500" />}
                תוכנית {i + 1}: {plan.name || ''}
              </span>
              <div className="flex items-center gap-0.5">
                <button onClick={() => movePlan(i, -1)} disabled={i === 0} className="p-0.5 text-muted-foreground hover:text-foreground disabled:opacity-30">
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => movePlan(i, 1)} disabled={i === plans.length - 1} className="p-0.5 text-muted-foreground hover:text-foreground disabled:opacity-30">
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => removePlan(i)} className="p-0.5 text-muted-foreground hover:text-red-500">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Highlighted toggle */}
            <label className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-amber-50 border border-amber-200 cursor-pointer">
              <input
                type="checkbox"
                checked={!!plan.highlighted}
                onChange={e => updatePlan(i, 'highlighted', e.target.checked)}
                className="w-3.5 h-3.5 accent-amber-500"
              />
              <span className="text-[11px] font-semibold text-amber-900 flex items-center gap-1">
                <Star className="w-3 h-3" /> סמן כתוכנית מומלצת
              </span>
            </label>

            {/* Text fields */}
            {Object.entries(plan)
              .filter(([k, v]) => (typeof v === 'string' || typeof v === 'number') && k !== 'highlighted')
              .map(([k, v]) => (
                <div key={k}>
                  <Label className="text-[11px] text-muted-foreground">{FIELD_LABELS[k] || k}</Label>
                  {k === 'description' ? (
                    <Textarea
                      value={v || ''}
                      onChange={e => updatePlan(i, k, e.target.value)}
                      className="h-14 text-xs mt-0.5 resize-none"
                    />
                  ) : (
                    <Input
                      value={v || ''}
                      onChange={e => updatePlan(i, k, e.target.value)}
                      className="h-7 text-xs mt-0.5"
                    />
                  )}
                </div>
              ))}

            {/* Features list */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <Label className="text-[11px] font-semibold text-muted-foreground">תכונות ({(plan.features || []).length})</Label>
                <button onClick={() => addFeature(i)} className="text-[10px] text-primary hover:text-primary/80 font-medium flex items-center gap-0.5">
                  <Plus className="w-2.5 h-2.5" /> הוסף
                </button>
              </div>
              <div className="space-y-1">
                {(plan.features || []).map((feat, fi) => (
                  <div key={fi} className="flex items-center gap-1">
                    <Input
                      value={feat}
                      onChange={e => updateFeature(i, fi, e.target.value)}
                      placeholder="תכונה..."
                      className="h-7 text-xs flex-1"
                    />
                    <button onClick={() => removeFeature(i, fi)} className="text-muted-foreground hover:text-red-500 p-1">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}

        {plans.length === 0 && (
          <div className="text-center py-4 text-muted-foreground text-xs border border-dashed border-border rounded-xl">
            אין תוכניות — לחץ "הוסף תוכנית"
          </div>
        )}
      </div>
    </div>
  );
}
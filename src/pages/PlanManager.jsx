import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Plus, Trash2, Save, Loader2, Star, Sparkles, RotateCcw } from 'lucide-react';
import { PLAN_LIST, PLANS } from '@/lib/plans';
import { useToast } from '@/components/ui/use-toast';
import PlanFeaturesEditor from '@/components/admin/PlanFeaturesEditor.jsx';

const emptyPlan = {
  plan_id: '',
  name: '',
  tagline: '',
  price: 0,
  color: '#6366f1',
  popular: false,
  highlights: [],
  features: {},
  order: 0,
  is_active: true,
};

export default function PlanManager() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    const me = await base44.auth.me();
    if (me?.role !== 'admin') { setLoading(false); return; }
    setIsAdmin(true);

    const existing = await base44.entities.PricingPlan.list('order');
    if (existing.length === 0) {
      // Seed from static defaults
      const seeded = await Promise.all(
        PLAN_LIST.map((p, idx) =>
          base44.entities.PricingPlan.create({
            plan_id: p.id,
            name: p.name,
            tagline: p.tagline,
            price: p.price,
            color: p.color,
            popular: !!p.popular,
            highlights: p.highlights,
            features: p.features || {},
            order: idx,
            is_active: true,
          })
        )
      );
      setPlans(seeded);
    } else {
      setPlans(existing);
    }
    setLoading(false);
  };

  const updatePlan = (id, field, value) => {
    setPlans(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const updateHighlight = (id, idx, value) => {
    setPlans(prev => prev.map(p => {
      if (p.id !== id) return p;
      const hl = [...(p.highlights || [])];
      hl[idx] = value;
      return { ...p, highlights: hl };
    }));
  };

  const addHighlight = (id) => {
    setPlans(prev => prev.map(p =>
      p.id === id ? { ...p, highlights: [...(p.highlights || []), ''] } : p
    ));
  };

  const removeHighlight = (id, idx) => {
    setPlans(prev => prev.map(p => {
      if (p.id !== id) return p;
      return { ...p, highlights: (p.highlights || []).filter((_, i) => i !== idx) };
    }));
  };

  const handleSavePlan = async (plan) => {
    setSaving(true);
    const { id, ...data } = plan;
    await base44.entities.PricingPlan.update(id, data);
    toast({ title: 'נשמר בהצלחה', description: `התוכנית "${plan.name}" עודכנה` });
    setSaving(false);
  };

  const handleAddPlan = async () => {
    const newPlan = await base44.entities.PricingPlan.create({
      ...emptyPlan,
      plan_id: `custom_${Date.now()}`,
      name: 'תוכנית חדשה',
      order: plans.length,
    });
    setPlans(prev => [...prev, newPlan]);
  };

  const handleLoadDefaults = (plan) => {
    const defaults = PLANS[plan.plan_id];
    if (!defaults) {
      toast({ title: 'אין ברירות מחדל', description: `לתוכנית "${plan.plan_id}" אין תבנית מובנית`, variant: 'destructive' });
      return;
    }
    setPlans(prev => prev.map(p => p.id === plan.id ? {
      ...p,
      name: defaults.name,
      tagline: defaults.tagline,
      price: defaults.price,
      color: defaults.color,
      popular: !!defaults.popular,
      highlights: [...defaults.highlights],
      features: { ...defaults.features },
    } : p));
    toast({ title: 'ברירות מחדל נטענו', description: 'אל תשכח ללחוץ "שמור"' });
  };

  const handleDeletePlan = async (plan) => {
    if (!confirm(`למחוק את "${plan.name}"?`)) return;
    await base44.entities.PricingPlan.delete(plan.id);
    setPlans(prev => prev.filter(p => p.id !== plan.id));
    toast({ title: 'התוכנית נמחקה' });
  };

  if (loading) return (
    <div className="flex items-center justify-center h-full">
      <Loader2 className="w-8 h-8 animate-spin text-primary" />
    </div>
  );

  if (!isAdmin) return (
    <div className="flex items-center justify-center h-full text-muted-foreground">
      <div className="text-center">
        <div className="text-4xl mb-3">🔒</div>
        <p className="font-semibold">גישה לאדמינים בלבד</p>
      </div>
    </div>
  );

  return (
    <div className="p-6 max-w-6xl mx-auto" dir="rtl">
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            ניהול תוכניות ומחירים
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            התוכניות שמוצגות בדף go360. שינויים נשמרים מיידית.
          </p>
        </div>
        <Button onClick={handleAddPlan} className="gap-2">
          <Plus className="w-4 h-4" />
          תוכנית חדשה
        </Button>
      </div>

      <div className="space-y-5">
        {plans.map(plan => (
          <div key={plan.id} className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
            {/* Header strip */}
            <div className="px-5 py-3 flex items-center justify-between border-b border-border" style={{ background: `${plan.color}10` }}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg" style={{ background: plan.color }} />
                <div>
                  <div className="font-bold text-foreground">{plan.name}</div>
                  <div className="text-xs text-muted-foreground">{plan.plan_id} · ₪{plan.price}/חודש</div>
                </div>
                {plan.popular && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 font-semibold flex items-center gap-1">
                    <Star className="w-3 h-3" /> מומלץ
                  </span>
                )}
                {!plan.is_active && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-semibold">לא פעיל</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {PLANS[plan.plan_id] && (
                  <Button size="sm" variant="outline" onClick={() => handleLoadDefaults(plan)} className="gap-1.5" title="טען ערכי ברירת מחדל מהקוד">
                    <RotateCcw className="w-3.5 h-3.5" />
                    טען ברירות מחדל
                  </Button>
                )}
                <Button size="sm" variant="ghost" onClick={() => handleDeletePlan(plan)} className="text-destructive hover:text-destructive">
                  <Trash2 className="w-4 h-4" />
                </Button>
                <Button size="sm" onClick={() => handleSavePlan(plan)} disabled={saving} className="gap-1.5">
                  {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                  שמור
                </Button>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Left: basic info */}
              <div className="space-y-3">
                <div>
                  <Label className="text-xs mb-1.5 block">שם התוכנית</Label>
                  <Input value={plan.name} onChange={e => updatePlan(plan.id, 'name', e.target.value)} />
                </div>
                <div>
                  <Label className="text-xs mb-1.5 block">סלוגן / כותרת משנה</Label>
                  <Input value={plan.tagline || ''} onChange={e => updatePlan(plan.id, 'tagline', e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs mb-1.5 block">מחיר (₪/חודש)</Label>
                    <Input type="number" value={plan.price} onChange={e => updatePlan(plan.id, 'price', Number(e.target.value))} />
                  </div>
                  <div>
                    <Label className="text-xs mb-1.5 block">סדר הצגה</Label>
                    <Input type="number" value={plan.order || 0} onChange={e => updatePlan(plan.id, 'order', Number(e.target.value))} />
                  </div>
                </div>
                <div>
                  <Label className="text-xs mb-1.5 block">צבע נושא</Label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={plan.color || '#6366f1'}
                      onChange={e => updatePlan(plan.id, 'color', e.target.value)}
                      className="w-10 h-9 rounded-lg cursor-pointer border border-border"
                    />
                    <Input value={plan.color || ''} onChange={e => updatePlan(plan.id, 'color', e.target.value)} className="flex-1" />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <Label className="text-sm flex items-center gap-2">
                    <Star className="w-3.5 h-3.5 text-amber-500" />
                    סמן כתוכנית מומלצת
                  </Label>
                  <Switch checked={!!plan.popular} onCheckedChange={v => updatePlan(plan.id, 'popular', v)} />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-sm">פעילה (מוצגת בדף)</Label>
                  <Switch checked={plan.is_active !== false} onCheckedChange={v => updatePlan(plan.id, 'is_active', v)} />
                </div>
              </div>

              {/* Middle: features/limits */}
              <PlanFeaturesEditor
                features={plan.features || {}}
                onChange={(f) => updatePlan(plan.id, 'features', f)}
              />

              {/* Right: highlights */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-xs">טקסטים להצגה (Highlights)</Label>
                  <Button size="sm" variant="ghost" onClick={() => addHighlight(plan.id)} className="gap-1 h-7 text-xs">
                    <Plus className="w-3 h-3" /> הוסף
                  </Button>
                </div>
                <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                  {(plan.highlights || []).map((hl, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Input
                        value={hl}
                        onChange={e => updateHighlight(plan.id, idx, e.target.value)}
                        placeholder="תכונה..."
                        className="flex-1"
                      />
                      <Button size="icon" variant="ghost" onClick={() => removeHighlight(plan.id, idx)} className="text-destructive hover:text-destructive h-8 w-8">
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  ))}
                  {(plan.highlights || []).length === 0 && (
                    <p className="text-xs text-muted-foreground text-center py-4">אין תכונות. הוסף את הראשונה.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
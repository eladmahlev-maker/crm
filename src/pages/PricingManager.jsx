import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, Trash2, Edit, GripVertical, Star, Zap, Crown, Rocket, Sparkles, Gem } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const ICONS = { Zap, Crown, Rocket, Star, Sparkles, Gem };
const ICON_OPTIONS = ['Zap', 'Crown', 'Rocket', 'Star', 'Sparkles', 'Gem'];
const CURRENCIES = [
  { value: 'ILS', label: '₪ שקל' },
  { value: 'USD', label: '$ דולר' },
  { value: 'EUR', label: '€ יורו' },
];

const EMPTY_PLAN = {
  name: '', description: '', price: 0, currency: 'ILS', period: 'חודש',
  icon: 'Zap', color: '#6366f1', popular: false, features: [],
  cta_text: 'התחל עכשיו', order: 0, is_active: true,
};

export default function PricingManager() {
  const [plans, setPlans] = useState([]);
  const [allFeatures, setAllFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const { toast } = useToast();

  const load = async () => {
    setLoading(true);
    const [plansData, featuresData] = await Promise.all([
      base44.entities.PricingPlan.list('order', 50),
      base44.entities.Feature.list('order', 100),
    ]);
    setPlans(plansData);
    setAllFeatures(featuresData);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openEdit = (plan) => {
    const p = plan || { ...EMPTY_PLAN, order: plans.length };
    setEditing({ ...p, features: p.features || [] });
  };

  const toggleFeature = (featureName) => {
    setEditing(e => {
      const current = e.features || [];
      const exists = current.includes(featureName);
      return { ...e, features: exists ? current.filter(f => f !== featureName) : [...current, featureName] };
    });
  };

  const save = async () => {
    const data = { ...editing, features: editing.features || [], price: Number(editing.price) || 0, order: Number(editing.order) || 0 };
    delete data.id;
    delete data.created_date;
    delete data.updated_date;
    delete data.created_by;

    if (editing.id) {
      await base44.entities.PricingPlan.update(editing.id, data);
      toast({ title: 'המסלול עודכן' });
    } else {
      await base44.entities.PricingPlan.create(data);
      toast({ title: 'המסלול נוצר' });
    }
    setEditing(null);
    load();
  };

  const remove = async (id) => {
    if (!confirm('למחוק את המסלול?')) return;
    await base44.entities.PricingPlan.delete(id);
    toast({ title: 'המסלול נמחק' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">ניהול מחירונים</h1>
          <p className="text-sm text-muted-foreground mt-1">המחירונים מוצגים בדף הבית ומחוברים לתשלום בפייפאל</p>
        </div>
        <Button onClick={() => openEdit(null)}>
          <Plus className="w-4 h-4 ml-2" /> הוסף מסלול
        </Button>
      </div>

      {loading ? (
        <p className="text-muted-foreground">טוען...</p>
      ) : plans.length === 0 ? (
        <div className="border-2 border-dashed border-border rounded-xl p-12 text-center">
          <p className="text-muted-foreground mb-4">אין עדיין מסלולים</p>
          <Button onClick={() => openEdit(null)}><Plus className="w-4 h-4 ml-2" /> צור מסלול ראשון</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {plans.map(plan => {
            const Icon = ICONS[plan.icon] || Zap;
            return (
              <div key={plan.id} className="bg-card border border-border rounded-xl p-5 relative" style={{ borderColor: plan.popular ? plan.color : undefined }}>
                {plan.popular && (
                  <span className="absolute -top-2 right-4 text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ background: plan.color }}>
                    פופולרי
                  </span>
                )}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${plan.color}18`, border: `1px solid ${plan.color}40` }}>
                      <Icon size={18} color={plan.color} />
                    </div>
                    <div>
                      <h3 className="font-bold">{plan.name}</h3>
                      <p className="text-xs text-muted-foreground">{plan.description}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(plan)} className="p-1.5 hover:bg-muted rounded-lg"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => remove(plan.id)} className="p-1.5 hover:bg-red-50 text-red-500 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-2xl font-extrabold">
                    {plan.currency === 'USD' ? '$' : plan.currency === 'EUR' ? '€' : '₪'}{plan.price}
                  </span>
                  <span className="text-xs text-muted-foreground">/ {plan.period}</span>
                </div>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {(plan.features || []).slice(0, 4).map((f, i) => <li key={i}>• {f}</li>)}
                  {(plan.features || []).length > 4 && <li className="text-xs">+ עוד {plan.features.length - 4}</li>}
                </ul>
                {!plan.is_active && <p className="text-xs text-amber-600 mt-2 font-semibold">לא פעיל (מוסתר מהדף)</p>}
              </div>
            );
          })}
        </div>
      )}

      {/* Edit dialog */}
      <Dialog open={!!editing} onOpenChange={(v) => !v && setEditing(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir="rtl">
          <DialogHeader>
            <DialogTitle>{editing?.id ? 'עריכת מסלול' : 'מסלול חדש'}</DialogTitle>
          </DialogHeader>
          {editing && (
            <div className="grid gap-4 py-2">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>שם המסלול</Label>
                  <Input value={editing.name} onChange={e => setEditing({ ...editing, name: e.target.value })} />
                </div>
                <div>
                  <Label>תיאור</Label>
                  <Input value={editing.description || ''} onChange={e => setEditing({ ...editing, description: e.target.value })} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <Label>מחיר</Label>
                  <Input type="number" value={editing.price} onChange={e => setEditing({ ...editing, price: e.target.value })} />
                </div>
                <div>
                  <Label>מטבע</Label>
                  <Select value={editing.currency} onValueChange={v => setEditing({ ...editing, currency: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {CURRENCIES.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>תקופה</Label>
                  <Input value={editing.period} onChange={e => setEditing({ ...editing, period: e.target.value })} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <Label>אייקון</Label>
                  <Select value={editing.icon} onValueChange={v => setEditing({ ...editing, icon: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {ICON_OPTIONS.map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>צבע</Label>
                  <div className="flex gap-2 items-center">
                    <input type="color" value={editing.color} onChange={e => setEditing({ ...editing, color: e.target.value })} className="w-10 h-10 rounded border" />
                    <Input value={editing.color} onChange={e => setEditing({ ...editing, color: e.target.value })} className="font-mono text-xs" />
                  </div>
                </div>
                <div>
                  <Label>סדר תצוגה</Label>
                  <Input type="number" value={editing.order} onChange={e => setEditing({ ...editing, order: e.target.value })} />
                </div>
              </div>

              <div>
                <Label>טקסט כפתור CTA</Label>
                <Input value={editing.cta_text} onChange={e => setEditing({ ...editing, cta_text: e.target.value })} />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label>פיצ'רים הכלולים במסלול</Label>
                  <a href="/feature-manager" className="text-xs text-primary hover:underline">ניהול פיצ'רים →</a>
                </div>
                {allFeatures.length === 0 ? (
                  <div className="border border-dashed border-border rounded-lg p-4 text-center text-sm text-muted-foreground">
                    אין עדיין פיצ'רים. <a href="/feature-manager" className="text-primary hover:underline">צור פיצ'רים תחילה</a>
                  </div>
                ) : (
                  <div className="border border-border rounded-lg max-h-64 overflow-y-auto divide-y divide-border">
                    {allFeatures.map(f => {
                      const checked = (editing.features || []).includes(f.name);
                      return (
                        <label key={f.id} className="flex items-start gap-3 p-3 hover:bg-muted/40 cursor-pointer">
                          <Checkbox checked={checked} onCheckedChange={() => toggleFeature(f.name)} className="mt-0.5" />
                          <div className="flex-1">
                            <div className="text-sm font-medium">{f.name}</div>
                            {f.description && <div className="text-xs text-muted-foreground">{f.description}</div>}
                          </div>
                        </label>
                      );
                    })}
                  </div>
                )}
                <p className="text-xs text-muted-foreground mt-1">{(editing.features || []).length} פיצ'רים נבחרו</p>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Switch checked={editing.popular} onCheckedChange={v => setEditing({ ...editing, popular: v })} />
                  <Label>מסלול פופולרי</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={editing.is_active} onCheckedChange={v => setEditing({ ...editing, is_active: v })} />
                  <Label>פעיל</Label>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditing(null)}>ביטול</Button>
            <Button onClick={save}>שמור</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
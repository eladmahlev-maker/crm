import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, X, Upload, Package, GripVertical } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const STATUS_LABELS = { active: 'פעיל', inactive: 'לא פעיל', out_of_stock: 'אזל המלאי' };

const EMPTY = {
  name: '', description: '', price: '', original_price: '',
  image: '', images: [], category: '', badge: '', stock: '', sku: '', status: 'active', weight: '',
  variants: [], bundles: [], checkout_settings: {}
};

export default function ProductFormDialog({ open, onClose, editing, onSaved }) {
  const [form, setForm] = useState(() => editing ? { ...EMPTY, ...editing } : { ...EMPTY });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  // sync when editing changes
  useState(() => { setForm(editing ? { ...EMPTY, ...editing } : { ...EMPTY }); }, [editing]);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const uploadImage = async (e, isExtra = false) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    if (isExtra) {
      set('images', [...(form.images || []), file_url]);
    } else {
      set('image', file_url);
    }
    setUploading(false);
  };

  const removeExtraImage = (idx) => set('images', (form.images || []).filter((_, i) => i !== idx));

  // Variants
  const addVariant = () => set('variants', [...(form.variants || []), { name: '', options: [] }]);
  const updateVariant = (i, key, val) => {
    const v = [...(form.variants || [])];
    v[i] = { ...v[i], [key]: val };
    set('variants', v);
  };
  const removeVariant = (i) => set('variants', (form.variants || []).filter((_, idx) => idx !== i));
  const updateVariantOptions = (i, raw) => {
    updateVariant(i, 'options', raw.split(',').map(s => s.trim()).filter(Boolean));
  };

  // Bundles
  const addBundle = () => set('bundles', [...(form.bundles || []), { qty: 2, price: '', label: '', badge: '' }]);
  const updateBundle = (i, key, val) => {
    const b = [...(form.bundles || [])];
    b[i] = { ...b[i], [key]: val };
    set('bundles', b);
  };
  const removeBundle = (i) => set('bundles', (form.bundles || []).filter((_, idx) => idx !== i));

  // Checkout settings
  const cs = form.checkout_settings || {};
  const setCS = (key, val) => set('checkout_settings', { ...cs, [key]: val });

  const save = async () => {
    if (!form.name || form.price === '') return;
    setSaving(true);
    const payload = {
      ...form,
      price: parseFloat(form.price) || 0,
      original_price: form.original_price ? parseFloat(form.original_price) : undefined,
      stock: form.stock !== '' ? parseInt(form.stock) : undefined,
      weight: form.weight ? parseFloat(form.weight) : undefined,
      bundles: (form.bundles || []).map(b => ({ ...b, qty: parseInt(b.qty) || 2, price: parseFloat(b.price) || 0 })),
    };
    if (editing) {
      await base44.entities.Product.update(editing.id, payload);
      toast({ title: 'מוצר עודכן' });
    } else {
      await base44.entities.Product.create(payload);
      toast({ title: 'מוצר נוצר' });
    }
    setSaving(false);
    onSaved();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir="rtl">
        <DialogHeader>
          <DialogTitle>{editing ? 'עריכת מוצר' : 'מוצר חדש'}</DialogTitle>
        </DialogHeader>
        <Tabs defaultValue="basic">
          <TabsList className="w-full grid grid-cols-4 mb-4">
            <TabsTrigger value="basic">פרטים</TabsTrigger>
            <TabsTrigger value="images">תמונות</TabsTrigger>
            <TabsTrigger value="variants">וריאציות & חבילות</TabsTrigger>
            <TabsTrigger value="checkout">צ'קאאוט</TabsTrigger>
          </TabsList>

          {/* ─── BASIC ─── */}
          <TabsContent value="basic" className="space-y-4">
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">שם המוצר *</Label>
              <Input value={form.name} onChange={e => set('name', e.target.value)} />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">תיאור</Label>
              <Textarea value={form.description} onChange={e => set('description', e.target.value)} className="resize-none h-20 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">מחיר ₪ *</Label>
                <Input type="number" value={form.price} onChange={e => set('price', e.target.value)} />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">מחיר מקורי ₪</Label>
                <Input type="number" value={form.original_price} onChange={e => set('original_price', e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">מלאי</Label>
                <Input type="number" value={form.stock} onChange={e => set('stock', e.target.value)} placeholder="ריק = ללא מעקב" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">מקט (SKU)</Label>
                <Input value={form.sku} onChange={e => set('sku', e.target.value)} dir="ltr" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">קטגוריה</Label>
                <Input value={form.category} onChange={e => set('category', e.target.value)} />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">תג</Label>
                <Input value={form.badge} onChange={e => set('badge', e.target.value)} placeholder="מבצע, חדש..." />
              </div>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">סטטוס</Label>
              <div className="flex gap-2">
                {Object.entries(STATUS_LABELS).map(([v, l]) => (
                  <button key={v} onClick={() => set('status', v)}
                    className={`flex-1 py-1.5 rounded-lg border text-xs font-semibold transition-all ${form.status === v ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground'}`}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* ─── IMAGES ─── */}
          <TabsContent value="images" className="space-y-4">
            <div>
              <Label className="text-xs text-muted-foreground mb-2 block">תמונה ראשית</Label>
              <div className="flex gap-3 items-start">
                <div className="w-24 h-24 rounded-xl border-2 border-dashed border-border flex items-center justify-center overflow-hidden bg-muted shrink-0">
                  {form.image ? <img src={form.image} alt="" className="w-full h-full object-cover" /> : <Package className="w-8 h-8 text-muted-foreground/40" />}
                </div>
                <div className="flex-1 space-y-2">
                  <label className="cursor-pointer">
                    <div className="h-8 px-3 text-xs flex items-center gap-1.5 rounded-lg border border-border hover:bg-muted transition-colors w-fit">
                      <Upload className="w-3 h-3" />{uploading ? 'מעלה...' : 'העלה תמונה'}
                    </div>
                    <input type="file" accept="image/*" className="hidden" onChange={e => uploadImage(e, false)} disabled={uploading} />
                  </label>
                  <Input value={form.image} onChange={e => set('image', e.target.value)} placeholder="או הדבק URL..." className="h-7 text-xs" dir="ltr" />
                </div>
              </div>
            </div>

            <div>
              <Label className="text-xs text-muted-foreground mb-2 block">תמונות נוספות</Label>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {(form.images || []).map((img, idx) => (
                  <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-border group">
                    <img src={img} alt="" className="w-full h-full object-cover" />
                    <button onClick={() => removeExtraImage(idx)}
                      className="absolute top-1 right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <X className="w-3 h-3 text-white" />
                    </button>
                  </div>
                ))}
                <label className="aspect-square rounded-xl border-2 border-dashed border-border flex flex-col items-center justify-center cursor-pointer hover:bg-muted transition-colors">
                  <Plus className="w-5 h-5 text-muted-foreground/50" />
                  <span className="text-[10px] text-muted-foreground mt-1">הוסף</span>
                  <input type="file" accept="image/*" className="hidden" onChange={e => uploadImage(e, true)} disabled={uploading} />
                </label>
              </div>
            </div>
          </TabsContent>

          {/* ─── VARIANTS & BUNDLES ─── */}
          <TabsContent value="variants" className="space-y-5">
            {/* Variants */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm font-semibold">וריאציות (גודל, צבע...)</Label>
                <Button size="sm" variant="outline" onClick={addVariant} className="h-7 text-xs gap-1">
                  <Plus className="w-3 h-3" /> הוסף
                </Button>
              </div>
              <div className="space-y-3">
                {(form.variants || []).map((v, i) => (
                  <div key={i} className="border border-border rounded-xl p-3 space-y-2">
                    <div className="flex gap-2 items-center">
                      <Input value={v.name} onChange={e => updateVariant(i, 'name', e.target.value)} placeholder="שם הוריאציה (לדוג׳: גודל)" className="h-8 text-xs flex-1" />
                      <button onClick={() => removeVariant(i)} className="text-red-400 hover:text-red-500"><X className="w-4 h-4" /></button>
                    </div>
                    <div>
                      <Label className="text-[10px] text-muted-foreground">אפשרויות (מופרדות בפסיק)</Label>
                      <Input value={(v.options || []).join(', ')} onChange={e => updateVariantOptions(i, e.target.value)} placeholder="S, M, L, XL" className="h-8 text-xs mt-1" />
                    </div>
                  </div>
                ))}
                {(form.variants || []).length === 0 && (
                  <p className="text-xs text-muted-foreground text-center py-4 border border-dashed border-border rounded-xl">לחץ הוסף כדי להוסיף וריאציה</p>
                )}
              </div>
            </div>

            {/* Bundles */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm font-semibold">חבילות כמות (Bundle Pricing)</Label>
                <Button size="sm" variant="outline" onClick={addBundle} className="h-7 text-xs gap-1">
                  <Plus className="w-3 h-3" /> הוסף
                </Button>
              </div>
              <p className="text-[10px] text-muted-foreground mb-3">למשל: 1 יחידה ב-₪99, 2 יחידות ב-₪179, 3 יחידות ב-₪249</p>
              <div className="space-y-3">
                {(form.bundles || []).map((b, i) => (
                  <div key={i} className="border border-border rounded-xl p-3">
                    <div className="flex gap-2 items-center mb-2">
                      <span className="text-xs font-bold text-muted-foreground w-16 shrink-0">חבילה {i + 1}</span>
                      <button onClick={() => removeBundle(i)} className="mr-auto text-red-400 hover:text-red-500"><X className="w-3.5 h-3.5" /></button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <Label className="text-[10px] text-muted-foreground">כמות יחידות</Label>
                        <Input type="number" value={b.qty} onChange={e => updateBundle(i, 'qty', e.target.value)} className="h-8 text-xs mt-0.5" />
                      </div>
                      <div>
                        <Label className="text-[10px] text-muted-foreground">מחיר לחבילה ₪</Label>
                        <Input type="number" value={b.price} onChange={e => updateBundle(i, 'price', e.target.value)} className="h-8 text-xs mt-0.5" />
                      </div>
                      <div>
                        <Label className="text-[10px] text-muted-foreground">תווית (לדוג׳: הכי משתלם)</Label>
                        <Input value={b.label} onChange={e => updateBundle(i, 'label', e.target.value)} className="h-8 text-xs mt-0.5" />
                      </div>
                      <div>
                        <Label className="text-[10px] text-muted-foreground">תג (לדוג׳: חסוך 20%)</Label>
                        <Input value={b.badge} onChange={e => updateBundle(i, 'badge', e.target.value)} className="h-8 text-xs mt-0.5" />
                      </div>
                    </div>
                  </div>
                ))}
                {(form.bundles || []).length === 0 && (
                  <p className="text-xs text-muted-foreground text-center py-4 border border-dashed border-border rounded-xl">לחץ הוסף כדי להוסיף חבילת כמות</p>
                )}
              </div>
            </div>
          </TabsContent>

          {/* ─── CHECKOUT ─── */}
          <TabsContent value="checkout" className="space-y-5">
            {/* Order Bump */}
            <div className="border border-border rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-semibold">Order Bump 🛒</Label>
                  <p className="text-[10px] text-muted-foreground mt-0.5">הצעה קטנה בתחתית טופס ה-checkout</p>
                </div>
                <button onClick={() => setCS('bump_enabled', !cs.bump_enabled)}
                  className={`w-10 h-5 rounded-full transition-colors relative ${cs.bump_enabled ? 'bg-primary' : 'bg-muted'}`}>
                  <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform shadow ${cs.bump_enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </button>
              </div>
              {cs.bump_enabled && (
                <div className="space-y-2 border-t border-border pt-3">
                  <Input value={cs.bump_title || ''} onChange={e => setCS('bump_title', e.target.value)} placeholder="כותרת ה-Bump (לדוג׳: הוסף ביטוח למשלוח)" className="text-sm h-8" />
                  <Input value={cs.bump_description || ''} onChange={e => setCS('bump_description', e.target.value)} placeholder="תיאור קצר" className="text-sm h-8" />
                  <Input type="number" value={cs.bump_price || ''} onChange={e => setCS('bump_price', e.target.value)} placeholder="מחיר ₪" className="text-sm h-8" />
                </div>
              )}
            </div>

            {/* Upsell */}
            <div className="border border-border rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-semibold">Upsell לאחר ההזמנה ⬆️</Label>
                  <p className="text-[10px] text-muted-foreground mt-0.5">הצעה שמוצגת לאחר הגשת ההזמנה</p>
                </div>
                <button onClick={() => setCS('upsell_enabled', !cs.upsell_enabled)}
                  className={`w-10 h-5 rounded-full transition-colors relative ${cs.upsell_enabled ? 'bg-primary' : 'bg-muted'}`}>
                  <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform shadow ${cs.upsell_enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </button>
              </div>
              {cs.upsell_enabled && (
                <div className="space-y-2 border-t border-border pt-3">
                  <Input value={cs.upsell_title || ''} onChange={e => setCS('upsell_title', e.target.value)} placeholder="כותרת Upsell (לדוג׳: שדרג ל-Premium)" className="text-sm h-8" />
                  <Input value={cs.upsell_description || ''} onChange={e => setCS('upsell_description', e.target.value)} placeholder="תיאור" className="text-sm h-8" />
                  <Input type="number" value={cs.upsell_price || ''} onChange={e => setCS('upsell_price', e.target.value)} placeholder="מחיר ₪" className="text-sm h-8" />
                  <Input value={cs.upsell_image || ''} onChange={e => setCS('upsell_image', e.target.value)} placeholder="URL תמונה" className="text-sm h-8" dir="ltr" />
                </div>
              )}
            </div>

            {/* Urgency */}
            <div className="border border-border rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-semibold">מד דחיפות ⏱️</Label>
                  <p className="text-[10px] text-muted-foreground mt-0.5">טיימר ספירה לאחור בצ'קאאוט</p>
                </div>
                <button onClick={() => setCS('urgency_enabled', !cs.urgency_enabled)}
                  className={`w-10 h-5 rounded-full transition-colors relative ${cs.urgency_enabled ? 'bg-primary' : 'bg-muted'}`}>
                  <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform shadow ${cs.urgency_enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </button>
              </div>
              {cs.urgency_enabled && (
                <div className="border-t border-border pt-3">
                  <Label className="text-[10px] text-muted-foreground">דקות לטיימר</Label>
                  <Input type="number" value={cs.urgency_minutes || 15} onChange={e => setCS('urgency_minutes', parseInt(e.target.value))} className="text-sm h-8 mt-1 w-32" />
                </div>
              )}
            </div>

            {/* Cart Abandonment */}
            <div className="border border-border rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-semibold">אוטומציית נטישת עגלה 📧</Label>
                  <p className="text-[10px] text-muted-foreground mt-0.5">שמור פרטי לקוחות שלא סיימו רכישה ושלח תזכורת</p>
                </div>
                <button onClick={() => setCS('abandonment_tracking', !cs.abandonment_tracking)}
                  className={`w-10 h-5 rounded-full transition-colors relative ${cs.abandonment_tracking ? 'bg-primary' : 'bg-muted'}`}>
                  <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform shadow ${cs.abandonment_tracking ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </button>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex gap-2 pt-2 border-t border-border mt-2">
          <Button onClick={save} disabled={saving || !form.name || form.price === ''} className="flex-1" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            {saving ? 'שומר...' : editing ? 'עדכן מוצר' : 'צור מוצר'}
          </Button>
          <Button variant="outline" onClick={onClose}>ביטול</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Search, Edit, Trash2, Package, Tag, AlertTriangle, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/components/ui/use-toast';

const STATUS_LABELS = { active: 'פעיל', inactive: 'לא פעיל', out_of_stock: 'אזל המלאי' };
const STATUS_COLORS = {
  active: 'bg-green-100 text-green-700',
  inactive: 'bg-gray-100 text-gray-500',
  out_of_stock: 'bg-red-100 text-red-600',
};

const EMPTY_PRODUCT = {
  name: '', description: '', price: '', original_price: '',
  image: '', category: '', badge: '', stock: '', sku: '', status: 'active', weight: '',
};

export default function Store() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const { toast } = useToast();

  const load = async () => {
    const data = await base44.entities.Product.list('-created_date', 200);
    setProducts(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openNew = () => {
    setEditing(null);
    setForm(EMPTY_PRODUCT);
    setDialogOpen(true);
  };

  const openEdit = (p) => {
    setEditing(p);
    setForm({ ...EMPTY_PRODUCT, ...p });
    setDialogOpen(true);
  };

  const save = async () => {
    if (!form.name || form.price === '') return;
    setSaving(true);
    const payload = {
      ...form,
      price: parseFloat(form.price) || 0,
      original_price: form.original_price ? parseFloat(form.original_price) : undefined,
      stock: form.stock !== '' ? parseInt(form.stock) : undefined,
      weight: form.weight ? parseFloat(form.weight) : undefined,
    };
    if (editing) {
      await base44.entities.Product.update(editing.id, payload);
      toast({ title: 'מוצר עודכן' });
    } else {
      await base44.entities.Product.create(payload);
      toast({ title: 'מוצר נוצר' });
    }
    setSaving(false);
    setDialogOpen(false);
    load();
  };

  const remove = async (id) => {
    if (!confirm('למחוק מוצר זה?')) return;
    await base44.entities.Product.delete(id);
    load();
  };

  const uploadImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    setForm(f => ({ ...f, image: file_url }));
    setUploadingImage(false);
  };

  const categories = ['all', ...new Set(products.filter(p => p.category).map(p => p.category))];

  const filtered = products.filter(p => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || (p.sku || '').includes(search);
    const matchCat = filterCategory === 'all' || p.category === filterCategory;
    return matchSearch && matchCat;
  });

  const totalValue = products.reduce((s, p) => s + (p.price || 0) * (p.stock || 0), 0);
  const lowStock = products.filter(p => p.stock !== undefined && p.stock !== null && p.stock <= 5 && p.stock > 0).length;
  const outOfStock = products.filter(p => p.stock === 0).length;

  return (
    <div className="p-6 max-w-6xl mx-auto" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">ניהול חנות</h1>
          <p className="text-muted-foreground text-sm mt-0.5">נהל מוצרים, מחירים ומלאי</p>
        </div>
        <Button onClick={openNew} style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }} className="gap-2">
          <Plus className="w-4 h-4" /> מוצר חדש
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'סה"כ מוצרים', value: products.length, icon: Package, color: 'text-indigo-500' },
          { label: 'שווי מלאי', value: `₪${totalValue.toLocaleString()}`, icon: Tag, color: 'text-green-500' },
          { label: 'מלאי נמוך', value: lowStock, icon: AlertTriangle, color: 'text-amber-500' },
          { label: 'אזל המלאי', value: outOfStock, icon: AlertTriangle, color: 'text-red-500' },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center">
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-4 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="חיפוש לפי שם או מקט..." className="pr-9" />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${filterCategory === cat ? 'bg-primary text-white border-primary' : 'border-border text-muted-foreground hover:border-muted-foreground bg-card'}`}
            >
              {cat === 'all' ? 'הכל' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="text-center py-16 text-muted-foreground">טוען מוצרים...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-border rounded-2xl">
          <Package className="w-14 h-14 mx-auto mb-3 text-muted-foreground/30" />
          <p className="font-semibold text-foreground mb-1">אין מוצרים</p>
          <p className="text-sm text-muted-foreground mb-4">הוסף את המוצר הראשון לחנות</p>
          <Button onClick={openNew} style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            <Plus className="w-4 h-4 ml-1" /> מוצר חדש
          </Button>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 border-b border-border">
              <tr>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">מוצר</th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">קטגוריה</th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">מחיר</th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">מלאי</th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">סטטוס</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => (
                <tr key={p.id} className={`border-b border-border last:border-0 hover:bg-muted/20 transition-colors ${i % 2 === 0 ? '' : 'bg-muted/10'}`}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {p.image ? (
                        <img src={p.image} alt="" className="w-10 h-10 rounded-lg object-cover border border-border" />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-lg">📦</div>
                      )}
                      <div>
                        <p className="font-semibold text-foreground">{p.name}</p>
                        {p.sku && <p className="text-xs text-muted-foreground">מקט: {p.sku}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">{p.category || '—'}</td>
                  <td className="px-4 py-3">
                    <div>
                      <span className="font-bold text-foreground">₪{p.price}</span>
                      {p.original_price > 0 && (
                        <span className="text-xs text-muted-foreground line-through mr-1">₪{p.original_price}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {p.stock === 0 ? (
                      <span className="text-xs font-bold text-red-500">אזל</span>
                    ) : p.stock <= 5 && p.stock > 0 ? (
                      <span className="text-xs font-bold text-amber-500">{p.stock} ⚠️</span>
                    ) : (
                      <span className="text-xs text-muted-foreground">{p.stock ?? '—'}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${STATUS_COLORS[p.status] || STATUS_COLORS.active}`}>
                      {STATUS_LABELS[p.status] || p.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 justify-end">
                      <Button size="sm" variant="ghost" onClick={() => openEdit(p)} className="h-7 w-7 p-0">
                        <Edit className="w-3.5 h-3.5" />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => remove(p.id)} className="h-7 w-7 p-0 text-red-500 hover:text-red-400">
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto" dir="rtl">
          <DialogHeader>
            <DialogTitle>{editing ? 'עריכת מוצר' : 'מוצר חדש'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            {/* Image */}
            <div className="flex gap-3 items-start">
              <div className="w-20 h-20 rounded-xl border-2 border-dashed border-border flex items-center justify-center overflow-hidden bg-muted shrink-0">
                {form.image ? <img src={form.image} alt="" className="w-full h-full object-cover" /> : <Package className="w-7 h-7 text-muted-foreground/40" />}
              </div>
              <div className="flex-1">
                <Label className="text-xs text-muted-foreground mb-1 block">תמונת מוצר</Label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <div className="h-8 px-3 text-xs flex items-center gap-1.5 rounded-lg border border-border hover:bg-muted transition-colors">
                    <Upload className="w-3 h-3" />{uploadingImage ? 'מעלה...' : 'העלה תמונה'}
                  </div>
                  <input type="file" accept="image/*" className="hidden" onChange={uploadImage} disabled={uploadingImage} />
                </label>
                <Input value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} placeholder="או הדבק URL..." className="h-7 text-xs mt-1.5" dir="ltr" />
              </div>
            </div>

            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">שם המוצר *</Label>
              <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="h-9" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">תיאור</Label>
              <Textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="resize-none h-16 text-sm" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">מחיר ₪ *</Label>
                <Input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} className="h-9" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">מחיר מקורי ₪ (חציה)</Label>
                <Input type="number" value={form.original_price} onChange={e => setForm(f => ({ ...f, original_price: e.target.value }))} className="h-9" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">מלאי (יחידות)</Label>
                <Input type="number" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} placeholder="ריק = ללא מעקב" className="h-9" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">מקט (SKU)</Label>
                <Input value={form.sku} onChange={e => setForm(f => ({ ...f, sku: e.target.value }))} className="h-9" dir="ltr" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">קטגוריה</Label>
                <Input value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} placeholder="ביגוד, אלקטרוניקה..." className="h-9" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">תג (badge)</Label>
                <Input value={form.badge} onChange={e => setForm(f => ({ ...f, badge: e.target.value }))} placeholder="מבצע, חדש..." className="h-9" />
              </div>
            </div>

            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">סטטוס</Label>
              <div className="flex gap-2">
                {Object.entries(STATUS_LABELS).map(([v, l]) => (
                  <button
                    key={v}
                    onClick={() => setForm(f => ({ ...f, status: v }))}
                    className={`flex-1 py-1.5 rounded-lg border text-xs font-semibold transition-all ${form.status === v ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:border-muted-foreground'}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button onClick={save} disabled={saving || !form.name || form.price === ''} className="flex-1" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                {saving ? 'שומר...' : editing ? 'עדכן מוצר' : 'צור מוצר'}
              </Button>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>ביטול</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
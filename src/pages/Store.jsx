import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Search, Edit, Trash2, Package, Tag, AlertTriangle, ShoppingCart, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ProductFormDialog from '@/components/store/ProductFormDialog';

const STATUS_LABELS = { active: 'פעיל', inactive: 'לא פעיל', out_of_stock: 'אזל המלאי' };
const STATUS_COLORS = {
  active: 'bg-green-100 text-green-700',
  inactive: 'bg-gray-100 text-gray-500',
  out_of_stock: 'bg-red-100 text-red-600',
};

export default function Store() {
  const [products, setProducts] = useState([]);
  const [abandonments, setAbandonments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [activeTab, setActiveTab] = useState('products'); // products | automations

  const load = async () => {
    const [prods, aband] = await Promise.all([
      base44.entities.Product.list('-created_date', 200),
      base44.entities.CartAbandonment.list('-created_date', 100).catch(() => []),
    ]);
    setProducts(prods);
    setAbandonments(aband);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setDialogOpen(true); };
  const openEdit = (p) => { setEditing(p); setDialogOpen(true); };
  const remove = async (id) => {
    if (!confirm('למחוק מוצר זה?')) return;
    await base44.entities.Product.delete(id);
    load();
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
  const pendingAbandonments = abandonments.filter(c => !c.recovered && !c.reminder_sent).length;

  return (
    <div className="p-6 max-w-6xl mx-auto" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">ניהול חנות</h1>
          <p className="text-muted-foreground text-sm mt-0.5">מוצרים, מלאי, וריאציות, חבילות ואוטומציות</p>
        </div>
        <Button onClick={openNew} style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }} className="gap-2">
          <Plus className="w-4 h-4" /> מוצר חדש
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        {[
          { label: 'סה"כ מוצרים', value: products.length, icon: Package, color: 'text-indigo-500' },
          { label: 'שווי מלאי', value: `₪${totalValue.toLocaleString()}`, icon: Tag, color: 'text-green-500' },
          { label: 'מלאי נמוך', value: lowStock, icon: AlertTriangle, color: 'text-amber-500' },
          { label: 'אזל המלאי', value: outOfStock, icon: AlertTriangle, color: 'text-red-500' },
          { label: 'עגלות נטושות', value: pendingAbandonments, icon: ShoppingCart, color: 'text-purple-500' },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center shrink-0">
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">{s.value}</p>
              <p className="text-[11px] text-muted-foreground">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-border mb-5">
        {[
          { id: 'products', label: '📦 מוצרים' },
          { id: 'automations', label: '⚡ אוטומציות' },
          { id: 'abandonments', label: `🛒 עגלות נטושות${pendingAbandonments > 0 ? ` (${pendingAbandonments})` : ''}` },
        ].map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${activeTab === t.id ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Products Tab */}
      {activeTab === 'products' && (
        <>
          <div className="flex gap-3 mb-4 flex-wrap">
            <div className="relative flex-1 min-w-48">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="חיפוש לפי שם או מקט..." className="pr-9" />
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {categories.map(cat => (
                <button key={cat} onClick={() => setFilterCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${filterCategory === cat ? 'bg-primary text-white border-primary' : 'border-border text-muted-foreground hover:border-muted-foreground bg-card'}`}>
                  {cat === 'all' ? 'הכל' : cat}
                </button>
              ))}
            </div>
          </div>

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
                    <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">וריאציות/חבילות</th>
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
                            {(p.images || []).length > 0 && <p className="text-xs text-primary">{(p.images || []).length + 1} תמונות</p>}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground text-xs">{p.category || '—'}</td>
                      <td className="px-4 py-3">
                        <span className="font-bold text-foreground">₪{p.price}</span>
                        {p.original_price > 0 && <span className="text-xs text-muted-foreground line-through mr-1">₪{p.original_price}</span>}
                      </td>
                      <td className="px-4 py-3">
                        {p.stock === 0 ? <span className="text-xs font-bold text-red-500">אזל</span>
                          : p.stock <= 5 && p.stock > 0 ? <span className="text-xs font-bold text-amber-500">{p.stock} ⚠️</span>
                          : <span className="text-xs text-muted-foreground">{p.stock ?? '—'}</span>}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1 flex-wrap">
                          {(p.variants || []).length > 0 && <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-600 text-[10px] font-bold">{(p.variants || []).length} וריאציות</span>}
                          {(p.bundles || []).length > 0 && <span className="px-1.5 py-0.5 rounded bg-purple-50 text-purple-600 text-[10px] font-bold">{(p.bundles || []).length} חבילות</span>}
                          {p.checkout_settings?.bump_enabled && <span className="px-1.5 py-0.5 rounded bg-green-50 text-green-600 text-[10px] font-bold">Bump</span>}
                          {p.checkout_settings?.upsell_enabled && <span className="px-1.5 py-0.5 rounded bg-orange-50 text-orange-600 text-[10px] font-bold">Upsell</span>}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${STATUS_COLORS[p.status] || STATUS_COLORS.active}`}>
                          {STATUS_LABELS[p.status] || p.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1 justify-end">
                          <Button size="sm" variant="ghost" onClick={() => openEdit(p)} className="h-7 w-7 p-0"><Edit className="w-3.5 h-3.5" /></Button>
                          <Button size="sm" variant="ghost" onClick={() => remove(p.id)} className="h-7 w-7 p-0 text-red-500 hover:text-red-400"><Trash2 className="w-3.5 h-3.5" /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {/* Automations Tab */}
      {activeTab === 'automations' && (
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-xl">🛒</div>
              <div>
                <h3 className="font-bold text-foreground">אוטומציית נטישת עגלה</h3>
                <p className="text-xs text-muted-foreground">שולחת מייל תזכורת ללקוחות שלא סיימו רכישה לאחר שעה</p>
              </div>
              <span className="mr-auto px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-bold">פעיל</span>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="bg-muted/40 rounded-xl p-3 text-center">
                <p className="text-xl font-bold text-foreground">{abandonments.length}</p>
                <p className="text-xs text-muted-foreground">סה"כ עגלות שנשמרו</p>
              </div>
              <div className="bg-muted/40 rounded-xl p-3 text-center">
                <p className="text-xl font-bold text-amber-500">{pendingAbandonments}</p>
                <p className="text-xs text-muted-foreground">ממתינות לתזכורת</p>
              </div>
              <div className="bg-muted/40 rounded-xl p-3 text-center">
                <p className="text-xl font-bold text-green-500">{abandonments.filter(c => c.recovered).length}</p>
                <p className="text-xs text-muted-foreground">הוחזרו לרכישה</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3 border-t border-border pt-3">
              💡 הגדר את האוטומציה בדאשבורד → קוד → פונקציות → cartAbandonmentReminder, ולאחר מכן צור אוטומציה מתוזמנת שתריץ אותה כל שעה.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-xl">📦</div>
              <div>
                <h3 className="font-bold text-foreground">התראת מלאי נמוך</h3>
                <p className="text-xs text-muted-foreground">שולחת מייל כאשר מלאי מוצר יורד מתחת ל-5 יחידות</p>
              </div>
              <span className="mr-auto px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-xs font-bold">מוכן להגדרה</span>
            </div>
            <p className="text-xs text-muted-foreground">
              💡 צור אוטומציית Entity על ישות Product, סוג אירוע: עדכון, עם תנאי: stock קטן מ-5.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-xl">✉️</div>
              <div>
                <h3 className="font-bold text-foreground">אישור הזמנה אוטומטי</h3>
                <p className="text-xs text-muted-foreground">שולח מייל אישור לכל לקוח שביצע הזמנה</p>
              </div>
              <span className="mr-auto px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">מוכן להגדרה</span>
            </div>
            <p className="text-xs text-muted-foreground">
              💡 צור אוטומציית Entity על ישות Lead, סוג אירוע: יצירה, עם תנאי: source = website.
            </p>
          </div>
        </div>
      )}

      {/* Abandonments Tab */}
      {activeTab === 'abandonments' && (
        <div>
          {abandonments.length === 0 ? (
            <div className="text-center py-16 border-2 border-dashed border-border rounded-2xl">
              <ShoppingCart className="w-12 h-12 mx-auto mb-3 text-muted-foreground/30" />
              <p className="font-semibold text-foreground">אין עגלות נטושות עדיין</p>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/40 border-b border-border">
                  <tr>
                    <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">לקוח</th>
                    <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">פריטים</th>
                    <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">סכום</th>
                    <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">סטטוס</th>
                    <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">תאריך</th>
                  </tr>
                </thead>
                <tbody>
                  {abandonments.map((c, i) => (
                    <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted/20">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-foreground text-xs">{c.name || '—'}</p>
                        <p className="text-muted-foreground text-[11px]">{c.email || c.phone || '—'}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{(c.cart_items || []).length} פריטים</td>
                      <td className="px-4 py-3 font-bold text-foreground text-xs">₪{(c.total || 0).toFixed(2)}</td>
                      <td className="px-4 py-3">
                        {c.recovered ? <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-[10px] font-bold">הוחזר</span>
                          : c.reminder_sent ? <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">נשלחה תזכורת</span>
                          : <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[10px] font-bold">ממתין</span>}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{c.abandoned_at ? new Date(c.abandoned_at).toLocaleDateString('he-IL') : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      <ProductFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        editing={editing}
        onSaved={load}
      />
    </div>
  );
}
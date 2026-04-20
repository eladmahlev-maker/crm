import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Search, Check, Package } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function ProductPickerPanel({ selectedIds = [], onSelect }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    base44.entities.Product.list('-created_date', 200).then(data => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  const toggle = (product) => {
    const isSelected = selectedIds.includes(product.id);
    if (isSelected) {
      onSelect(selectedIds.filter(id => id !== product.id));
    } else {
      onSelect([...selectedIds, product.id]);
    }
  };

  const selectAll = () => onSelect(filtered.map(p => p.id));
  const clearAll = () => onSelect([]);

  const filtered = products.filter(p =>
    !search || p.name.toLowerCase().includes(search.toLowerCase()) || (p.category || '').includes(search)
  );

  if (loading) return <div className="text-center py-8 text-xs text-muted-foreground">טוען מוצרים...</div>;

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
        <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="חפש מוצר..." className="h-8 text-xs pr-8" />
      </div>

      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={selectAll} className="h-6 text-[10px] px-2">בחר הכל</Button>
        <Button size="sm" variant="outline" onClick={clearAll} className="h-6 text-[10px] px-2">נקה</Button>
        <span className="text-[10px] text-muted-foreground self-center mr-auto">{selectedIds.length} נבחרו</span>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-border rounded-xl">
          <Package className="w-8 h-8 mx-auto mb-2 text-muted-foreground/30" />
          <p className="text-xs text-muted-foreground">אין מוצרים במערכת</p>
          <p className="text-[10px] text-muted-foreground mt-1">הוסף מוצרים בדף ניהול חנות</p>
        </div>
      ) : (
        <div className="space-y-1.5 max-h-72 overflow-y-auto">
          {filtered.map(p => {
            const isSelected = selectedIds.includes(p.id);
            return (
              <button
                key={p.id}
                onClick={() => toggle(p)}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-right transition-all border ${isSelected ? 'border-primary bg-primary/10' : 'border-border hover:border-muted-foreground bg-card'}`}
              >
                {p.image ? (
                  <img src={p.image} alt="" className="w-8 h-8 rounded-lg object-cover shrink-0" />
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-sm shrink-0">📦</div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-foreground truncate">{p.name}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-[10px] font-bold text-primary">₪{p.price}</span>
                    {p.category && <span className="text-[10px] text-muted-foreground">· {p.category}</span>}
                    {p.stock === 0 && <span className="text-[10px] text-red-500 font-bold">אזל</span>}
                  </div>
                </div>
                <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all ${isSelected ? 'border-primary bg-primary' : 'border-border'}`}>
                  {isSelected && <Check className="w-3 h-3 text-white" />}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
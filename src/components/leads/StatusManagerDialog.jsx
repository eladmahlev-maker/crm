import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const colorOptions = [
  { value: 'blue', label: 'כחול', class: 'bg-blue-100 text-blue-700 border-blue-200' },
  { value: 'yellow', label: 'צהוב', class: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  { value: 'purple', label: 'סגול', class: 'bg-purple-100 text-purple-700 border-purple-200' },
  { value: 'green', label: 'ירוק', class: 'bg-green-100 text-green-700 border-green-200' },
  { value: 'red', label: 'אדום', class: 'bg-red-100 text-red-700 border-red-200' },
  { value: 'gray', label: 'אפור', class: 'bg-gray-100 text-gray-700 border-gray-200' },
  { value: 'orange', label: 'כתום', class: 'bg-orange-100 text-orange-700 border-orange-200' },
  { value: 'pink', label: 'ורוד', class: 'bg-pink-100 text-pink-700 border-pink-200' },
];

const slugify = (text) => {
  return text.toString().toLowerCase().trim()
    .replace(/\s+/g, '_')
    .replace(/[^\w]+/g, '')
    .substring(0, 30) || `status_${Date.now()}`;
};

export default function StatusManagerDialog({ open, onOpenChange, onChanged }) {
  const [statuses, setStatuses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newColor, setNewColor] = useState('blue');
  const { toast } = useToast();

  const load = async () => {
    setLoading(true);
    const data = await base44.entities.LeadStatus.list('order');
    setStatuses(data);
    setLoading(false);
  };

  useEffect(() => {
    if (open) load();
  }, [open]);

  const addStatus = async () => {
    if (!newLabel.trim()) return;
    const value = slugify(newLabel);
    await base44.entities.LeadStatus.create({
      value,
      label: newLabel.trim(),
      color: newColor,
      order: statuses.length,
    });
    setNewLabel('');
    setNewColor('blue');
    toast({ title: 'הסטטוס נוסף' });
    await load();
    onChanged && onChanged();
  };

  const updateStatus = async (id, patch) => {
    await base44.entities.LeadStatus.update(id, patch);
    await load();
    onChanged && onChanged();
  };

  const deleteStatus = async (id) => {
    await base44.entities.LeadStatus.delete(id);
    toast({ title: 'הסטטוס נמחק' });
    await load();
    onChanged && onChanged();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl" dir="rtl">
        <DialogHeader>
          <DialogTitle>ניהול סטטוסים</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          {/* Existing statuses */}
          <div className="space-y-2 max-h-[300px] overflow-y-auto">
            {loading ? (
              <div className="text-center text-muted-foreground py-4">טוען...</div>
            ) : statuses.length === 0 ? (
              <div className="text-center text-muted-foreground py-6 text-sm">
                אין עדיין סטטוסים מותאמים. הוסף סטטוס ראשון למטה.
              </div>
            ) : (
              statuses.map(s => (
                <div key={s.id} className="flex items-center gap-2 p-2 bg-muted/30 rounded-xl border border-border">
                  <GripVertical className="w-4 h-4 text-muted-foreground" />
                  <Input
                    value={s.label}
                    onChange={e => setStatuses(prev => prev.map(x => x.id === s.id ? { ...x, label: e.target.value } : x))}
                    onBlur={e => updateStatus(s.id, { label: e.target.value })}
                    className="flex-1 h-8"
                  />
                  <select
                    value={s.color || 'blue'}
                    onChange={e => updateStatus(s.id, { color: e.target.value })}
                    className="h-8 px-2 rounded-lg border border-border bg-card text-sm"
                  >
                    {colorOptions.map(c => (
                      <option key={c.value} value={c.value}>{c.label}</option>
                    ))}
                  </select>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${colorOptions.find(c => c.value === (s.color || 'blue'))?.class}`}>
                    {s.label}
                  </span>
                  <Button variant="ghost" size="icon" onClick={() => deleteStatus(s.id)} className="h-8 w-8 text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))
            )}
          </div>

          {/* Add new */}
          <div className="border-t border-border pt-4">
            <Label className="mb-2 block">הוספת סטטוס חדש</Label>
            <div className="flex gap-2">
              <Input
                placeholder="שם הסטטוס (לדוגמה: בשיחה)"
                value={newLabel}
                onChange={e => setNewLabel(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addStatus()}
                className="flex-1"
              />
              <select
                value={newColor}
                onChange={e => setNewColor(e.target.value)}
                className="h-9 px-3 rounded-xl border border-border bg-card text-sm"
              >
                {colorOptions.map(c => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
              <Button onClick={addStatus} className="gradient-primary text-white gap-2">
                <Plus className="w-4 h-4" />
                הוסף
              </Button>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>סגור</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
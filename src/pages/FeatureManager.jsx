import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Plus, Trash2, Edit, Check } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const EMPTY_FEATURE = { name: '', description: '', icon: 'Check', order: 0 };

export default function FeatureManager() {
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const { toast } = useToast();

  const load = async () => {
    setLoading(true);
    const data = await base44.entities.Feature.list('order', 100);
    setFeatures(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openEdit = (feature) => {
    setEditing(feature || { ...EMPTY_FEATURE, order: features.length });
  };

  const save = async () => {
    if (!editing.name?.trim()) {
      toast({ title: 'נדרש שם לפיצ\'ר', variant: 'destructive' });
      return;
    }
    const data = { ...editing, order: Number(editing.order) || 0 };
    delete data.id;
    delete data.created_date;
    delete data.updated_date;
    delete data.created_by;

    if (editing.id) {
      await base44.entities.Feature.update(editing.id, data);
      toast({ title: 'הפיצ\'ר עודכן' });
    } else {
      await base44.entities.Feature.create(data);
      toast({ title: 'הפיצ\'ר נוצר' });
    }
    setEditing(null);
    load();
  };

  const remove = async (id) => {
    if (!confirm('למחוק את הפיצ\'ר? הוא יוסר גם ממסלולים שמשתמשים בו.')) return;
    await base44.entities.Feature.delete(id);
    toast({ title: 'הפיצ\'ר נמחק' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">ניהול פיצ'רים</h1>
          <p className="text-sm text-muted-foreground mt-1">פיצ'רים גלובליים שניתן לשייך למסלולי המחירון</p>
        </div>
        <Button onClick={() => openEdit(null)}>
          <Plus className="w-4 h-4 ml-2" /> הוסף פיצ'ר
        </Button>
      </div>

      {loading ? (
        <p className="text-muted-foreground">טוען...</p>
      ) : features.length === 0 ? (
        <div className="border-2 border-dashed border-border rounded-xl p-12 text-center">
          <Check className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground mb-4">אין עדיין פיצ'רים</p>
          <Button onClick={() => openEdit(null)}><Plus className="w-4 h-4 ml-2" /> צור פיצ'ר ראשון</Button>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-xl divide-y divide-border">
          {features.map(feature => (
            <div key={feature.id} className="flex items-center justify-between p-4 hover:bg-muted/40 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-mono text-xs">
                  {feature.icon || 'Check'}
                </div>
                <div>
                  <h3 className="font-semibold">{feature.name}</h3>
                  {feature.description && <p className="text-xs text-muted-foreground">{feature.description}</p>}
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(feature)} className="p-2 hover:bg-muted rounded-lg">
                  <Edit className="w-4 h-4" />
                </button>
                <button onClick={() => remove(feature.id)} className="p-2 hover:bg-red-50 text-red-500 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={!!editing} onOpenChange={(v) => !v && setEditing(null)}>
        <DialogContent className="max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle>{editing?.id ? 'עריכת פיצ\'ר' : 'פיצ\'ר חדש'}</DialogTitle>
          </DialogHeader>
          {editing && (
            <div className="grid gap-4 py-2">
              <div>
                <Label>שם הפיצ'ר *</Label>
                <Input value={editing.name} onChange={e => setEditing({ ...editing, name: e.target.value })} placeholder="לדוגמה: שליחת אימיילים ללא הגבלה" />
              </div>
              <div>
                <Label>תיאור (אופציונלי)</Label>
                <Textarea rows={2} value={editing.description || ''} onChange={e => setEditing({ ...editing, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>אייקון (Lucide)</Label>
                  <Input value={editing.icon || ''} onChange={e => setEditing({ ...editing, icon: e.target.value })} placeholder="Check" />
                  <p className="text-xs text-muted-foreground mt-1">שם מ-lucide.dev</p>
                </div>
                <div>
                  <Label>סדר תצוגה</Label>
                  <Input type="number" value={editing.order} onChange={e => setEditing({ ...editing, order: e.target.value })} />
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
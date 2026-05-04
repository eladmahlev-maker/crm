import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Mail, Users, Edit, Trash2, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/components/ui/use-toast';
import DeleteConfirmDialog from '@/components/shared/DeleteConfirmDialog';

const COLORS = [
  '#6366f1', '#a855f7', '#ec4899', '#f43f5e',
  '#f97316', '#eab308', '#10b981', '#14b8a6',
  '#06b6d4', '#3b82f6',
];

const EMPTY = { name: '', description: '', color: COLORS[0] };

export default function MailingLists() {
  const [lists, setLists] = useState([]);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ ...EMPTY });
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { toast } = useToast();

  const load = async () => {
    setLoading(true);
    const [l, ld] = await Promise.all([
      base44.entities.MailingList.list('-created_date'),
      base44.entities.Lead.list('-created_date', 1000),
    ]);
    setLists(l);
    setLeads(ld);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openNew = () => {
    setEditing(null);
    setForm({ ...EMPTY });
    setDialogOpen(true);
  };

  const openEdit = (list) => {
    setEditing(list);
    setForm({ name: list.name, description: list.description || '', color: list.color || COLORS[0] });
    setDialogOpen(true);
  };

  const save = async () => {
    if (!form.name.trim()) return;
    setSaving(true);
    if (editing) {
      await base44.entities.MailingList.update(editing.id, form);
      toast({ title: 'הרשימה עודכנה' });
    } else {
      await base44.entities.MailingList.create(form);
      toast({ title: 'הרשימה נוצרה' });
    }
    setSaving(false);
    setDialogOpen(false);
    load();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await base44.entities.MailingList.delete(deleteTarget.id);
    toast({ title: 'הרשימה נמחקה' });
    setDeleteTarget(null);
    load();
  };

  const countLeadsInList = (listId) =>
    leads.filter(l => (l.mailing_list_ids || []).includes(listId)).length;

  const filtered = lists.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    (l.description || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto" dir="rtl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">רשימות תפוצה</h1>
          <p className="text-sm text-muted-foreground mt-1">נהל את רשימות הלידים והנמענים שלך</p>
        </div>
        <Button onClick={openNew} className="gap-2" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
          <Plus className="w-4 h-4" /> רשימה חדשה
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="text-xs text-muted-foreground">סה״כ רשימות</div>
          <div className="text-2xl font-bold text-foreground mt-1">{lists.length}</div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="text-xs text-muted-foreground">סה״כ לידים</div>
          <div className="text-2xl font-bold text-foreground mt-1">{leads.length}</div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="text-xs text-muted-foreground">לידים ברשימות</div>
          <div className="text-2xl font-bold text-foreground mt-1">
            {leads.filter(l => (l.mailing_list_ids || []).length > 0).length}
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="חיפוש רשימה..."
          className="pr-10"
        />
      </div>

      {/* Lists */}
      {loading ? (
        <div className="text-center py-12 text-muted-foreground text-sm">טוען...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 bg-muted/20 rounded-xl border border-dashed border-border">
          <Mail className="w-10 h-10 mx-auto text-muted-foreground/40 mb-3" />
          <p className="text-sm text-muted-foreground mb-4">
            {lists.length === 0 ? 'עדיין אין לך רשימות תפוצה' : 'לא נמצאו רשימות'}
          </p>
          {lists.length === 0 && (
            <Button onClick={openNew} variant="outline" className="gap-2">
              <Plus className="w-4 h-4" /> צור רשימה ראשונה
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map(list => {
            const count = countLeadsInList(list.id);
            return (
              <div key={list.id} className="bg-card border border-border rounded-xl p-4 hover:shadow-card-hover transition-shadow">
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${list.color || COLORS[0]}20` }}
                  >
                    <Mail className="w-5 h-5" style={{ color: list.color || COLORS[0] }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-foreground truncate">{list.name}</h3>
                    {list.description && (
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{list.description}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Users className="w-3.5 h-3.5" />
                    <span className="font-semibold text-foreground">{count}</span>
                    <span>לידים</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEdit(list)}
                      className="p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(list)}
                      className="p-1.5 text-muted-foreground hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle>{editing ? 'עריכת רשימה' : 'רשימת תפוצה חדשה'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">שם הרשימה *</Label>
              <Input
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="לדוגמה: לקוחות VIP"
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">תיאור (אופציונלי)</Label>
              <Textarea
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                placeholder="למה משמשת הרשימה..."
                className="resize-none h-20"
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-2 block">צבע</Label>
              <div className="flex flex-wrap gap-2">
                {COLORS.map(c => (
                  <button
                    key={c}
                    onClick={() => setForm({ ...form, color: c })}
                    className={`w-8 h-8 rounded-full transition-all ${form.color === c ? 'ring-2 ring-offset-2 ring-foreground scale-110' : 'hover:scale-105'}`}
                    style={{ background: c }}
                  />
                ))}
              </div>
            </div>
            <div className="flex gap-2 pt-2 border-t border-border">
              <Button
                onClick={save}
                disabled={saving || !form.name.trim()}
                className="flex-1"
                style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
              >
                {saving ? 'שומר...' : editing ? 'עדכן' : 'צור רשימה'}
              </Button>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>ביטול</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <DeleteConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="מחיקת רשימה"
        description={`האם למחוק את הרשימה "${deleteTarget?.name}"? הפעולה לא תמחק את הלידים — רק את השיוך לרשימה.`}
      />
    </div>
  );
}
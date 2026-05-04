import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { Users } from 'lucide-react';
import AIEmailWriter from '@/components/email/AIEmailWriter';
import MailingListSelector from '@/components/shared/MailingListSelector';

const SOURCES = ['facebook', 'instagram', 'linkedin', 'tiktok', 'website', 'manual', 'other'];
const STATUSES = ['new', 'in_progress', 'qualified', 'closed_won', 'closed_lost'];
const SOURCE_LABELS = { facebook: 'פייסבוק', instagram: 'אינסטגרם', linkedin: 'לינקדאין', tiktok: 'טיקטוק', website: 'אתר', manual: 'ידני', other: 'אחר' };
const STATUS_LABELS = { new: 'חדש', in_progress: 'בטיפול', qualified: 'מוסמך', closed_won: 'נסגר (זכייה)', closed_lost: 'נסגר (הפסד)' };

const EMPTY = {
  name: '', subject: '', html_content: '', from_name: '',
  segment_filters: { source: '', status: '', tags: [] },
  mailing_list_ids: [],
};

export default function CampaignFormDialog({ open, onClose, editing, onSaved }) {
  const [form, setForm] = useState({ ...EMPTY });
  const [previewCount, setPreviewCount] = useState(null);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setForm(editing ? { ...EMPTY, ...editing } : { ...EMPTY });
    setPreviewCount(null);
  }, [editing, open]);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));
  const setFilter = (key, val) => setForm(f => ({
    ...f,
    segment_filters: { ...f.segment_filters, [key]: val }
  }));

  const previewAudience = async () => {
    const filters = form.segment_filters || {};
    const query = {};
    if (filters.source) query.source = filters.source;
    if (filters.status) query.status = filters.status;
    let leads = await base44.entities.Lead.filter(query, '-created_date', 500);
    leads = leads.filter(l => l.email);
    if (filters.tags && filters.tags.length > 0) {
      leads = leads.filter(l => (l.tags || []).some(t => filters.tags.includes(t)));
    }
    if (form.mailing_list_ids && form.mailing_list_ids.length > 0) {
      leads = leads.filter(l => (l.mailing_list_ids || []).some(id => form.mailing_list_ids.includes(id)));
    }
    setPreviewCount(leads.length);
  };

  const save = async () => {
    if (!form.name || !form.subject) return;
    setSaving(true);
    if (editing) {
      await base44.entities.EmailCampaign.update(editing.id, form);
      toast({ title: 'הקמפיין עודכן' });
    } else {
      await base44.entities.EmailCampaign.create({ ...form, status: 'draft' });
      toast({ title: 'הקמפיין נוצר' });
    }
    setSaving(false);
    onSaved();
    onClose();
  };

  const filters = form.segment_filters || {};

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir="rtl">
        <DialogHeader>
          <DialogTitle>{editing ? 'עריכת קמפיין' : 'קמפיין חדש'}</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="details">
          <TabsList className="w-full grid grid-cols-4 mb-4">
            <TabsTrigger value="details">פרטים</TabsTrigger>
            <TabsTrigger value="content">תוכן המייל</TabsTrigger>
            <TabsTrigger value="lists">רשימות תפוצה</TabsTrigger>
            <TabsTrigger value="segment">פילוח נוסף</TabsTrigger>
          </TabsList>

          {/* Details */}
          <TabsContent value="details" className="space-y-4">
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">שם הקמפיין *</Label>
              <Input value={form.name} onChange={e => set('name', e.target.value)} placeholder="לדוגמה: ניוזלטר אפריל 2026" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">נושא המייל *</Label>
              <Input value={form.subject} onChange={e => set('subject', e.target.value)} placeholder="לדוגמה: 🎉 חדשות חשובות בשבילך!" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">שם השולח</Label>
              <Input value={form.from_name} onChange={e => set('from_name', e.target.value)} placeholder="שם החברה שלך" />
            </div>
          </TabsContent>

          {/* Content */}
          <TabsContent value="content" className="space-y-4">
            <AIEmailWriter onGenerated={(subject, content) => { set('subject', subject); set('html_content', content); }} />
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">תוכן המייל</Label>
              <p className="text-[11px] text-muted-foreground mb-2">ניתן להשתמש ב: <code className="bg-muted px-1 rounded">{'{{name}}'}</code> להכנסת שם הנמען</p>
              <Textarea
                value={form.html_content}
                onChange={e => set('html_content', e.target.value)}
                className="resize-none h-64 text-sm font-mono"
              dir="rtl"
                placeholder={`שלום {{name}},\n\nכאן תוכן המייל שלך...\n\nתודה!`}
              />
            </div>
            {form.html_content && (
              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">תצוגה מקדימה</Label>
                <div className="border border-border rounded-xl p-4 bg-muted/20 text-sm whitespace-pre-wrap max-h-40 overflow-y-auto" dir="rtl">
                  {form.html_content.replace(/\{\{name\}\}/g, 'ישראל ישראלי')}
                </div>
              </div>
            )}
          </TabsContent>

          {/* Mailing Lists */}
          <TabsContent value="lists" className="space-y-4">
            <p className="text-xs text-muted-foreground">בחר רשימות תפוצה לשליחה. אם לא נבחרת רשימה — יישלח לכל הלידים על פי הפילטרים בלשונית "פילוח נוסף".</p>
            <MailingListSelector
              value={form.mailing_list_ids || []}
              onChange={(ids) => set('mailing_list_ids', ids)}
              label="שלח לרשימות"
              helpText="ניתן לבחור יותר מרשימה אחת"
            />
          </TabsContent>

          {/* Segment */}
          <TabsContent value="segment" className="space-y-4">
            <p className="text-xs text-muted-foreground">סינון נוסף לפי מקור / סטטוס. ריק = כל הלידים עם מייל.</p>

            <div>
              <Label className="text-xs text-muted-foreground mb-2 block">מקור ליד</Label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setFilter('source', '')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${!filters.source ? 'bg-primary text-white border-primary' : 'border-border text-muted-foreground hover:border-muted-foreground'}`}
                >
                  הכל
                </button>
                {SOURCES.map(s => (
                  <button
                    key={s}
                    onClick={() => setFilter('source', filters.source === s ? '' : s)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${filters.source === s ? 'bg-primary text-white border-primary' : 'border-border text-muted-foreground hover:border-muted-foreground'}`}
                  >
                    {SOURCE_LABELS[s]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-xs text-muted-foreground mb-2 block">סטטוס ליד</Label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setFilter('status', '')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${!filters.status ? 'bg-primary text-white border-primary' : 'border-border text-muted-foreground hover:border-muted-foreground'}`}
                >
                  הכל
                </button>
                {STATUSES.map(s => (
                  <button
                    key={s}
                    onClick={() => setFilter('status', filters.status === s ? '' : s)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${filters.status === s ? 'bg-primary text-white border-primary' : 'border-border text-muted-foreground hover:border-muted-foreground'}`}
                  >
                    {STATUS_LABELS[s]}
                  </button>
                ))}
              </div>
            </div>

            <Button variant="outline" onClick={previewAudience} className="gap-2 w-full">
              <Users className="w-4 h-4" /> בדוק גודל קהל
            </Button>

            {previewCount !== null && (
              <div className="bg-primary/10 border border-primary/20 rounded-xl p-3 text-center">
                <p className="text-primary font-bold text-lg">{previewCount}</p>
                <p className="text-xs text-muted-foreground">לידים יקבלו את המייל</p>
              </div>
            )}
          </TabsContent>
        </Tabs>

        <div className="flex gap-2 pt-2 border-t border-border mt-2">
          <Button onClick={save} disabled={saving || !form.name || !form.subject} className="flex-1" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            {saving ? 'שומר...' : editing ? 'עדכן קמפיין' : 'צור קמפיין'}
          </Button>
          <Button variant="outline" onClick={onClose}>ביטול</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Search, RefreshCw, Phone, Mail, Star, Settings2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import PageHeader from '@/components/shared/PageHeader';
import LeadSourceBadge from '@/components/shared/LeadSourceBadge';
import LeadStatusBadge from '@/components/shared/LeadStatusBadge';
import MailingListSelector from '@/components/shared/MailingListSelector';
import StatusManagerDialog from '@/components/leads/StatusManagerDialog';
import { useToast } from '@/components/ui/use-toast';

const DEFAULT_STATUSES = [
  { value: 'new', label: 'חדש', color: 'blue', order: 0 },
  { value: 'in_progress', label: 'בטיפול', color: 'yellow', order: 1 },
  { value: 'qualified', label: 'מתאים', color: 'purple', order: 2 },
  { value: 'closed_won', label: 'סגור', color: 'green', order: 3 },
  { value: 'closed_lost', label: 'אבד', color: 'red', order: 4 },
];

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterSource, setFilterSource] = useState('all');
  const [showDialog, setShowDialog] = useState(false);
  const [showStatusManager, setShowStatusManager] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', source: 'manual', status: 'new', notes: '', mailing_list_ids: [] });
  const { toast } = useToast();

  const loadStatuses = async () => {
    let data = await base44.entities.LeadStatus.list('order');
    if (!data || data.length === 0) {
      await base44.entities.LeadStatus.bulkCreate(DEFAULT_STATUSES);
      data = await base44.entities.LeadStatus.list('order');
    }
    setStatuses(data);
  };

  const loadLeads = async () => {
    const data = await base44.entities.Lead.list('-created_date', 200);
    setLeads(data);
    setLoading(false);
  };

  useEffect(() => {
    loadStatuses();
    loadLeads();
  }, []);

  const filteredLeads = leads.filter(lead => {
    const matchSearch = !search || lead.name?.toLowerCase().includes(search.toLowerCase()) || lead.phone?.includes(search) || lead.email?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || lead.status === filterStatus;
    const matchSource = filterSource === 'all' || lead.source === filterSource;
    return matchSearch && matchStatus && matchSource;
  });

  const openNew = () => {
    setSelectedLead(null);
    const defaultStatus = statuses[0]?.value || 'new';
    setForm({ name: '', phone: '', email: '', source: 'manual', status: defaultStatus, notes: '', mailing_list_ids: [] });
    setShowDialog(true);
  };

  const openEdit = (lead) => {
    setSelectedLead(lead);
    setForm({ name: lead.name, phone: lead.phone || '', email: lead.email || '', source: lead.source || 'manual', status: lead.status || 'new', notes: lead.notes || '', mailing_list_ids: lead.mailing_list_ids || [] });
    setShowDialog(true);
  };

  const saveLead = async () => {
    if (!form.name.trim()) return;
    if (selectedLead) {
      await base44.entities.Lead.update(selectedLead.id, form);
      toast({ title: 'ליד עודכן בהצלחה' });
    } else {
      await base44.entities.Lead.create(form);
      toast({ title: 'ליד נוצר בהצלחה' });
    }
    setShowDialog(false);
    loadLeads();
  };

  const updateStatus = async (lead, status) => {
    await base44.entities.Lead.update(lead.id, { status });
    loadLeads();
  };

  const deleteLead = async (lead) => {
    await base44.entities.Lead.delete(lead.id);
    toast({ title: 'ליד נמחק' });
    loadLeads();
  };

  return (
    <div dir="rtl">
      <PageHeader
        title="ניהול לידים"
        subtitle={`${filteredLeads.length} לידים`}
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowStatusManager(true)} className="gap-2">
              <Settings2 className="w-4 h-4" />
              ניהול סטטוסים
            </Button>
            <Button variant="outline" size="sm" onClick={loadLeads} className="gap-2">
              <RefreshCw className="w-4 h-4" />
              רענן
            </Button>
            <Button onClick={openNew} className="gap-2 gradient-primary text-white">
              <Plus className="w-4 h-4" />
              ליד חדש
            </Button>
          </div>
        }
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6 bg-card p-4 rounded-2xl border border-border shadow-sm">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="חיפוש לפי שם, טלפון, אימייל..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pr-10"
          />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="כל הסטטוסים" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">כל הסטטוסים</SelectItem>
            {statuses.map(s => (
              <SelectItem key={s.id} value={s.value}>{s.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filterSource} onValueChange={setFilterSource}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="כל המקורות" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">כל המקורות</SelectItem>
            <SelectItem value="facebook">פייסבוק</SelectItem>
            <SelectItem value="instagram">אינסטגרם</SelectItem>
            <SelectItem value="linkedin">לינקדאין</SelectItem>
            <SelectItem value="tiktok">טיקטוק</SelectItem>
            <SelectItem value="website">אתר</SelectItem>
            <SelectItem value="manual">ידני</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">שם</th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">טלפון</th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">מקור</th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">סטטוס</th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">ניקוד</th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">תאריך</th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">פעולות</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array(5).fill(0).map((_, i) => (
                  <tr key={i} className="border-b border-border">
                    <td colSpan={7} className="px-4 py-3">
                      <div className="h-8 bg-muted rounded-lg animate-pulse" />
                    </td>
                  </tr>
                ))
              ) : filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-16 text-muted-foreground">
                    לא נמצאו לידים
                  </td>
                </tr>
              ) : (
                filteredLeads.map(lead => (
                  <tr key={lead.id} className="border-b border-border hover:bg-muted/30 transition-colors cursor-pointer" onClick={() => openEdit(lead)}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                          {lead.name?.[0] || '?'}
                        </div>
                        <span className="font-medium text-foreground">{lead.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{lead.phone || '—'}</td>
                    <td className="px-4 py-3"><LeadSourceBadge source={lead.source} /></td>
                    <td className="px-4 py-3">
                      <div onClick={e => e.stopPropagation()}>
                        <Select value={lead.status} onValueChange={val => updateStatus(lead, val)}>
                          <SelectTrigger className="w-[120px] h-7 text-xs border-0 bg-transparent p-0 focus:ring-0">
                            <LeadStatusBadge status={lead.status} statuses={statuses} />
                          </SelectTrigger>
                          <SelectContent>
                            {statuses.map(s => (
                              <SelectItem key={s.id} value={s.value}>{s.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                        <span className="font-medium">{lead.score || 0}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">
                      {new Date(lead.created_date).toLocaleDateString('he-IL')}
                    </td>
                    <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
                      <div className="flex gap-2">
                        {lead.phone && (
                          <a href={`tel:${lead.phone}`} className="p-1.5 rounded-lg hover:bg-green-100 text-green-600 transition-colors">
                            <Phone className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {lead.email && (
                          <a href={`mailto:${lead.email}`} className="p-1.5 rounded-lg hover:bg-blue-100 text-blue-600 transition-colors">
                            <Mail className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit / New Lead Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-lg" dir="rtl">
          <DialogHeader>
            <DialogTitle>{selectedLead ? 'עריכת ליד' : 'ליד חדש'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <Label>שם *</Label>
              <Input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="שם מלא" className="mt-1" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>טלפון</Label>
                <Input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="050-0000000" className="mt-1" />
              </div>
              <div>
                <Label>אימייל</Label>
                <Input value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="email@example.com" className="mt-1" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>מקור</Label>
                <Select value={form.source} onValueChange={val => setForm({...form, source: val})}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="facebook">פייסבוק</SelectItem>
                    <SelectItem value="instagram">אינסטגרם</SelectItem>
                    <SelectItem value="linkedin">לינקדאין</SelectItem>
                    <SelectItem value="tiktok">טיקטוק</SelectItem>
                    <SelectItem value="website">אתר</SelectItem>
                    <SelectItem value="manual">ידני</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>סטטוס</Label>
                <Select value={form.status} onValueChange={val => setForm({...form, status: val})}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {statuses.map(s => (
                      <SelectItem key={s.id} value={s.value}>{s.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>הערות</Label>
              <Textarea value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} placeholder="הערות על הליד..." className="mt-1" rows={3} />
            </div>
            <MailingListSelector
              value={form.mailing_list_ids || []}
              onChange={(ids) => setForm({ ...form, mailing_list_ids: ids })}
              label="רשימות תפוצה"
            />

            <div className="flex gap-3 pt-2">
              <Button onClick={saveLead} className="flex-1 gradient-primary text-white">שמור</Button>
              {selectedLead && (
                <Button variant="destructive" onClick={() => { deleteLead(selectedLead); setShowDialog(false); }}>מחק</Button>
              )}
              <Button variant="outline" onClick={() => setShowDialog(false)}>ביטול</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Status Manager Dialog */}
      <StatusManagerDialog
        open={showStatusManager}
        onOpenChange={setShowStatusManager}
        onChanged={loadStatuses}
      />
    </div>
  );
}
import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Target, TrendingUp, DollarSign, Pause, Play, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import PageHeader from '@/components/shared/PageHeader';
import { useToast } from '@/components/ui/use-toast';

const PLATFORM_COLORS = {
  facebook: 'bg-blue-100 text-blue-700',
  instagram: 'bg-pink-100 text-pink-700',
  linkedin: 'bg-sky-100 text-sky-700',
  tiktok: 'bg-purple-100 text-purple-700',
};
const PLATFORM_LABELS = { facebook: 'פייסבוק', instagram: 'אינסטגרם', linkedin: 'לינקדאין', tiktok: 'טיקטוק' };
const STATUS_CONFIG = {
  active: { label: 'פעיל', color: 'bg-green-100 text-green-700' },
  paused: { label: 'מושהה', color: 'bg-yellow-100 text-yellow-700' },
  completed: { label: 'הסתיים', color: 'bg-gray-100 text-gray-700' },
};

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [form, setForm] = useState({ name: '', platform: 'facebook', budget: '', spend: '', status: 'active', start_date: '', end_date: '' });
  const { toast } = useToast();

  const loadData = async () => {
    const [c, l] = await Promise.all([
      base44.entities.Campaign.list('-created_date', 50),
      base44.entities.Lead.list('-created_date', 500),
    ]);
    setCampaigns(c);
    setLeads(l);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const getLeadsForCampaign = (name) => leads.filter(l => l.campaign === name).length;

  const saveCampaign = async () => {
    if (!form.name.trim()) return;
    const data = { ...form, budget: parseFloat(form.budget) || 0, spend: parseFloat(form.spend) || 0 };
    if (selectedCampaign) {
      await base44.entities.Campaign.update(selectedCampaign.id, data);
      toast({ title: 'קמפיין עודכן' });
    } else {
      await base44.entities.Campaign.create(data);
      toast({ title: 'קמפיין נוצר' });
    }
    setShowDialog(false);
    loadData();
  };

  const toggleStatus = async (campaign) => {
    const newStatus = campaign.status === 'active' ? 'paused' : 'active';
    await base44.entities.Campaign.update(campaign.id, { status: newStatus });
    loadData();
  };

  const deleteCampaign = async (campaign) => {
    await base44.entities.Campaign.delete(campaign.id);
    toast({ title: 'קמפיין נמחק' });
    loadData();
  };

  const openNew = () => {
    setSelectedCampaign(null);
    setForm({ name: '', platform: 'facebook', budget: '', spend: '', status: 'active', start_date: '', end_date: '' });
    setShowDialog(true);
  };

  const openEdit = (c) => {
    setSelectedCampaign(c);
    setForm({ name: c.name, platform: c.platform || 'facebook', budget: c.budget || '', spend: c.spend || '', status: c.status || 'active', start_date: c.start_date || '', end_date: c.end_date || '' });
    setShowDialog(true);
  };

  const totalBudget = campaigns.reduce((s, c) => s + (c.budget || 0), 0);
  const totalSpend = campaigns.reduce((s, c) => s + (c.spend || 0), 0);

  return (
    <div dir="rtl">
      <PageHeader
        title="קמפיינים"
        subtitle="ניהול קמפיינים ותקציבים"
        actions={
          <Button onClick={openNew} className="gap-2 gradient-primary text-white">
            <Plus className="w-4 h-4" />
            קמפיין חדש
          </Button>
        }
      />

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-card rounded-2xl p-5 border border-border shadow-sm text-center">
          <p className="text-2xl font-bold text-foreground">{campaigns.length}</p>
          <p className="text-sm text-muted-foreground mt-1">קמפיינים פעילים</p>
        </div>
        <div className="bg-card rounded-2xl p-5 border border-border shadow-sm text-center">
          <p className="text-2xl font-bold text-foreground">₪{totalBudget.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground mt-1">תקציב כולל</p>
        </div>
        <div className="bg-card rounded-2xl p-5 border border-border shadow-sm text-center">
          <p className="text-2xl font-bold text-foreground">₪{totalSpend.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground mt-1">הוצאה בפועל</p>
        </div>
      </div>

      {/* Campaigns list */}
      <div className="space-y-4">
        {loading ? (
          [1,2,3].map(i => <div key={i} className="h-28 bg-card rounded-2xl animate-pulse border border-border" />)
        ) : campaigns.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground bg-card rounded-2xl border border-border">
            <Target className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className="font-medium">אין קמפיינים עדיין</p>
          </div>
        ) : (
          campaigns.map(campaign => {
            const leadsCount = getLeadsForCampaign(campaign.name);
            const cpl = leadsCount > 0 && campaign.spend > 0 ? (campaign.spend / leadsCount).toFixed(0) : null;
            const spendPct = campaign.budget > 0 ? Math.min((campaign.spend / campaign.budget) * 100, 100) : 0;

            return (
              <div key={campaign.id} className="bg-card rounded-2xl border border-border shadow-sm p-5 hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-foreground">{campaign.name}</h3>
                        <Badge className={STATUS_CONFIG[campaign.status]?.color}>{STATUS_CONFIG[campaign.status]?.label}</Badge>
                      </div>
                      <Badge className={`mt-1 ${PLATFORM_COLORS[campaign.platform]}`}>{PLATFORM_LABELS[campaign.platform]}</Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => openEdit(campaign)}>ערוך</Button>
                    <Button size="sm" variant="outline" onClick={() => toggleStatus(campaign)}>
                      {campaign.status === 'active' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => deleteCampaign(campaign)} className="text-red-500 hover:bg-red-50">
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground">תקציב</p>
                    <p className="font-bold text-sm mt-0.5">₪{(campaign.budget || 0).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">הוצאה</p>
                    <p className="font-bold text-sm mt-0.5">₪{(campaign.spend || 0).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">לידים</p>
                    <p className="font-bold text-sm mt-0.5">{leadsCount}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">CPL</p>
                    <p className="font-bold text-sm mt-0.5">{cpl ? `₪${cpl}` : '—'}</p>
                  </div>
                </div>

                {/* Budget bar */}
                {campaign.budget > 0 && (
                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>ניצול תקציב</span>
                      <span>{spendPct.toFixed(0)}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${spendPct > 90 ? 'bg-red-500' : spendPct > 70 ? 'bg-yellow-500' : 'bg-green-500'}`}
                        style={{ width: `${spendPct}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle>{selectedCampaign ? 'עריכת קמפיין' : 'קמפיין חדש'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <Label>שם הקמפיין *</Label>
              <Input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="שם הקמפיין" className="mt-1" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>פלטפורמה</Label>
                <Select value={form.platform} onValueChange={val => setForm({...form, platform: val})}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="facebook">פייסבוק</SelectItem>
                    <SelectItem value="instagram">אינסטגרם</SelectItem>
                    <SelectItem value="linkedin">לינקדאין</SelectItem>
                    <SelectItem value="tiktok">טיקטוק</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>סטטוס</Label>
                <Select value={form.status} onValueChange={val => setForm({...form, status: val})}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">פעיל</SelectItem>
                    <SelectItem value="paused">מושהה</SelectItem>
                    <SelectItem value="completed">הסתיים</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>תקציב (₪)</Label>
                <Input type="number" value={form.budget} onChange={e => setForm({...form, budget: e.target.value})} className="mt-1" />
              </div>
              <div>
                <Label>הוצאה בפועל (₪)</Label>
                <Input type="number" value={form.spend} onChange={e => setForm({...form, spend: e.target.value})} className="mt-1" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>תאריך התחלה</Label>
                <Input type="date" value={form.start_date} onChange={e => setForm({...form, start_date: e.target.value})} className="mt-1" />
              </div>
              <div>
                <Label>תאריך סיום</Label>
                <Input type="date" value={form.end_date} onChange={e => setForm({...form, end_date: e.target.value})} className="mt-1" />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={saveCampaign} className="flex-1 gradient-primary text-white">שמור</Button>
              <Button variant="outline" onClick={() => setShowDialog(false)}>ביטול</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
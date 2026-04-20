import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Send, BarChart2, Edit, Trash2, Mail, Users, CheckCircle, XCircle, FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CampaignFormDialog from '@/components/email/CampaignFormDialog';
import CampaignStatsDialog from '@/components/email/CampaignStatsDialog';
import { useToast } from '@/components/ui/use-toast';

const STATUS_LABELS = { draft: 'טיוטה', sending: 'שולח...', sent: 'נשלח', paused: 'מושהה' };
const STATUS_COLORS = {
  draft: 'bg-gray-100 text-gray-600',
  sending: 'bg-blue-100 text-blue-600',
  sent: 'bg-green-100 text-green-700',
  paused: 'bg-yellow-100 text-yellow-700',
};

export default function EmailCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [statsFor, setStatsFor] = useState(null);
  const [testEmailFor, setTestEmailFor] = useState(null);
  const [testEmail, setTestEmail] = useState('');
  const [sendingTest, setSendingTest] = useState(false);
  const { toast } = useToast();

  const load = async () => {
    const data = await base44.entities.EmailCampaign.list('-created_date', 100);
    setCampaigns(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const deleteCampaign = async (id) => {
    if (!confirm('למחוק קמפיין זה?')) return;
    await base44.entities.EmailCampaign.delete(id);
    load();
  };

  const sendCampaign = async (campaign) => {
    if (!confirm(`לשלוח את הקמפיין "${campaign.name}" עכשיו?`)) return;
    setSending(campaign.id);
    try {
      const res = await base44.functions.invoke('sendEmailCampaign', { campaign_id: campaign.id });
      toast({ title: `הקמפיין נשלח בהצלחה! נשלחו ${res.data.sent} מיילים.` });
      load();
    } catch (err) {
      toast({ title: 'שגיאה בשליחת הקמפיין', variant: 'destructive' });
    }
    setSending(null);
  };

  const sendTestEmail = async () => {
    if (!testEmail || !testEmailFor) return;
    setSendingTest(true);
    try {
      await base44.functions.invoke('sendTestEmail', { campaign_id: testEmailFor.id, to_email: testEmail });
      toast({ title: `מייל ניסיון נשלח ל-${testEmail}` });
      setTestEmailFor(null);
      setTestEmail('');
    } catch (err) {
      toast({ title: 'שגיאה בשליחת מייל ניסיון', variant: 'destructive' });
    }
    setSendingTest(false);
  };

  const totalSent = campaigns.reduce((s, c) => s + (c.sent_count || 0), 0);
  const totalCampaigns = campaigns.length;
  const sentCampaigns = campaigns.filter(c => c.status === 'sent').length;

  return (
    <div className="p-6 max-w-6xl mx-auto" dir="rtl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">מערכת דיוור</h1>
          <p className="text-muted-foreground text-sm mt-1">ניהול קמפיינים לשליחת מיילים ממוקדים</p>
        </div>
        <Button onClick={() => { setEditing(null); setFormOpen(true); }} style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }} className="gap-2">
          <Plus className="w-4 h-4" /> קמפיין חדש
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'סה"כ קמפיינים', value: totalCampaigns, icon: Mail, color: 'text-indigo-500' },
          { label: 'נשלחו', value: sentCampaigns, icon: CheckCircle, color: 'text-green-500' },
          { label: 'מיילים שנשלחו', value: totalSent.toLocaleString(), icon: Send, color: 'text-blue-500' },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-5 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-muted flex items-center justify-center ${s.color}`}>
              <s.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Campaigns list */}
      {loading ? (
        <div className="text-center py-16 text-muted-foreground">טוען קמפיינים...</div>
      ) : campaigns.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-border rounded-2xl">
          <Mail className="w-14 h-14 mx-auto mb-3 text-muted-foreground/30" />
          <p className="font-semibold text-foreground mb-1">אין קמפיינים עדיין</p>
          <p className="text-sm text-muted-foreground mb-4">צור את הקמפיין הראשון שלך</p>
          <Button onClick={() => { setEditing(null); setFormOpen(true); }} style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            <Plus className="w-4 h-4 ml-1" /> קמפיין חדש
          </Button>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 border-b border-border">
              <tr>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">שם הקמפיין</th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">נושא</th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">סטטוס</th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">נשלח ל</th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">שגיאות</th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground text-xs">תאריך</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c, i) => (
                <tr key={c.id} className={`border-b border-border last:border-0 hover:bg-muted/20 transition-colors ${i % 2 === 0 ? '' : 'bg-muted/10'}`}>
                  <td className="px-4 py-3 font-semibold text-foreground">{c.name}</td>
                  <td className="px-4 py-3 text-muted-foreground text-xs max-w-[200px] truncate">{c.subject}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${STATUS_COLORS[c.status] || STATUS_COLORS.draft}`}>
                      {STATUS_LABELS[c.status] || c.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-foreground font-medium">{c.sent_count || 0}</td>
                  <td className="px-4 py-3 text-xs">
                    {c.failed_count > 0 && <span className="text-red-500 font-medium">{c.failed_count}</span>}
                    {!c.failed_count && <span className="text-muted-foreground">—</span>}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {c.created_date ? new Date(c.created_date).toLocaleDateString('he-IL') : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 justify-end">
                      <Button size="sm" variant="ghost" onClick={() => setStatsFor(c)} className="h-7 w-7 p-0" title="דוחות">
                        <BarChart2 className="w-3.5 h-3.5" />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => { setTestEmailFor(c); setTestEmail(''); }} className="h-7 w-7 p-0 text-amber-500 hover:text-amber-400" title="מייל ניסיון">
                        <FlaskConical className="w-3.5 h-3.5" />
                      </Button>
                      {c.status === 'draft' && (
                        <Button size="sm" variant="ghost" onClick={() => { setEditing(c); setFormOpen(true); }} className="h-7 w-7 p-0" title="עריכה">
                          <Edit className="w-3.5 h-3.5" />
                        </Button>
                      )}
                      <Button
                        size="sm"
                        onClick={() => sendCampaign(c)}
                        disabled={sending === c.id}
                        className="h-7 px-2 text-xs gap-1"
                        style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
                        title={c.status === 'sent' ? 'שלח שוב' : 'שלח עכשיו'}
                      >
                        <Send className="w-3 h-3" />
                        {sending === c.id ? 'שולח...' : c.status === 'sent' ? 'שלח שוב' : 'שלח'}
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => deleteCampaign(c.id)} className="h-7 w-7 p-0 text-red-500 hover:text-red-400" title="מחק">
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

      <CampaignFormDialog open={formOpen} onClose={() => setFormOpen(false)} editing={editing} onSaved={load} />
      {statsFor && <CampaignStatsDialog campaign={statsFor} onClose={() => setStatsFor(null)} />}

      {/* Test Email Dialog */}
      {testEmailFor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setTestEmailFor(null)}>
          <div className="bg-card border border-border rounded-2xl p-6 w-full max-w-sm shadow-xl" onClick={e => e.stopPropagation()} dir="rtl">
            <h3 className="font-bold text-foreground mb-1">מייל ניסיון</h3>
            <p className="text-xs text-muted-foreground mb-4">שלח עותק של "{testEmailFor.name}" לכתובת לבדיקה</p>
            <input
              type="email"
              value={testEmail}
              onChange={e => setTestEmail(e.target.value)}
              placeholder="your@email.com"
              dir="ltr"
              className="w-full h-9 border border-border rounded-xl px-3 text-sm bg-background mb-3 focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <div className="flex gap-2">
              <Button onClick={sendTestEmail} disabled={sendingTest || !testEmail} className="flex-1 gap-1.5" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
                <FlaskConical className="w-4 h-4" />
                {sendingTest ? 'שולח...' : 'שלח ניסיון'}
              </Button>
              <Button variant="outline" onClick={() => setTestEmailFor(null)}>ביטול</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
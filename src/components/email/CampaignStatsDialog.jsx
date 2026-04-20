import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { CheckCircle, XCircle, Mail, TrendingUp } from 'lucide-react';

export default function CampaignStatsDialog({ campaign, onClose }) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!campaign) return;
    base44.entities.EmailLog.filter({ campaign_id: campaign.id }, '-sent_date', 500)
      .then(data => { setLogs(data); setLoading(false); });
  }, [campaign?.id]);

  const sent = logs.filter(l => l.status !== 'failed').length;
  const failed = logs.filter(l => l.status === 'failed').length;
  const opened = logs.filter(l => l.status === 'opened').length;
  const openRate = sent > 0 ? Math.round((opened / sent) * 100) : 0;

  return (
    <Dialog open={!!campaign} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto" dir="rtl">
        <DialogHeader>
          <DialogTitle>דוח קמפיין: {campaign?.name}</DialogTitle>
          <p className="text-xs text-muted-foreground">{campaign?.subject}</p>
        </DialogHeader>

        {/* KPIs */}
        <div className="grid grid-cols-4 gap-3 my-4">
          {[
            { label: 'נשלח', value: sent, icon: Mail, color: 'text-blue-500' },
            { label: 'נפתח', value: opened, icon: TrendingUp, color: 'text-green-500' },
            { label: 'שיעור פתיחה', value: `${openRate}%`, icon: TrendingUp, color: 'text-indigo-500' },
            { label: 'שגיאות', value: failed, icon: XCircle, color: 'text-red-500' },
          ].map(s => (
            <div key={s.label} className="bg-card border border-border rounded-xl p-3 text-center">
              <s.icon className={`w-4 h-4 mx-auto mb-1 ${s.color}`} />
              <p className="text-xl font-bold text-foreground">{s.value}</p>
              <p className="text-[11px] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Logs list */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="px-4 py-2 bg-muted/40 border-b border-border">
            <p className="text-xs font-semibold text-muted-foreground">רשימת שליחות</p>
          </div>
          {loading ? (
            <div className="text-center py-8 text-sm text-muted-foreground">טוען...</div>
          ) : logs.length === 0 ? (
            <div className="text-center py-8 text-sm text-muted-foreground">אין נתונים עדיין</div>
          ) : (
            <div className="divide-y divide-border max-h-64 overflow-y-auto">
              {logs.map(log => (
                <div key={log.id} className="flex items-center gap-3 px-4 py-2.5">
                  {log.status === 'failed'
                    ? <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                    : log.status === 'opened'
                    ? <TrendingUp className="w-4 h-4 text-green-500 shrink-0" />
                    : <CheckCircle className="w-4 h-4 text-blue-500 shrink-0" />}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{log.lead_name || log.email}</p>
                    <p className="text-xs text-muted-foreground">{log.email}</p>
                  </div>
                  <div className="text-left shrink-0">
                    <span className={`text-xs font-semibold ${log.status === 'failed' ? 'text-red-500' : log.status === 'opened' ? 'text-green-500' : 'text-blue-500'}`}>
                      {log.status === 'sent' ? 'נשלח' : log.status === 'opened' ? 'נפתח' : log.status === 'failed' ? 'נכשל' : log.status}
                    </span>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      {log.sent_date ? new Date(log.sent_date).toLocaleDateString('he-IL') : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
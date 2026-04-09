import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, FunnelChart, Funnel, LabelList } from 'recharts';
import { TrendingUp, Users, DollarSign, Target } from 'lucide-react';
import StatCard from '@/components/shared/StatCard';
import PageHeader from '@/components/shared/PageHeader';

const COLORS = { facebook: '#3b82f6', instagram: '#ec4899', linkedin: '#0ea5e9', tiktok: '#a855f7', website: '#22c55e', manual: '#6b7280', other: '#f97316' };
const LABELS = { facebook: 'פייסבוק', instagram: 'אינסטגרם', linkedin: 'לינקדאין', tiktok: 'טיקטוק', website: 'אתר', manual: 'ידני', other: 'אחר' };

export default function Reports() {
  const [leads, setLeads] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      base44.entities.Lead.list('-created_date', 500),
      base44.entities.Campaign.list('-created_date', 50),
    ]).then(([l, c]) => {
      setLeads(l);
      setCampaigns(c);
      setLoading(false);
    });
  }, []);

  // Source data for pie
  const sourceData = Object.entries(
    leads.reduce((acc, l) => { acc[l.source || 'other'] = (acc[l.source || 'other'] || 0) + 1; return acc; }, {})
  ).map(([key, value]) => ({ name: LABELS[key] || key, value, color: COLORS[key] || '#6b7280' }));

  // Funnel data
  const funnelData = [
    { name: 'חדש', value: leads.filter(l => l.status === 'new').length, fill: '#3b82f6' },
    { name: 'בטיפול', value: leads.filter(l => l.status === 'in_progress').length, fill: '#f59e0b' },
    { name: 'מתאים', value: leads.filter(l => l.status === 'qualified').length, fill: '#8b5cf6' },
    { name: 'סגור', value: leads.filter(l => l.status === 'closed_won').length, fill: '#22c55e' },
  ];

  // Monthly trend
  const monthlyData = Array.from({ length: 6 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (5 - i));
    const m = d.getMonth();
    const y = d.getFullYear();
    const count = leads.filter(l => {
      const ld = new Date(l.created_date);
      return ld.getMonth() === m && ld.getFullYear() === y;
    }).length;
    return { name: `${d.toLocaleString('he-IL', { month: 'short' })}`, value: count };
  });

  // CPL by platform
  const cplData = Object.entries(LABELS).map(([key, label]) => {
    const platformLeads = leads.filter(l => l.source === key);
    const totalCost = platformLeads.reduce((s, l) => s + (l.cost || 0), 0);
    const cpl = platformLeads.length > 0 ? (totalCost / platformLeads.length).toFixed(0) : 0;
    return { name: label, cpl: parseFloat(cpl), leads: platformLeads.length, color: COLORS[key] };
  }).filter(d => d.leads > 0);

  const totalLeads = leads.length;
  const closedWon = leads.filter(l => l.status === 'closed_won').length;
  const conversionRate = totalLeads > 0 ? ((closedWon / totalLeads) * 100).toFixed(1) : 0;
  const totalSpend = campaigns.reduce((s, c) => s + (c.spend || 0), 0);
  const avgCPL = totalLeads > 0 && totalSpend > 0 ? (totalSpend / totalLeads).toFixed(0) : '—';

  return (
    <div dir="rtl">
      <PageHeader title="דוחות וניתוחים" subtitle="ROI, CPL וביצועי קמפיינים" />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="סה״כ לידים" value={totalLeads} icon={Users} color="blue" />
        <StatCard title="סגירות" value={closedWon} icon={Target} color="green" />
        <StatCard title="שיעור המרה" value={`${conversionRate}%`} icon={TrendingUp} color="purple" />
        <StatCard title="CPL ממוצע" value={avgCPL !== '—' ? `₪${avgCPL}` : '—'} icon={DollarSign} color="orange" subtitle="עלות לליד" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Monthly trend */}
        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
          <h3 className="font-bold text-foreground mb-4">מגמת לידים חודשית</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fontFamily: 'Heebo' }} />
              <YAxis tick={{ fontSize: 12, fontFamily: 'Heebo' }} />
              <Tooltip contentStyle={{ fontFamily: 'Heebo', direction: 'rtl', borderRadius: '12px' }} />
              <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ fill: 'hsl(var(--primary))', r: 5 }} name="לידים" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Source pie */}
        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
          <h3 className="font-bold text-foreground mb-4">חלוקה לפי מקור</h3>
          {sourceData.length > 0 ? (
            <div className="flex items-center gap-4">
              <ResponsiveContainer width="50%" height={200}>
                <PieChart>
                  <Pie data={sourceData} cx="50%" cy="50%" outerRadius={80} dataKey="value">
                    {sourceData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ fontFamily: 'Heebo', borderRadius: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {sourceData.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                      <span className="text-muted-foreground">{item.name}</span>
                    </span>
                    <span className="font-bold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground text-sm text-center py-16">אין נתונים</p>
          )}
        </div>
      </div>

      {/* CPL & Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CPL by channel */}
        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
          <h3 className="font-bold text-foreground mb-4">CPL לפי פלטפורמה</h3>
          {cplData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={cplData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fontFamily: 'Heebo' }} />
                <YAxis tick={{ fontSize: 12, fontFamily: 'Heebo' }} />
                <Tooltip contentStyle={{ fontFamily: 'Heebo', direction: 'rtl', borderRadius: '12px' }} formatter={(v) => [`₪${v}`, 'CPL']} />
                <Bar dataKey="cpl" radius={[8, 8, 0, 0]}>
                  {cplData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-muted-foreground text-sm text-center py-16">הוסף עלות לידים לראות CPL</p>
          )}
        </div>

        {/* Funnel */}
        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
          <h3 className="font-bold text-foreground mb-4">משפך מכירות</h3>
          <div className="space-y-3">
            {funnelData.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground w-16 text-left">{item.name}</span>
                <div className="flex-1 bg-muted rounded-full h-8 relative overflow-hidden">
                  <div
                    className="h-full rounded-full flex items-center justify-end pr-3 transition-all duration-500"
                    style={{
                      width: `${funnelData[0].value > 0 ? (item.value / funnelData[0].value) * 100 : 0}%`,
                      background: item.fill,
                      minWidth: item.value > 0 ? '2rem' : 0
                    }}
                  >
                    <span className="text-white text-xs font-bold">{item.value}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-green-50 rounded-xl border border-green-100">
            <p className="text-sm font-semibold text-green-700">שיעור המרה כולל: {conversionRate}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
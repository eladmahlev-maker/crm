import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Users, TrendingUp, Target, CheckSquare, RefreshCw, Zap, ArrowLeft, Circle } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LabelList,
} from 'recharts';
import StatCard from '@/components/shared/StatCard';
import PageHeader from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const SOURCE_COLORS = {
  facebook: '#6366f1',
  instagram: '#ec4899',
  linkedin: '#0ea5e9',
  tiktok: '#a855f7',
  website: '#10b981',
  manual: '#94a3b8',
  other: '#f59e0b',
};

const SOURCE_LABELS = {
  facebook: 'פייסבוק',
  instagram: 'אינסטגרם',
  linkedin: 'לינקדאין',
  tiktok: 'טיקטוק',
  website: 'אתר',
  manual: 'ידני',
  other: 'אחר',
};

const STATUS_CONFIG = {
  new:         { label: 'חדש',    color: '#6366f1', bg: 'bg-indigo-50',  text: 'text-indigo-600' },
  in_progress: { label: 'בטיפול', color: '#f59e0b', bg: 'bg-amber-50',   text: 'text-amber-600' },
  qualified:   { label: 'מתאים',  color: '#a855f7', bg: 'bg-violet-50',  text: 'text-violet-600' },
  closed_won:  { label: 'סגור',   color: '#10b981', bg: 'bg-emerald-50', text: 'text-emerald-600' },
  closed_lost: { label: 'אבד',    color: '#ef4444', bg: 'bg-red-50',     text: 'text-red-500' },
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-xl px-3.5 py-2.5 shadow-card text-sm font-medium text-foreground" dir="rtl">
        <span className="text-muted-foreground">{label || payload[0].name}: </span>
        <span className="font-bold">{payload[0].value}</span>
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const [leads, setLeads] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const loadData = async () => {
    const [leadsData, tasksData, campaignsData] = await Promise.all([
      base44.entities.Lead.list('-created_date', 100),
      base44.entities.Task.list('-created_date', 50),
      base44.entities.Campaign.list('-created_date', 20),
    ]);
    setLeads(leadsData);
    setTasks(tasksData);
    setCampaigns(campaignsData);
    setLastRefresh(new Date());
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const newLeads = leads.filter(l => l.status === 'new').length;
  const inProgress = leads.filter(l => l.status === 'in_progress').length;
  const closedWon = leads.filter(l => l.status === 'closed_won').length;
  const pendingTasks = tasks.filter(t => t.status === 'pending').length;
  const conversionRate = leads.length > 0 ? ((closedWon / leads.length) * 100).toFixed(1) : 0;

  const sourceData = Object.entries(
    leads.reduce((acc, lead) => {
      const src = lead.source || 'other';
      acc[src] = (acc[src] || 0) + 1;
      return acc;
    }, {})
  ).map(([source, count]) => ({
    name: SOURCE_LABELS[source] || source,
    value: count,
    color: SOURCE_COLORS[source] || '#94a3b8',
  })).sort((a, b) => b.value - a.value);

  const statusData = [
    { name: 'חדש',    value: newLeads,                                             fill: '#6366f1' },
    { name: 'בטיפול', value: inProgress,                                            fill: '#f59e0b' },
    { name: 'מתאים', value: leads.filter(l => l.status === 'qualified').length,     fill: '#a855f7' },
    { name: 'סגור',  value: closedWon,                                              fill: '#10b981' },
    { name: 'אבד',   value: leads.filter(l => l.status === 'closed_lost').length,   fill: '#ef4444' },
  ].filter(d => d.value > 0);

  const recentLeads = leads.slice(0, 6);
  const pendingTasksList = tasks.filter(t => t.status === 'pending').slice(0, 6);

  return (
    <div dir="rtl">
      <PageHeader
        title="דשבורד"
        subtitle={`עדכון אחרון: ${lastRefresh.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}`}
        actions={
          <Button
            onClick={loadData}
            variant="outline"
            size="sm"
            className="gap-2 text-muted-foreground hover:text-foreground border-border/60 bg-card"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            רענן
          </Button>
        }
      />

      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
        <StatCard title="סה״כ לידים" value={leads.length} icon={Users} color="indigo" trend="up" trendValue={12} />
        <StatCard title="לידים חדשים" value={newLeads} icon={Zap} color="purple" subtitle="ממתינים לטיפול" />
        <StatCard title="סגירות" value={closedWon} icon={TrendingUp} color="green" trend="up" trendValue={8} />
        <StatCard title="משימות פתוחות" value={pendingTasks} icon={CheckSquare} color="orange" />
      </div>

      {/* Conversion Banner */}
      {leads.length > 0 && (
        <div className="rounded-2xl mb-7 p-5 flex items-center gap-5 overflow-hidden relative" style={{ background: 'linear-gradient(135deg, hsl(234,89%,60%) 0%, hsl(262,83%,62%) 100%)' }}>
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          <div className="relative flex-1">
            <p className="text-white/70 text-sm font-medium">אחוז המרה כולל</p>
            <p className="text-white text-4xl font-bold tabular-nums leading-none mt-1">{conversionRate}%</p>
          </div>
          <div className="relative text-left">
            <p className="text-white/70 text-sm">מתוך <span className="text-white font-bold">{leads.length}</span> לידים</p>
            <p className="text-white/70 text-sm mt-1"><span className="text-white font-bold">{closedWon}</span> נסגרו בהצלחה</p>
          </div>
          <Link to="/reports" className="relative flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white transition-colors ml-2">
            דוחות
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-7">
        {/* Bar chart */}
        <div className="lg:col-span-2 bg-card rounded-2xl p-6 shadow-card border border-border">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-foreground text-[15px]">התפלגות סטטוס לידים</h3>
            <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-lg font-medium">{leads.length} לידים</span>
          </div>
          {loading ? (
            <div className="h-52 bg-muted/50 rounded-xl animate-pulse" />
          ) : statusData.length === 0 ? (
            <div className="h-52 flex items-center justify-center text-muted-foreground text-sm">אין נתונים עדיין</div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={statusData} layout="vertical" margin={{ left: 0, right: 12, top: 4, bottom: 4 }} style={{ direction: 'ltr' }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,14%,92%)" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fontFamily: 'Heebo', fill: 'hsl(220,9%,52%)' }} axisLine={false} tickLine={false} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={70} tick={{ fontSize: 12, fontFamily: 'Heebo', fill: 'hsl(222,39%,11%)' }} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(220,16%,96%)' }} />
                <Bar dataKey="value" radius={[0, 6, 6, 0]} maxBarSize={28}>
                  {statusData.map((entry, index) => (
                    <Cell key={index} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Pie - sources */}
        <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
          <h3 className="font-semibold text-foreground text-[15px] mb-5">מקורות לידים</h3>
          {loading ? (
            <div className="h-52 bg-muted/50 rounded-xl animate-pulse" />
          ) : sourceData.length === 0 ? (
            <div className="h-52 flex items-center justify-center text-muted-foreground text-sm">אין נתונים עדיין</div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={140}>
                <PieChart>
                  <Pie
                    data={sourceData}
                    cx="50%" cy="50%"
                    innerRadius={42} outerRadius={62}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {sourceData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-3">
                {sourceData.slice(0, 5).map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
                      <span className="truncate">{item.name}</span>
                    </span>
                    <span className="font-semibold text-sm text-foreground tabular-nums">{item.value}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom Row — Recent Leads + Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Recent Leads */}
        <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <h3 className="font-semibold text-foreground text-[15px]">לידים אחרונים</h3>
            <Link to="/leads" className="text-sm text-primary hover:text-primary/80 font-medium flex items-center gap-1 transition-colors">
              הצג הכל <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {loading ? (
              <div className="p-5 space-y-3">
                {[1,2,3].map(i => <div key={i} className="h-12 bg-muted/60 rounded-xl animate-pulse" />)}
              </div>
            ) : recentLeads.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center px-6">
                <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center mb-3">
                  <Users className="w-5 h-5 text-muted-foreground/50" />
                </div>
                <p className="text-sm font-medium text-foreground">אין לידים עדיין</p>
                <p className="text-xs text-muted-foreground mt-1">לידים חדשים יופיעו כאן</p>
              </div>
            ) : (
              recentLeads.map(lead => {
                const statusCfg = STATUS_CONFIG[lead.status] || STATUS_CONFIG.new;
                return (
                  <div key={lead.id} className="flex items-center gap-3.5 px-6 py-3.5 hover:bg-muted/30 transition-colors duration-100">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm text-white" style={{ background: 'linear-gradient(135deg, hsl(234,89%,60%), hsl(262,83%,62%))' }}>
                      {lead.name?.[0]?.toUpperCase() || '?'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-foreground truncate leading-none">{lead.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 truncate">{lead.phone || lead.email || '—'}</p>
                    </div>
                    <span className={`flex-shrink-0 text-xs font-semibold px-2 py-0.5 rounded-md ${statusCfg.bg} ${statusCfg.text}`}>
                      {statusCfg.label}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <h3 className="font-semibold text-foreground text-[15px]">משימות ממתינות</h3>
            <Link to="/tasks" className="text-sm text-primary hover:text-primary/80 font-medium flex items-center gap-1 transition-colors">
              הצג הכל <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {loading ? (
              <div className="p-5 space-y-3">
                {[1,2,3].map(i => <div key={i} className="h-12 bg-muted/60 rounded-xl animate-pulse" />)}
              </div>
            ) : pendingTasksList.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center px-6">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center mb-3">
                  <CheckSquare className="w-5 h-5 text-emerald-500" />
                </div>
                <p className="text-sm font-medium text-foreground">הכל מעודכן</p>
                <p className="text-xs text-muted-foreground mt-1">אין משימות פתוחות כרגע</p>
              </div>
            ) : (
              pendingTasksList.map(task => {
                const priority = task.priority === 'high'
                  ? { dot: 'bg-red-500', label: 'גבוהה', bg: 'bg-red-50', text: 'text-red-600' }
                  : task.priority === 'medium'
                  ? { dot: 'bg-amber-500', label: 'בינונית', bg: 'bg-amber-50', text: 'text-amber-600' }
                  : { dot: 'bg-slate-400', label: 'נמוכה', bg: 'bg-slate-50', text: 'text-slate-500' };
                return (
                  <div key={task.id} className="flex items-center gap-3.5 px-6 py-3.5 hover:bg-muted/30 transition-colors duration-100">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${priority.dot}`} />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-foreground truncate leading-none">{task.title}</p>
                      {task.due_date && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {new Date(task.due_date).toLocaleDateString('he-IL', { day: 'numeric', month: 'short' })}
                        </p>
                      )}
                    </div>
                    <span className={`flex-shrink-0 text-xs font-semibold px-2 py-0.5 rounded-md ${priority.bg} ${priority.text}`}>
                      {priority.label}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
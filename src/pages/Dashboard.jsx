import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Users, TrendingUp, Target, CheckSquare, RefreshCw, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import StatCard from '@/components/shared/StatCard';
import PageHeader from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const SOURCE_COLORS = {
  facebook: '#3b82f6',
  instagram: '#ec4899',
  linkedin: '#0ea5e9',
  tiktok: '#a855f7',
  website: '#22c55e',
  manual: '#6b7280',
  other: '#f97316',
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

  // Source breakdown
  const sourceData = Object.entries(
    leads.reduce((acc, lead) => {
      const src = lead.source || 'other';
      acc[src] = (acc[src] || 0) + 1;
      return acc;
    }, {})
  ).map(([source, count]) => ({
    name: SOURCE_LABELS[source] || source,
    value: count,
    color: SOURCE_COLORS[source] || '#6b7280',
  }));

  // Status breakdown for bar chart
  const statusData = [
    { name: 'חדש', value: newLeads, fill: '#3b82f6' },
    { name: 'בטיפול', value: inProgress, fill: '#f59e0b' },
    { name: 'מתאים', value: leads.filter(l => l.status === 'qualified').length, fill: '#8b5cf6' },
    { name: 'סגור', value: closedWon, fill: '#22c55e' },
    { name: 'אבד', value: leads.filter(l => l.status === 'closed_lost').length, fill: '#ef4444' },
  ];

  // Recent leads
  const recentLeads = leads.slice(0, 5);

  return (
    <div dir="rtl">
      <PageHeader
        title="דשבורד"
        subtitle={`עדכון אחרון: ${lastRefresh.toLocaleTimeString('he-IL')}`}
        actions={
          <Button onClick={loadData} variant="outline" size="sm" className="gap-2">
            <RefreshCw className="w-4 h-4" />
            רענן
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="סה״כ לידים" value={leads.length} icon={Users} color="blue" trend="up" trendValue={12} />
        <StatCard title="לידים חדשים" value={newLeads} icon={Zap} color="purple" subtitle="ממתינים לטיפול" />
        <StatCard title="סגירות" value={closedWon} icon={TrendingUp} color="green" trend="up" trendValue={8} />
        <StatCard title="משימות פתוחות" value={pendingTasks} icon={CheckSquare} color="orange" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Bar chart - status */}
        <div className="lg:col-span-2 bg-card rounded-2xl p-6 shadow-sm border border-border">
          <h3 className="font-bold text-foreground mb-4">סטטוס לידים</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={statusData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12, fontFamily: 'Heebo' }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fontFamily: 'Heebo' }} width={60} />
              <Tooltip contentStyle={{ fontFamily: 'Heebo', direction: 'rtl', borderRadius: '12px' }} />
              <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                {statusData.map((entry, index) => (
                  <Cell key={index} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie - sources */}
        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
          <h3 className="font-bold text-foreground mb-4">מקורות לידים</h3>
          {sourceData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={sourceData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                    {sourceData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontFamily: 'Heebo', direction: 'rtl', borderRadius: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-2">
                {sourceData.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                      <span className="text-muted-foreground">{item.name}</span>
                    </span>
                    <span className="font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-40 text-muted-foreground text-sm">
              אין נתונים עדיין
            </div>
          )}
        </div>
      </div>

      {/* Recent Leads & Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent leads */}
        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-foreground">לידים אחרונים</h3>
            <Link to="/leads" className="text-sm text-primary hover:underline">הצג הכל</Link>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[1,2,3].map(i => <div key={i} className="h-12 bg-muted rounded-xl animate-pulse" />)}
            </div>
          ) : recentLeads.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-8">אין לידים עדיין</p>
          ) : (
            <div className="space-y-3">
              {recentLeads.map(lead => (
                <div key={lead.id} className="flex items-center justify-between p-3 bg-muted/40 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                      {lead.name?.[0] || '?'}
                    </div>
                    <div>
                      <p className="font-medium text-sm text-foreground">{lead.name}</p>
                      <p className="text-xs text-muted-foreground">{lead.phone || lead.email || '—'}</p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {SOURCE_LABELS[lead.source] || lead.source || '—'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pending tasks */}
        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-foreground">משימות ממתינות</h3>
            <Link to="/tasks" className="text-sm text-primary hover:underline">הצג הכל</Link>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[1,2,3].map(i => <div key={i} className="h-12 bg-muted rounded-xl animate-pulse" />)}
            </div>
          ) : tasks.filter(t => t.status === 'pending').length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-8">אין משימות פתוחות</p>
          ) : (
            <div className="space-y-3">
              {tasks.filter(t => t.status === 'pending').slice(0, 5).map(task => (
                <div key={task.id} className="flex items-center gap-3 p-3 bg-muted/40 rounded-xl">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    task.priority === 'high' ? 'bg-red-500' : task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-foreground truncate">{task.title}</p>
                    {task.due_date && (
                      <p className="text-xs text-muted-foreground">
                        {new Date(task.due_date).toLocaleDateString('he-IL')}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
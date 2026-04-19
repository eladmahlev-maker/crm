import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Users, Globe, FileText, BarChart2, Eye, Search, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [websites, setWebsites] = useState([]);
  const [pages, setPages] = useState([]);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expandedUser, setExpandedUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const init = async () => {
      const me = await base44.auth.me();
      if (me?.role !== 'admin') { setLoading(false); return; }
      setIsAdmin(true);
      const [usersData, websitesData, pagesData, leadsData] = await Promise.all([
        base44.entities.User.list(),
        base44.entities.Website.list(),
        base44.entities.Page.list('-created_date', 500),
        base44.entities.Lead.list('-created_date', 500),
      ]);
      setUsers(usersData);
      setWebsites(websitesData);
      setPages(pagesData);
      setLeads(leadsData);
      setLoading(false);
    };
    init();
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-full">
      <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
    </div>
  );

  if (!isAdmin) return (
    <div className="flex items-center justify-center h-full text-muted-foreground">
      <div className="text-center">
        <div className="text-4xl mb-3">🔒</div>
        <p className="font-semibold">גישה לאדמינים בלבד</p>
      </div>
    </div>
  );

  const filteredUsers = users.filter(u =>
    !search || u.email?.includes(search) || u.full_name?.includes(search)
  );

  const getUserData = (userEmail) => ({
    websites: websites.filter(w => w.created_by === userEmail),
    pages: pages.filter(p => p.created_by === userEmail),
    leads: leads.filter(l => l.created_by === userEmail),
  });

  const totalStats = [
    { label: 'משתמשים', value: users.length, icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'אתרים', value: websites.length, icon: Globe, color: 'text-indigo-500', bg: 'bg-indigo-50' },
    { label: 'דפים', value: pages.length, icon: FileText, color: 'text-violet-500', bg: 'bg-violet-50' },
    { label: 'לידים', value: leads.length, icon: BarChart2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto" dir="rtl">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-black text-foreground">לוח בקרה - אדמין</h1>
        <p className="text-sm text-muted-foreground mt-1">ניהול מרכזי של כל המשתמשים והנתונים במערכת</p>
      </div>

      {/* Totals */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {totalStats.map(s => (
          <div key={s.label} className="bg-card rounded-2xl border border-border p-4 flex items-center gap-3 shadow-card">
            <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center shrink-0`}>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <div>
              <div className="text-2xl font-black text-foreground tabular-nums">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="חפש לפי שם או אימייל..."
          className="pr-9"
        />
      </div>

      {/* Users list */}
      <div className="space-y-3">
        {filteredUsers.map(user => {
          const ud = getUserData(user.email);
          const isExpanded = expandedUser === user.id;
          return (
            <div key={user.id} className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
              {/* User row */}
              <div
                className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-muted/30 transition-colors"
                onClick={() => setExpandedUser(isExpanded ? null : user.id)}
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {user.full_name?.[0] || user.email?.[0] || '?'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm text-foreground truncate">{user.full_name || '—'}</div>
                  <div className="text-xs text-muted-foreground truncate">{user.email}</div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${user.role === 'admin' ? 'bg-red-100 text-red-600' : 'bg-secondary text-secondary-foreground'}`}>
                    {user.role || 'user'}
                  </span>
                  <div className="flex gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Globe className="w-3 h-3" />{ud.websites.length}</span>
                    <span className="flex items-center gap-1"><FileText className="w-3 h-3" />{ud.pages.length}</span>
                    <span className="flex items-center gap-1"><BarChart2 className="w-3 h-3" />{ud.leads.length}</span>
                  </div>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                </div>
              </div>

              {/* Expanded details */}
              {isExpanded && (
                <div className="border-t border-border px-4 py-3 bg-muted/20 space-y-3">
                  {/* Websites */}
                  {ud.websites.length > 0 && (
                    <div>
                      <p className="text-xs font-bold text-muted-foreground mb-2 flex items-center gap-1"><Globe className="w-3 h-3" /> אתרים ({ud.websites.length})</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {ud.websites.map(w => (
                          <div key={w.id} className="bg-card border border-border rounded-xl p-2.5 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-foreground truncate">{w.name}</div>
                              <div className="text-[10px] text-muted-foreground">{w.domain || 'ללא דומיין'} · {w.views || 0} צפיות</div>
                            </div>
                            <div className="flex gap-1.5 shrink-0">
                              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${w.is_published ? 'bg-emerald-100 text-emerald-600' : 'bg-secondary text-muted-foreground'}`}>
                                {w.is_published ? 'פורסם' : 'טיוטה'}
                              </span>
                              <a href={`/website-builder?id=${w.id}`} target="_blank" rel="noopener noreferrer" className="p-1 text-muted-foreground hover:text-indigo-500 transition-colors">
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Leads */}
                  {ud.leads.length > 0 && (
                    <div>
                      <p className="text-xs font-bold text-muted-foreground mb-2 flex items-center gap-1"><BarChart2 className="w-3 h-3" /> לידים ({ud.leads.length})</p>
                      <div className="space-y-1.5">
                        {ud.leads.slice(0, 5).map(l => (
                          <div key={l.id} className="bg-card border border-border rounded-xl px-3 py-2 flex items-center justify-between">
                            <div>
                              <span className="text-xs font-semibold text-foreground">{l.name}</span>
                              <span className="text-xs text-muted-foreground mx-2">{l.phone || l.email || ''}</span>
                            </div>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                              l.status === 'new' ? 'bg-blue-100 text-blue-600' :
                              l.status === 'qualified' ? 'bg-emerald-100 text-emerald-600' :
                              'bg-secondary text-muted-foreground'
                            }`}>{l.status}</span>
                          </div>
                        ))}
                        {ud.leads.length > 5 && <p className="text-[10px] text-muted-foreground text-center">ועוד {ud.leads.length - 5} לידים...</p>}
                      </div>
                    </div>
                  )}

                  {ud.websites.length === 0 && ud.leads.length === 0 && (
                    <p className="text-xs text-muted-foreground text-center py-2">אין נתונים למשתמש זה</p>
                  )}
                </div>
              )}
            </div>
          );
        })}
        {filteredUsers.length === 0 && (
          <div className="text-center py-12 text-muted-foreground text-sm">לא נמצאו משתמשים</div>
        )}
      </div>
    </div>
  );
}
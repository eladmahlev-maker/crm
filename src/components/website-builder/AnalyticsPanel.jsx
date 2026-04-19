import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { BarChart2, Eye, Users, TrendingUp, MousePointer } from 'lucide-react';

function StatCard({ icon: Icon, label, value, color }) {
  // eslint-disable-next-line no-unused-vars
  return (
    <div className="bg-gray-800/60 border border-gray-700/50 rounded-xl p-3 flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}20` }}>
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      <div>
        <div className="text-lg font-black text-white">{value ?? '–'}</div>
        <div className="text-[10px] text-gray-500 font-medium">{label}</div>
      </div>
    </div>
  );
}

export default function AnalyticsPanel({ websiteId, pages }) {
  const [website, setWebsite] = useState(null);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [sites, leadsData] = await Promise.all([
        base44.entities.Website.filter({ id: websiteId }),
        base44.entities.Lead.filter({ source: 'website' }, '-created_date', 50),
      ]);
      setWebsite(sites[0]);
      setLeads(leadsData);
      setLoading(false);
    };
    if (websiteId) load();
  }, [websiteId]);

  const totalViews = website?.views || 0;
  const totalPageViews = pages?.reduce((s, p) => s + (p.views || 0), 0) || 0;
  const totalLeads = leads.length;
  const convRate = totalViews > 0 ? ((totalLeads / totalViews) * 100).toFixed(1) : '0.0';

  // Top pages by views
  const topPages = [...(pages || [])].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5);
  const maxViews = topPages[0]?.views || 1;

  if (loading) {
    return <div className="flex items-center justify-center h-32 text-gray-600 text-xs">טוען נתונים...</div>;
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto p-3 space-y-4" dir="rtl">
      <div className="grid grid-cols-2 gap-2">
        <StatCard icon={Eye} label="צפיות באתר" value={totalViews.toLocaleString()} color="#6366f1" />
        <StatCard icon={Users} label="לידים מהאתר" value={totalLeads} color="#22c55e" />
        <StatCard icon={TrendingUp} label="המרה %" value={`${convRate}%`} color="#f59e0b" />
        <StatCard icon={MousePointer} label="צפיות עמודים" value={totalPageViews.toLocaleString()} color="#06b6d4" />
      </div>

      {/* Top Pages */}
      {topPages.length > 0 && (
        <div>
          <p className="text-[10px] font-bold text-gray-500 uppercase mb-2 flex items-center gap-1">
            <BarChart2 className="w-3 h-3" /> עמודים מובילים
          </p>
          <div className="space-y-2">
            {topPages.map(page => (
              <div key={page.id}>
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-xs text-gray-300 truncate max-w-[140px]">{page.title}</span>
                  <span className="text-xs text-gray-500 font-mono">{(page.views || 0).toLocaleString()}</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${((page.views || 0) / maxViews) * 100}%`,
                      background: 'linear-gradient(90deg, #6366f1, #a855f7)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Leads */}
      {leads.length > 0 && (
        <div>
          <p className="text-[10px] font-bold text-gray-500 uppercase mb-2">לידים אחרונים מהאתר</p>
          <div className="space-y-1.5">
            {leads.slice(0, 5).map(lead => (
              <div key={lead.id} className="bg-gray-800/50 border border-gray-700/40 rounded-xl px-3 py-2 flex items-center justify-between">
                <span className="text-xs text-gray-300 font-medium">{lead.name}</span>
                <span className="text-[10px] text-gray-600">{lead.phone || lead.email || ''}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {leads.length === 0 && totalViews === 0 && (
        <div className="text-center py-8 text-gray-600 text-xs border border-dashed border-gray-800 rounded-xl">
          <BarChart2 className="w-8 h-8 mx-auto mb-2 opacity-20" />
          נתונים יופיעו כאשר יהיו צפיות באתר
        </div>
      )}
    </div>
  );
}
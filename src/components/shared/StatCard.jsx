import { TrendingUp, TrendingDown } from 'lucide-react';

const COLOR_MAP = {
  blue:   { bg: 'bg-blue-50',    icon: 'text-blue-600',   ring: 'ring-blue-100',  dot: 'bg-blue-500' },
  indigo: { bg: 'bg-indigo-50',  icon: 'text-indigo-600', ring: 'ring-indigo-100', dot: 'bg-indigo-500' },
  purple: { bg: 'bg-violet-50',  icon: 'text-violet-600', ring: 'ring-violet-100', dot: 'bg-violet-500' },
  green:  { bg: 'bg-emerald-50', icon: 'text-emerald-600',ring: 'ring-emerald-100',dot: 'bg-emerald-500' },
  orange: { bg: 'bg-amber-50',   icon: 'text-amber-600',  ring: 'ring-amber-100',  dot: 'bg-amber-500' },
  red:    { bg: 'bg-red-50',     icon: 'text-red-600',    ring: 'ring-red-100',    dot: 'bg-red-500' },
};

export default function StatCard({ title, value, icon: Icon, color = 'indigo', trend, trendValue, subtitle }) {
  const c = COLOR_MAP[color] || COLOR_MAP.indigo;

  return (
    <div className="bg-card rounded-2xl p-5 shadow-card border border-border hover:shadow-card-hover transition-all duration-200 group cursor-default">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.bg} ring-1 ${c.ring} transition-transform duration-200 group-hover:scale-105`}>
          {Icon && <Icon className={`w-5 h-5 ${c.icon}`} strokeWidth={1.75} />}
        </div>
        {trend && trendValue !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
            {trend === 'up'
              ? <TrendingUp className="w-3 h-3" />
              : <TrendingDown className="w-3 h-3" />}
            {trendValue}%
          </div>
        )}
      </div>

      <div>
        <p className="text-2xl font-bold text-foreground tabular-nums leading-none">{value?.toLocaleString()}</p>
        <p className="text-sm font-medium text-muted-foreground mt-1.5">{title}</p>
        {subtitle && <p className="text-xs text-muted-foreground/70 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}
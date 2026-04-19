import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, FileText, Calendar,
  BarChart3, Settings, Zap, Target, CheckSquare, LogOut, Globe
} from 'lucide-react';
import { base44 } from '@/api/base44Client';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'דשבורד' },
  { path: '/leads', icon: Users, label: 'לידים' },
  { path: '/tasks', icon: CheckSquare, label: 'משימות' },
  { path: '/content', icon: Calendar, label: 'תוכן & לו"ז' },
  { path: '/landing-pages', icon: FileText, label: 'דפי נחיתה' },
  { path: '/websites', icon: Globe, label: 'בונה אתרים' },
  { path: '/campaigns', icon: Target, label: 'קמפיינים' },
  { path: '/reports', icon: BarChart3, label: 'דוחות' },
  { path: '/automation', icon: Zap, label: 'אוטומציות' },
  { path: '/settings', icon: Settings, label: 'הגדרות' },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="fixed right-0 top-0 h-full w-64 flex flex-col z-40" style={{ background: 'linear-gradient(180deg, hsl(226,45%,10%) 0%, hsl(234,42%,13%) 60%, hsl(250,38%,14%) 100%)', boxShadow: '4px 0 32px rgba(0,0,0,0.3)' }}>
      
      {/* Logo */}
      <div className="px-5 py-5 mb-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-glow flex-shrink-0" style={{ background: 'linear-gradient(135deg, hsl(234,89%,60%), hsl(262,83%,62%))' }}>
            <Zap className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-white font-bold text-base leading-none tracking-tight">ה-CRM</h1>
            <p className="text-white/40 text-xs mt-0.5 font-normal">מערכת ניהול לידים</p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-5 h-px bg-white/8 mb-3" />

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 group relative cursor-pointer ${
                isActive
                  ? 'text-white'
                  : 'text-white/50 hover:text-white/90 hover:bg-white/6'
              }`}
              style={isActive ? {
                background: 'rgba(255,255,255,0.1)',
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
              } : {}}
            >
              {/* Active indicator */}
              {isActive && (
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-l-full" style={{ background: 'linear-gradient(180deg, hsl(234,89%,70%), hsl(262,83%,72%))' }} />
              )}
              <Icon className={`w-4.5 h-4.5 flex-shrink-0 transition-colors duration-150 ${isActive ? 'text-white' : 'text-white/40 group-hover:text-white/70'}`} strokeWidth={isActive ? 2 : 1.75} />
              <span className={`text-sm font-medium tracking-tight ${isActive ? 'text-white' : ''}`}>{item.label}</span>
              {isActive && (
                <span className="mr-auto w-1.5 h-1.5 rounded-full bg-white/40 flex-shrink-0" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Divider */}
      <div className="mx-5 h-px bg-white/8 mt-3" />

      {/* Footer */}
      <div className="px-3 py-4">
        <button
          onClick={() => base44.auth.logout()}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-white/40 hover:text-white/80 hover:bg-white/6 transition-all duration-150 cursor-pointer"
          aria-label="התנתקות מהמערכת"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" strokeWidth={1.75} />
          <span className="font-medium text-sm">התנתקות</span>
        </button>
      </div>
    </aside>
  );
}
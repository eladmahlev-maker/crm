import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Users, FileText, Calendar, 
  BarChart3, Settings, Zap, Target, CheckSquare, LogOut
} from 'lucide-react';
import { base44 } from '@/api/base44Client';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'דשבורד' },
  { path: '/leads', icon: Users, label: 'לידים' },
  { path: '/tasks', icon: CheckSquare, label: 'משימות' },
  { path: '/content', icon: Calendar, label: 'תוכן & לו"ז' },
  { path: '/landing-pages', icon: FileText, label: 'דפי נחיתה' },
  { path: '/campaigns', icon: Target, label: 'קמפיינים' },
  { path: '/reports', icon: BarChart3, label: 'דוחות' },
  { path: '/automation', icon: Zap, label: 'אוטומציות' },
  { path: '/settings', icon: Settings, label: 'הגדרות' },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="fixed right-0 top-0 h-full w-64 bg-navy flex flex-col z-40 shadow-2xl">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-glow">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-none">ה-CRM</h1>
            <p className="text-white/40 text-xs mt-0.5">מערכת ניהול לידים</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'bg-primary text-white shadow-glow'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-white/60 group-hover:text-white'}`} />
              <span className="font-medium text-sm">{item.label}</span>
              {isActive && <div className="mr-auto w-1.5 h-1.5 rounded-full bg-white/60" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-white/10">
        <button
          onClick={() => base44.auth.logout()}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">התנתקות</span>
        </button>
      </div>
    </aside>
  );
}
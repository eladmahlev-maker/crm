import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, FileText, Calendar,
  BarChart3, Settings, Zap, Target, CheckSquare, LogOut, Globe, Menu, X, ShieldCheck, GraduationCap, ShoppingBag, MailOpen, Link2, Mail, Crown, DollarSign, ClipboardList, Rocket
} from 'lucide-react';
import { base44 } from '@/api/base44Client';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'דשבורד' },
  { path: '/leads', icon: Users, label: 'לידים' },
  { path: '/tasks', icon: CheckSquare, label: 'משימות' },
  { path: '/content', icon: Calendar, label: 'תוכן & לו"ז' },
  { path: '/landing-pages', icon: FileText, label: 'דפי נחיתה' },
  { path: '/websites', icon: Globe, label: 'בונה אתרים' },
  { path: '/campaigns', icon: Target, label: 'קמפיינים' },
  { path: '/reports', icon: BarChart3, label: 'דוחות' },
  { path: '/courses', icon: GraduationCap, label: 'קורסים' },
  { path: '/store', icon: ShoppingBag, label: 'ניהול חנות' },
  { path: '/email-campaigns', icon: MailOpen, label: 'דיוור' },
  { path: '/mailing-lists', icon: Mail, label: 'רשימות תפוצה' },
  { path: '/bio-pages', icon: Link2, label: 'דפי ביו' },
  { path: '/forms', icon: ClipboardList, label: 'טפסים וסקרים' },
  { path: '/automation', icon: Zap, label: 'אוטומציות' },
  { path: '/settings', icon: Settings, label: 'הגדרות' },
];

const sidebarStyle = {
  background: 'linear-gradient(180deg, hsl(226,45%,10%) 0%, hsl(234,42%,13%) 60%, hsl(250,38%,14%) 100%)',
  boxShadow: '4px 0 32px rgba(0,0,0,0.3)',
};

function NavContent({ onLinkClick }) {
  const location = useLocation();
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    base44.auth.me().then(me => setIsAdmin(me?.role === 'admin'));
  }, []);
  return (
    <>
      {/* Logo */}
      <div className="px-5 py-5 mb-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-glow flex-shrink-0" style={{ background: 'linear-gradient(135deg, hsl(234,89%,60%), hsl(262,83%,62%))' }}>
            <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-white font-bold text-base leading-none tracking-tight">ה-CRM</h1>
            <p className="text-white/40 text-xs mt-0.5 font-normal">מערכת ניהול לידים</p>
          </div>
        </div>
      </div>

      <div className="mx-5 h-px bg-white/8 mb-3" />

      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onLinkClick}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 group relative cursor-pointer ${
                isActive ? 'text-white' : 'text-white/50 hover:text-white/90 hover:bg-white/6'
              }`}
              style={isActive ? { background: 'rgba(255,255,255,0.1)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)' } : {}}
            >
              {isActive && (
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-l-full" style={{ background: 'linear-gradient(180deg, hsl(234,89%,70%), hsl(262,83%,72%))' }} />
              )}
              <Icon className={`w-4 h-4 flex-shrink-0 transition-colors duration-150 ${isActive ? 'text-white' : 'text-white/40 group-hover:text-white/70'}`} strokeWidth={isActive ? 2 : 1.75} />
              <span className={`text-sm font-medium tracking-tight ${isActive ? 'text-white' : ''}`}>{item.label}</span>
              {isActive && <span className="mr-auto w-1.5 h-1.5 rounded-full bg-white/40 flex-shrink-0" />}
            </Link>
          );
        })}
      </nav>

      <div className="mx-5 h-px bg-white/8 mt-3" />

      <div className="px-3 py-4 space-y-0.5">
        <Link
          to="/onboarding"
          onClick={onLinkClick}
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 group cursor-pointer ${
            location.pathname === '/onboarding' ? 'text-white' : 'text-emerald-400/70 hover:text-emerald-300 hover:bg-white/6'
          }`}
          style={location.pathname === '/onboarding' ? { background: 'rgba(16,185,129,0.1)', boxShadow: 'inset 0 0 0 1px rgba(16,185,129,0.12)' } : {}}
        >
          <Rocket className="w-4 h-4 flex-shrink-0 text-emerald-400" strokeWidth={1.75} />
          <span className="font-medium text-sm">אשף ההתחלה</span>
        </Link>
        {isAdmin && (
          <Link
            to="/plan-selection"
            onClick={onLinkClick}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 group cursor-pointer ${
              location.pathname === '/plan-selection' ? 'text-white' : 'text-amber-400/70 hover:text-amber-300 hover:bg-white/6'
            }`}
            style={location.pathname === '/plan-selection' ? { background: 'rgba(255,200,0,0.1)', boxShadow: 'inset 0 0 0 1px rgba(255,200,0,0.12)' } : {}}
          >
            <Crown className="w-4 h-4 flex-shrink-0 text-amber-400" strokeWidth={1.75} />
            <span className="font-medium text-sm">תוכנית הלקוח</span>
          </Link>
        )}
        {isAdmin && (
          <Link
            to="/plan-manager"
            onClick={onLinkClick}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 group cursor-pointer ${
              location.pathname === '/plan-manager' ? 'text-white' : 'text-amber-400/70 hover:text-amber-300 hover:bg-white/6'
            }`}
            style={location.pathname === '/plan-manager' ? { background: 'rgba(255,200,0,0.1)', boxShadow: 'inset 0 0 0 1px rgba(255,200,0,0.12)' } : {}}
          >
            <DollarSign className="w-4 h-4 flex-shrink-0 text-amber-400" strokeWidth={1.75} />
            <span className="font-medium text-sm">ניהול תוכניות</span>
          </Link>
        )}
        {isAdmin && (
          <Link
            to="/admin-panel"
            onClick={onLinkClick}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all duration-150 group cursor-pointer ${
              location.pathname === '/admin-panel' ? 'text-white' : 'text-amber-400/70 hover:text-amber-300 hover:bg-white/6'
            }`}
            style={location.pathname === '/admin-panel' ? { background: 'rgba(255,200,0,0.1)', boxShadow: 'inset 0 0 0 1px rgba(255,200,0,0.12)' } : {}}
          >
            <ShieldCheck className="w-4 h-4 flex-shrink-0 text-amber-400" strokeWidth={1.75} />
            <span className="font-medium text-sm">ניהול אדמין</span>
          </Link>
        )}
        <button
          onClick={() => base44.auth.logout()}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-white/40 hover:text-white/80 hover:bg-white/6 transition-all duration-150 cursor-pointer"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" strokeWidth={1.75} />
          <span className="font-medium text-sm">התנתקות</span>
        </button>
      </div>
    </>
  );
}

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 right-0 left-0 h-14 z-50 flex items-center justify-between px-4" style={sidebarStyle}>
        <button onClick={() => setMobileOpen(true)} className="p-2 text-white/70 hover:text-white transition-colors">
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, hsl(234,89%,60%), hsl(262,83%,62%))' }}>
            <Zap className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-white font-bold text-sm">ה-CRM</span>
        </div>
        <div className="w-9" /> {/* spacer */}
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex" dir="rtl">
          <div className="w-64 flex flex-col h-full" style={sidebarStyle}>
            <div className="flex items-center justify-between px-4 pt-4 pb-2">
              <span className="text-white/50 text-xs font-medium">תפריט ניווט</span>
              <button onClick={() => setMobileOpen(false)} className="p-1.5 text-white/50 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-col flex-1 overflow-hidden">
              <NavContent onLinkClick={() => setMobileOpen(false)} />
            </div>
          </div>
          <div className="flex-1 bg-black/50" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed right-0 top-0 h-full w-64 flex-col z-40" style={sidebarStyle}>
        <NavContent onLinkClick={() => {}} />
      </aside>
    </>
  );
}
import { useState, useEffect } from 'react';
import { Zap, Menu, X } from 'lucide-react';

const LINKS = [
  { label: 'פיצ׳רים', href: '#features' },
  { label: 'תמחור', href: '#pricing' },
  { label: 'לקוחות', href: '#testimonials' },
  { label: 'שאלות', href: '#faq' },
];

export default function LandingNav({ onLogin }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(3,7,18,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      transition: 'all 0.3s ease',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: 'linear-gradient(135deg, #6366f1, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 24px rgba(99,102,241,0.5)' }}>
            <Zap size={18} color="#fff" strokeWidth={2.5} />
          </div>
          <span style={{ fontSize: 20, fontWeight: 900, letterSpacing: '-0.03em', color: '#fff' }}>WiserPage</span>
        </div>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="hidden md:flex">
          {LINKS.map(l => (
            <a key={l.href} href={l.href} style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, fontWeight: 600, textDecoration: 'none', transition: 'color 0.2s', letterSpacing: '-0.01em' }}
              onMouseEnter={e => e.target.style.color = '#fff'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
            >{l.label}</a>
          ))}
        </div>

        {/* CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={onLogin} className="hidden md:inline-flex" style={{
            padding: '10px 28px', borderRadius: 12,
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            color: '#fff', border: 'none', fontSize: 14, fontWeight: 800,
            cursor: 'pointer', boxShadow: '0 4px 24px rgba(99,102,241,0.5)',
            transition: 'all 0.3s ease', letterSpacing: '-0.01em',
          }}
            onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 32px rgba(99,102,241,0.7)'; }}
            onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 24px rgba(99,102,241,0.5)'; }}
          >
            התחל בחינם →
          </button>
          <button onClick={onLogin} className="hidden md:inline-flex" style={{
            padding: '10px 22px', borderRadius: 12,
            background: 'rgba(255,255,255,0.06)',
            color: '#fff', border: '1px solid rgba(255,255,255,0.15)',
            fontSize: 14, fontWeight: 700,
            cursor: 'pointer',
            transition: 'all 0.2s ease', letterSpacing: '-0.01em',
            backdropFilter: 'blur(10px)',
          }}
            onMouseEnter={e => { e.target.style.background = 'rgba(255,255,255,0.12)'; e.target.style.borderColor = 'rgba(255,255,255,0.3)'; }}
            onMouseLeave={e => { e.target.style.background = 'rgba(255,255,255,0.06)'; e.target.style.borderColor = 'rgba(255,255,255,0.15)'; }}
          >
            התחברות
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden" style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: 8 }}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ background: 'rgba(3,7,18,0.96)', backdropFilter: 'blur(20px)', padding: '20px 24px 28px', borderTop: '1px solid rgba(255,255,255,0.06)' }} className="md:hidden">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {LINKS.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, fontWeight: 600, textDecoration: 'none' }}>{l.label}</a>
            ))}
            <button onClick={onLogin} style={{ marginTop: 8, padding: '12px', borderRadius: 12, background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff', border: 'none', fontSize: 15, fontWeight: 800, cursor: 'pointer' }}>
              התחל בחינם →
            </button>
            <button onClick={onLogin} style={{ padding: '12px', borderRadius: 12, background: 'rgba(255,255,255,0.06)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>
              התחברות
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
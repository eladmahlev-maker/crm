import { Zap, ArrowLeft, Play } from 'lucide-react';

export default function LandingHero({ onLogin }) {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', padding: '160px 24px 120px', textAlign: 'center' }}>
      {/* Background effects */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #030712 0%, #0c1222 50%, #110c24 100%)' }} />
      <div style={{ position: 'absolute', top: '-30%', right: '-10%', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)', filter: 'blur(60px)', animation: 'pl-float 12s ease-in-out infinite', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-20%', left: '-15%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)', filter: 'blur(60px)', animation: 'pl-float 15s ease-in-out infinite reverse', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '40%', left: '50%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)', filter: 'blur(40px)', animation: 'pl-pulse 5s ease-in-out infinite', pointerEvents: 'none' }} />
      {/* Grid */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '80px 80px', pointerEvents: 'none' }} />
      {/* Top shimmer */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)', backgroundSize: '200% 100%', animation: 'pl-shimmer 4s linear infinite' }} />

      <div style={{ position: 'relative', maxWidth: 860, margin: '0 auto', zIndex: 1 }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.25)',
          borderRadius: 100, padding: '8px 20px', marginBottom: 32,
          animation: 'pl-fade-up 0.6s ease-out both',
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#6366f1', boxShadow: '0 0 10px #6366f1' }} />
          <span style={{ fontSize: 13, fontWeight: 700, color: '#a5b4fc', letterSpacing: '0.04em' }}>go360 — מערכת מלאה לניהול העסק</span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 950, lineHeight: 1.06,
          letterSpacing: '-0.04em', marginBottom: 24,
          background: 'linear-gradient(135deg, #ffffff 0%, #e0e7ff 40%, #a5b4fc 70%, #6366f1 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          animation: 'pl-fade-up 0.6s ease-out 0.1s both',
        }}>
          רוצה מערכת מלאה<br />
          <span style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            לניהול העסק בהתאמה אישית?
          </span>
        </h1>

        {/* Subheadline */}
        <p style={{
          fontSize: 'clamp(1rem, 2.2vw, 1.25rem)', color: 'rgba(255,255,255,0.55)', lineHeight: 1.75,
          maxWidth: 620, margin: '0 auto 48px', fontWeight: 400,
          animation: 'pl-fade-up 0.6s ease-out 0.2s both',
        }}>
          אתר, דפי נחיתה, קורסים, CRM, דיוור ואוטומציות — מערכת אחת מותאמת אישית לעסק שלך.
          <br />הכל בדומיין שלך. בלי חודשי המתנה. בלי כאב ראש.
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap', animation: 'pl-fade-up 0.6s ease-out 0.3s both' }}>
          <button onClick={onLogin} style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            padding: '16px 40px', borderRadius: 14,
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            color: '#fff', border: 'none', fontSize: 17, fontWeight: 800,
            cursor: 'pointer', letterSpacing: '-0.01em',
            boxShadow: '0 0 0 1px rgba(99,102,241,0.3), 0 16px 60px rgba(99,102,241,0.45), inset 0 1px 0 rgba(255,255,255,0.15)',
            transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)'; e.currentTarget.style.boxShadow = '0 0 0 1px rgba(99,102,241,0.5), 0 24px 70px rgba(99,102,241,0.6), inset 0 1px 0 rgba(255,255,255,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = '0 0 0 1px rgba(99,102,241,0.3), 0 16px 60px rgba(99,102,241,0.45), inset 0 1px 0 rgba(255,255,255,0.15)'; }}
          >
            דבר איתנו עכשיו
            <ArrowLeft size={18} />
          </button>

          <button style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '16px 32px', borderRadius: 14,
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)',
            color: 'rgba(255,255,255,0.8)', fontSize: 16, fontWeight: 700,
            cursor: 'pointer', transition: 'all 0.2s',
            backdropFilter: 'blur(8px)',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)'; e.currentTarget.style.background = 'rgba(99,102,241,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
          >
            <Play size={16} fill="currentColor" />
            צפה בהדגמה
          </button>
        </div>

        {/* Trust line */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 32, flexWrap: 'wrap', animation: 'pl-fade-up 0.6s ease-out 0.4s both' }}>
          {['✓ התאמה אישית מלאה', '✓ דומיין משלך', '✓ הקמה מהירה'].map(t => (
            <span key={t} style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
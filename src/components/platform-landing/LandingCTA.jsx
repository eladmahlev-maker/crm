import { ArrowLeft, Sparkles } from 'lucide-react';

export default function LandingCTA({ onLogin }) {
  return (
    <section style={{ padding: '120px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Background */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #0c1222 0%, #1a0d33 50%, #0c1222 100%)' }} />
      <div style={{ position: 'absolute', top: '-30%', left: '20%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)', filter: 'blur(80px)', animation: 'pl-float 12s ease-in-out infinite', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-20%', right: '10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)', filter: 'blur(80px)', animation: 'pl-float 15s ease-in-out infinite reverse', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 100, padding: '8px 20px', marginBottom: 32 }}>
          <Sparkles size={14} color="#a5b4fc" />
          <span style={{ fontSize: 13, fontWeight: 700, color: '#a5b4fc' }}>מוכן להתחיל?</span>
        </div>

        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 950, letterSpacing: '-0.04em', lineHeight: 1.08, marginBottom: 20, color: '#fff' }}>
          תפסיק לחלום.<br />
          <span style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            תתחיל לבנות.
          </span>
        </h2>

        <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginBottom: 40, maxWidth: 520, marginInline: 'auto' }}>
          הצטרף לאלפי עסקים שכבר בנו את הנוכחות הדיגיטלית שלהם עם WiserPage. 14 יום חינם, ללא כרטיס אשראי.
        </p>

        <button onClick={onLogin} style={{
          display: 'inline-flex', alignItems: 'center', gap: 10,
          padding: '18px 48px', borderRadius: 16,
          background: 'linear-gradient(135deg, #6366f1, #a855f7)',
          color: '#fff', border: 'none', fontSize: 18, fontWeight: 900,
          cursor: 'pointer', letterSpacing: '-0.01em',
          boxShadow: '0 0 0 1px rgba(99,102,241,0.3), 0 20px 80px rgba(99,102,241,0.5), inset 0 1px 0 rgba(255,255,255,0.15)',
          transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
          animation: 'pl-glow 3s ease-in-out infinite',
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px) scale(1.03)'; e.currentTarget.style.boxShadow = '0 0 0 1px rgba(99,102,241,0.5), 0 28px 90px rgba(99,102,241,0.7), inset 0 1px 0 rgba(255,255,255,0.2)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = '0 0 0 1px rgba(99,102,241,0.3), 0 20px 80px rgba(99,102,241,0.5), inset 0 1px 0 rgba(255,255,255,0.15)'; }}
        >
          צור חשבון חינם עכשיו
          <ArrowLeft size={20} />
        </button>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 28, marginTop: 28, flexWrap: 'wrap' }}>
          {['✓ 14 יום חינם', '✓ ללא כרטיס אשראי', '✓ ביטול בכל עת', '✓ תמיכה בעברית'].map(t => (
            <span key={t} style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
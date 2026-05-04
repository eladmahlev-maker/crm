export default function LandingStats() {
  const stats = [
    { value: '10,000+', label: 'עסקים פעילים' },
    { value: '2.5M+', label: 'לידים שנוצרו' },
    { value: '99.9%', label: 'זמינות מערכת' },
    { value: '4.9/5', label: 'דירוג ממוצע' },
  ];

  return (
    <section style={{ padding: '80px 24px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(99,102,241,0.08) 0%, transparent 50%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 24, position: 'relative' }}>
        {stats.map((s, i) => (
          <div key={i} style={{
            textAlign: 'center', padding: '32px 20px',
            background: 'rgba(255,255,255,0.03)', borderRadius: 20,
            border: '1px solid rgba(255,255,255,0.06)',
            transition: 'all 0.3s ease',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.08)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.25)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <div style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 950, letterSpacing: '-0.04em', background: 'linear-gradient(135deg, #fff, #a5b4fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1 }}>
              {s.value}
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.4)', marginTop: 8, letterSpacing: '0.02em' }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
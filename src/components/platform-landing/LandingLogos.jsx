export default function LandingLogos() {
  const logos = ['פייסבוק', 'אינסטגרם', 'גוגל', 'טיקטוק', 'לינקדאין', 'יוטיוב', 'Stripe', 'WhatsApp'];
  return (
    <section style={{ padding: '48px 24px', borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)', background: 'rgba(255,255,255,0.015)' }}>
      <p style={{ textAlign: 'center', fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 24 }}>מתממשק עם הכלים שאתה כבר משתמש בהם</p>
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '20px 40px', maxWidth: 800, margin: '0 auto' }}>
        {logos.map(l => (
          <span key={l} style={{ fontSize: 15, fontWeight: 700, color: 'rgba(255,255,255,0.2)', letterSpacing: '-0.01em', transition: 'color 0.2s', cursor: 'default' }}
            onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
            onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.2)'}
          >{l}</span>
        ))}
      </div>
    </section>
  );
}
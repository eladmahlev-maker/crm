import { useState } from 'react';
import { base44 } from '@/api/base44Client';

export default function ContactBlock({ block, design, pageId }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await base44.entities.Lead.create({ name: form.name, phone: form.phone, email: form.email, notes: form.message, source: 'website', status: 'new' });
    setSubmitted(true);
  };

  const heroBg = `linear-gradient(135deg, ${design?.bgColor || '#050818'} 0%, ${design?.bgColor2 || '#1e1b4b'} 100%)`;
  const isLead = block.variant === 'lead';
  const isDark = isLead;
  const bg = isDark ? heroBg : (block.variant === 'with_info' ? '#fff' : lightBg);
  const titleColor = isDark ? '#fff' : darkText;
  const subtitleColor = isDark ? 'rgba(255,255,255,0.7)' : '#64748b';

  const inputStyle = {
    width: '100%', padding: '0.85rem 1.1rem',
    border: `1.5px solid ${isDark ? 'rgba(255,255,255,0.12)' : '#e2e8f0'}`,
    borderRadius: 12,
    background: isDark ? 'rgba(255,255,255,0.07)' : '#fff',
    color: isDark ? '#f8fafc' : darkText,
    fontSize: '0.93rem',
    fontFamily: `'${font}', sans-serif`,
    outline: 'none',
    boxSizing: 'border-box',
  };

  const fields = block.fields || ['name', 'phone'];
  const fieldLabels = { name: 'שם מלא *', phone: 'טלפון *', email: 'אימייל', message: 'הודעה' };

  return (
    <section id="lead-form" style={{ background: bg, padding: '96px 40px', fontFamily: `'${font}', sans-serif`, position: 'relative', overflow: 'hidden' }}>
      {isDark && <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 60% 30%, ${accent}18 0%, transparent 55%)`, pointerEvents: 'none' }} />}

      <div style={{ maxWidth: block.variant === 'with_info' ? 1000 : 580, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', gap: '4rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>

          {/* Info column (with_info variant) */}
          {block.variant === 'with_info' && (
            <div style={{ flex: 1, minWidth: 220 }}>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, color: darkText, marginBottom: '1rem', letterSpacing: '-0.025em' }}>{block.title}</h2>
              {block.subtitle && <p style={{ color: '#64748b', marginBottom: '2rem', lineHeight: 1.7 }}>{block.subtitle}</p>}
              {[
                block.phone && { icon: '📞', label: block.phone },
                block.email && { icon: '✉️', label: block.email },
                block.address && { icon: '📍', label: block.address },
                block.hours && { icon: '🕐', label: block.hours },
              ].filter(Boolean).map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '1.25rem' }}>{item.icon}</span>
                  <span style={{ color: '#475569', fontSize: '0.95rem' }}>{item.label}</span>
                </div>
              ))}
            </div>
          )}

          {/* Form */}
          <div style={{ flex: 1, minWidth: 280 }}>
            {block.variant !== 'with_info' && block.title && (
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 800, color: titleColor, letterSpacing: '-0.025em', marginBottom: '0.5rem' }}>{block.title}</h2>
                {block.subtitle && <p style={{ color: subtitleColor, fontSize: '1rem', lineHeight: 1.6 }}>{block.subtitle}</p>}
              </div>
            )}
            {submitted ? (
              <div style={{ background: isDark ? 'rgba(255,255,255,0.06)' : '#f0fdf4', border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #86efac', borderRadius: 16, padding: '2.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
                <h3 style={{ fontWeight: 700, color: titleColor, marginBottom: '0.5rem' }}>תודה!</h3>
                <p style={{ color: subtitleColor }}>נחזור אליך בהקדם.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ background: isDark ? 'rgba(255,255,255,0.06)' : '#fff', borderRadius: 16, padding: '2rem', border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0', boxShadow: isDark ? 'none' : '0 4px 24px rgba(0,0,0,0.06)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                  {fields.map(f => (
                    f === 'message' ? (
                      <textarea key={f} placeholder={fieldLabels[f]} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })}
                        style={{ ...inputStyle, minHeight: 100, resize: 'vertical' }} />
                    ) : (
                      <input key={f} type={f === 'email' ? 'email' : f === 'phone' ? 'tel' : 'text'}
                        placeholder={fieldLabels[f]} value={form[f]} required={f === 'name' || f === 'phone'}
                        onChange={e => setForm({ ...form, [f]: e.target.value })}
                        style={inputStyle} />
                    )
                  ))}
                  <button type="submit" style={{
                    width: '100%', padding: '1rem', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff',
                    borderRadius: 12, fontWeight: 700, fontSize: '1rem', border: 'none', cursor: 'pointer',
                    fontFamily: `'${font}', sans-serif`, boxShadow: `0 8px 24px ${accent}44`,
                  }}>
                    {block.cta || 'שלח'}
                  </button>
                  <p style={{ fontSize: '0.72rem', color: isDark ? 'rgba(255,255,255,0.3)' : '#94a3b8', textAlign: 'center' }}>🔒 הפרטים שלך מאובטחים</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
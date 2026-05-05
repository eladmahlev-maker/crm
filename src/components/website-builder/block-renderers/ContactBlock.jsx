import { useState } from 'react';
import { base44 } from '@/api/base44Client';

export default function ContactBlock({ block, design, pageId }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';
  const baseFont = `'${font}', sans-serif`;
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const fields = block.fields || ['name', 'phone'];
  const fieldLabels = { name: 'שם מלא *', phone: 'טלפון *', email: 'אימייל', message: 'הודעה' };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await base44.entities.Lead.create({ name: form.name, phone: form.phone, email: form.email, notes: form.message, source: 'website', status: 'new' });
    setSubmitted(true);
  };

  // Reusable input renderer
  const renderInputs = ({ inputStyle, btnStyle, ctaText, light = false }) => {
    if (submitted) {
      return (
        <div style={{ background: light ? 'rgba(255,255,255,0.1)' : '#f0fdf4', border: light ? '1px solid rgba(255,255,255,0.2)' : '1px solid #86efac', borderRadius: 16, padding: '2.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
          <h3 style={{ fontWeight: 800, color: light ? '#fff' : darkText, marginBottom: '0.5rem' }}>תודה!</h3>
          <p style={{ color: light ? 'rgba(255,255,255,0.8)' : '#64748b' }}>נחזור אליך בהקדם.</p>
        </div>
      );
    }
    return (
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {fields.map(f => (
          f === 'message' ? (
            <textarea key={f} placeholder={fieldLabels[f]} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} style={{ ...inputStyle, minHeight: 100, resize: 'vertical' }} />
          ) : (
            <input key={f} type={f === 'email' ? 'email' : f === 'phone' ? 'tel' : 'text'} placeholder={fieldLabels[f]} value={form[f]} required={f === 'name' || f === 'phone'} onChange={e => setForm({ ...form, [f]: e.target.value })} style={inputStyle} />
          )
        ))}
        <button type="submit" style={btnStyle}>{ctaText}</button>
        <p style={{ fontSize: '0.72rem', color: light ? 'rgba(255,255,255,0.5)' : '#94a3b8', textAlign: 'center', marginTop: '0.25rem' }}>🔒 הפרטים שלך מאובטחים</p>
      </form>
    );
  };

  // ─── 1. SIMPLE — light card centered ───
  if (block.variant === 'simple') {
    const inputStyle = { width: '100%', padding: '0.85rem 1.1rem', border: '1.5px solid #e2e8f0', borderRadius: 12, background: '#fff', color: darkText, fontSize: '0.93rem', fontFamily: baseFont, outline: 'none', boxSizing: 'border-box' };
    const btnStyle = { width: '100%', padding: '1rem', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 12, fontWeight: 700, fontSize: '1rem', border: 'none', cursor: 'pointer', fontFamily: baseFont, boxShadow: `0 8px 24px ${accent}44` };
    return (
      <section id="lead-form" style={{ background: lightBg, padding: '96px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          {block.title && <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 900, color: darkText, letterSpacing: '-0.03em', marginBottom: '0.5rem' }}>{block.title}</h2>
            {block.subtitle && <p style={{ color: '#64748b', fontSize: '1rem' }}>{block.subtitle}</p>}
          </div>}
          <div style={{ background: '#fff', borderRadius: 20, padding: '2.5rem', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 8px 30px rgba(0,0,0,0.06)' }}>
            {renderInputs({ inputStyle, btnStyle, ctaText: block.cta || 'שלח' })}
          </div>
        </div>
      </section>
    );
  }

  // ─── 2. WITH_INFO — split: info column + form ───
  if (block.variant === 'with_info') {
    const inputStyle = { width: '100%', padding: '0.85rem 1.1rem', border: '1.5px solid #e2e8f0', borderRadius: 12, background: '#fff', color: darkText, fontSize: '0.93rem', fontFamily: baseFont, outline: 'none', boxSizing: 'border-box' };
    const btnStyle = { width: '100%', padding: '1rem', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 12, fontWeight: 700, fontSize: '1rem', border: 'none', cursor: 'pointer', fontFamily: baseFont };
    return (
      <section id="lead-form" style={{ background: '#fff', padding: '96px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', gap: '4rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 260 }}>
            {block.title && <h2 style={{ fontSize: '2.2rem', fontWeight: 900, color: darkText, marginBottom: '1rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: '#64748b', marginBottom: '2rem', lineHeight: 1.7 }}>{block.subtitle}</p>}
            {[block.phone && { icon: '📞', label: block.phone }, block.email && { icon: '✉️', label: block.email }, block.address && { icon: '📍', label: block.address }, block.hours && { icon: '🕐', label: block.hours }].filter(Boolean).map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', padding: '0.85rem', background: lightBg, borderRadius: 12 }}>
                <span style={{ fontSize: '1.25rem' }}>{item.icon}</span>
                <span style={{ color: '#475569', fontSize: '0.95rem' }}>{item.label}</span>
              </div>
            ))}
          </div>
          <div style={{ flex: 1, minWidth: 280 }}>
            <div style={{ background: lightBg, borderRadius: 20, padding: '2rem', border: '1px solid rgba(0,0,0,0.05)' }}>
              {renderInputs({ inputStyle, btnStyle, ctaText: block.cta || 'שלח' })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ─── 3. LEAD — dark gradient hero-style ───
  if (block.variant === 'lead') {
    const heroBg = `linear-gradient(135deg, ${design?.bgColor || '#050818'} 0%, ${design?.bgColor2 || '#1e1b4b'} 100%)`;
    const inputStyle = { width: '100%', padding: '0.95rem 1.1rem', border: '1.5px solid rgba(255,255,255,0.12)', borderRadius: 12, background: 'rgba(255,255,255,0.07)', color: '#fff', fontSize: '0.95rem', fontFamily: baseFont, outline: 'none', boxSizing: 'border-box' };
    const btnStyle = { width: '100%', padding: '1.05rem', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 12, fontWeight: 700, fontSize: '1rem', border: 'none', cursor: 'pointer', fontFamily: baseFont, boxShadow: `0 12px 40px ${accent}55` };
    return (
      <section id="lead-form" style={{ background: heroBg, padding: '110px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(ellipse at 60% 30%, ${accent}33 0%, transparent 55%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 580, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {block.title && <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', marginBottom: '0.5rem' }}>{block.title}</h2>
            {block.subtitle && <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem' }}>{block.subtitle}</p>}
          </div>}
          <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 20, padding: '2.5rem', border: '1px solid rgba(255,255,255,0.1)' }}>
            {renderInputs({ inputStyle, btnStyle, ctaText: block.cta || 'שלח', light: true })}
          </div>
        </div>
      </section>
    );
  }

  // ─── 4. GLASS — colorful gradient with glass form ───
  if (block.variant === 'glass') {
    const inputStyle = { width: '100%', padding: '0.95rem 1.1rem', border: '1.5px solid rgba(255,255,255,0.25)', borderRadius: 12, background: 'rgba(255,255,255,0.95)', color: darkText, fontSize: '0.95rem', fontFamily: baseFont, outline: 'none', boxSizing: 'border-box' };
    const btnStyle = { width: '100%', padding: '1.05rem', background: '#fff', color: accent, borderRadius: 12, fontWeight: 800, fontSize: '1rem', border: 'none', cursor: 'pointer', fontFamily: baseFont, boxShadow: '0 8px 30px rgba(0,0,0,0.15)' };
    return (
      <section id="lead-form" style={{ background: `linear-gradient(135deg, ${accent} 0%, #ec4899 100%)`, padding: '110px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-15%', right: '-10%', width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', filter: 'blur(80px)' }} />
        <div style={{ maxWidth: 560, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {block.title && <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', textShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>{block.title}</h2>
            {block.subtitle && <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.05rem', marginTop: '0.5rem' }}>{block.subtitle}</p>}
          </div>}
          <div style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(24px) saturate(180%)', WebkitBackdropFilter: 'blur(24px) saturate(180%)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 24, padding: '2.5rem', boxShadow: '0 30px 80px rgba(0,0,0,0.2)' }}>
            {renderInputs({ inputStyle, btnStyle, ctaText: block.cta || 'שלח', light: true })}
          </div>
        </div>
      </section>
    );
  }

  // ─── 5. SPLIT_IMAGE — image left, form right ───
  if (block.variant === 'split_image') {
    const inputStyle = { width: '100%', padding: '0.85rem 1.1rem', border: '1.5px solid #e2e8f0', borderRadius: 12, background: '#fff', color: darkText, fontSize: '0.93rem', fontFamily: baseFont, outline: 'none', boxSizing: 'border-box' };
    const btnStyle = { width: '100%', padding: '1rem', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 12, fontWeight: 700, fontSize: '1rem', border: 'none', cursor: 'pointer', fontFamily: baseFont };
    return (
      <section id="lead-form" style={{ background: '#fff', fontFamily: baseFont }}>
        <div style={{ display: 'flex', minHeight: 600, flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 400px', backgroundImage: block.image ? `url(${block.image})` : `linear-gradient(135deg, ${accent}, ${accent}88)`, backgroundSize: 'cover', backgroundPosition: 'center', minHeight: 300 }} />
          <div style={{ flex: '1 1 400px', padding: '5rem 3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {block.title && <h2 style={{ fontSize: '2.2rem', fontWeight: 900, color: darkText, marginBottom: '0.5rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: '#64748b', marginBottom: '2rem', fontSize: '1rem' }}>{block.subtitle}</p>}
            {renderInputs({ inputStyle, btnStyle, ctaText: block.cta || 'שלח' })}
          </div>
        </div>
      </section>
    );
  }

  // ─── 6. MINIMAL — pure white, super clean, underline inputs ───
  if (block.variant === 'minimal') {
    const inputStyle = { width: '100%', padding: '0.75rem 0', border: 'none', borderBottom: '2px solid #e2e8f0', background: 'transparent', color: darkText, fontSize: '1rem', fontFamily: baseFont, outline: 'none', boxSizing: 'border-box' };
    const btnStyle = { width: 'auto', padding: '1rem 3rem', background: darkText, color: '#fff', borderRadius: 0, fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.15em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', fontFamily: baseFont, alignSelf: 'flex-start' };
    return (
      <section id="lead-form" style={{ background: '#fff', padding: '120px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 540, margin: '0 auto' }}>
          {block.title && <h2 style={{ fontSize: '2.5rem', fontWeight: 300, color: darkText, marginBottom: '0.75rem', letterSpacing: '-0.04em' }}>{block.title}</h2>}
          <div style={{ width: 60, height: 2, background: darkText, marginBottom: '2.5rem' }} />
          {renderInputs({ inputStyle, btnStyle, ctaText: block.cta || 'שלח' })}
        </div>
      </section>
    );
  }

  // ─── 7. CARD_FLOATING — floating card with shadow ───
  if (block.variant === 'card_floating') {
    const inputStyle = { width: '100%', padding: '0.95rem 1.1rem', border: '2px solid #f1f5f9', borderRadius: 16, background: '#fff', color: darkText, fontSize: '0.95rem', fontFamily: baseFont, outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s' };
    const btnStyle = { width: '100%', padding: '1.1rem', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 16, fontWeight: 800, fontSize: '1.05rem', border: 'none', cursor: 'pointer', fontFamily: baseFont, boxShadow: `0 12px 40px ${accent}55`, marginTop: '0.5rem' };
    return (
      <section id="lead-form" style={{ background: lightBg, padding: '110px 40px', fontFamily: baseFont, position: 'relative' }}>
        <div style={{ maxWidth: 540, margin: '0 auto' }}>
          <div style={{ background: '#fff', borderRadius: 28, padding: '3rem', boxShadow: '0 40px 100px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.04)', position: 'relative' }}>
            <div style={{ position: 'absolute', top: -20, right: '50%', transform: 'translateX(50%)', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', padding: '0.5rem 1.5rem', borderRadius: 100, fontSize: '0.75rem', fontWeight: 800, boxShadow: `0 8px 20px ${accent}66` }}>📋 השאר פרטים</div>
            {block.title && <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: darkText, textAlign: 'center', marginTop: '1rem', marginBottom: '0.5rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: '#64748b', textAlign: 'center', marginBottom: '2rem', fontSize: '0.95rem' }}>{block.subtitle}</p>}
            {renderInputs({ inputStyle, btnStyle, ctaText: block.cta || 'שלח' })}
          </div>
        </div>
      </section>
    );
  }

  // ─── 8. DARK_PREMIUM — pure black, gold accents ───
  if (block.variant === 'dark_premium') {
    const inputStyle = { width: '100%', padding: '0.95rem 1.1rem', border: '1.5px solid rgba(255,255,255,0.15)', borderRadius: 12, background: 'rgba(255,255,255,0.04)', color: '#fff', fontSize: '0.95rem', fontFamily: baseFont, outline: 'none', boxSizing: 'border-box' };
    const btnStyle = { width: '100%', padding: '1.1rem', background: '#fff', color: '#000', borderRadius: 12, fontWeight: 800, fontSize: '1rem', border: 'none', cursor: 'pointer', fontFamily: baseFont, marginTop: '0.5rem' };
    return (
      <section id="lead-form" style={{ background: '#000', padding: '120px 40px', fontFamily: baseFont, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.06) 0%, transparent 60%), linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: 'auto, 60px 60px, 60px 60px', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', gap: '4rem', alignItems: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
          <div style={{ flex: 1, minWidth: 260 }}>
            <div style={{ display: 'inline-block', fontSize: '0.7rem', fontWeight: 700, color: accent, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>— Premium Contact —</div>
            {block.title && <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', marginBottom: '1rem', letterSpacing: '-0.03em', lineHeight: 1.1 }}>{block.title}</h2>}
            {block.subtitle && <p style={{ color: '#94a3b8', marginBottom: '2rem', lineHeight: 1.7 }}>{block.subtitle}</p>}
            {[block.phone && `📞 ${block.phone}`, block.email && `✉️ ${block.email}`].filter(Boolean).map((line, i) => (
              <p key={i} style={{ color: '#cbd5e1', fontSize: '0.95rem', marginBottom: '0.5rem' }}>{line}</p>
            ))}
          </div>
          <div style={{ flex: 1, minWidth: 280 }}>
            {renderInputs({ inputStyle, btnStyle, ctaText: block.cta || 'שלח', light: true })}
          </div>
        </div>
      </section>
    );
  }

  // ─── 9. MODERN — light bg, big bold typography ───
  if (block.variant === 'modern') {
    const inputStyle = { width: '100%', padding: '1rem 1.25rem', border: '2px solid transparent', borderRadius: 14, background: '#fff', color: darkText, fontSize: '0.95rem', fontFamily: baseFont, outline: 'none', boxSizing: 'border-box', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' };
    const btnStyle = { width: '100%', padding: '1.1rem', background: darkText, color: '#fff', borderRadius: 14, fontWeight: 800, fontSize: '1rem', border: 'none', cursor: 'pointer', fontFamily: baseFont };
    return (
      <section id="lead-form" style={{ background: lightBg, padding: '110px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            <div>
              {block.title && <h2 style={{ fontSize: '3rem', fontWeight: 900, color: darkText, marginBottom: '1rem', letterSpacing: '-0.04em', lineHeight: 1.05 }}>{block.title}</h2>}
              {block.subtitle && <p style={{ color: '#64748b', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '2rem' }}>{block.subtitle}</p>}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {[block.phone && { i: '📞', t: block.phone }, block.email && { i: '✉️', t: block.email }, block.address && { i: '📍', t: block.address }].filter(Boolean).map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ fontSize: '1.3rem' }}>{item.i}</span>
                    <span style={{ color: darkText, fontWeight: 600 }}>{item.t}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>{renderInputs({ inputStyle, btnStyle, ctaText: block.cta || 'שלח' })}</div>
          </div>
        </div>
      </section>
    );
  }

  // ─── 10. CENTERED_BOX — small focused card ───
  if (block.variant === 'centered_box') {
    const inputStyle = { width: '100%', padding: '0.9rem 1.1rem', border: `2px solid ${accent}22`, borderRadius: 12, background: '#fff', color: darkText, fontSize: '0.95rem', fontFamily: baseFont, outline: 'none', boxSizing: 'border-box' };
    const btnStyle = { width: '100%', padding: '1.1rem', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 12, fontWeight: 800, fontSize: '1rem', border: 'none', cursor: 'pointer', fontFamily: baseFont, boxShadow: `0 8px 24px ${accent}44`, marginTop: '0.5rem' };
    return (
      <section id="lead-form" style={{ background: `linear-gradient(180deg, ${lightBg} 0%, #fff 100%)`, padding: '110px 40px', fontFamily: baseFont }}>
        <div style={{ maxWidth: 480, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: `${accent}15`, border: `2px solid ${accent}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '1.75rem' }}>📨</div>
          {block.title && <h2 style={{ fontSize: '1.85rem', fontWeight: 900, color: darkText, marginBottom: '0.5rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
          {block.subtitle && <p style={{ color: '#64748b', marginBottom: '2rem', fontSize: '0.95rem', lineHeight: 1.6 }}>{block.subtitle}</p>}
          <div style={{ background: '#fff', borderRadius: 20, padding: '2rem', border: `2px solid ${accent}15`, boxShadow: `0 20px 60px ${accent}11` }}>
            {renderInputs({ inputStyle, btnStyle, ctaText: block.cta || 'שלח' })}
          </div>
        </div>
      </section>
    );
  }

  // Fallback
  const inputStyle = { width: '100%', padding: '0.85rem 1.1rem', border: '1.5px solid #e2e8f0', borderRadius: 12, background: '#fff', color: darkText, fontSize: '0.93rem', fontFamily: baseFont, outline: 'none', boxSizing: 'border-box' };
  const btnStyle = { width: '100%', padding: '1rem', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 12, fontWeight: 700, fontSize: '1rem', border: 'none', cursor: 'pointer', fontFamily: baseFont };
  return (
    <section id="lead-form" style={{ background: lightBg, padding: '96px 40px', fontFamily: baseFont }}>
      <div style={{ maxWidth: 560, margin: '0 auto' }}>
        {block.title && <h2 style={{ fontSize: '2rem', fontWeight: 900, color: darkText, textAlign: 'center', marginBottom: '0.5rem' }}>{block.title}</h2>}
        {block.subtitle && <p style={{ color: '#64748b', textAlign: 'center', marginBottom: '2rem' }}>{block.subtitle}</p>}
        <div style={{ background: '#fff', borderRadius: 16, padding: '2rem', border: '1px solid #e2e8f0' }}>
          {renderInputs({ inputStyle, btnStyle, ctaText: block.cta || 'שלח' })}
        </div>
      </div>
    </section>
  );
}
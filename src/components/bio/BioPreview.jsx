import { ExternalLink, Mail, Instagram, Facebook, Youtube, Twitter, Linkedin, Music, Phone, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { base44 } from '@/api/base44Client';

function ContactForm({ block, accentColor, btnStyle, textColor, recipientEmail, successMessage }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSending(true);
    try {
      if (recipientEmail) {
        await base44.integrations.Core.SendEmail({
          to: recipientEmail,
          subject: `פנייה חדשה מדף הביו — ${form.name}`,
          body: `שם: ${form.name}\nמייל: ${form.email}\nטלפון: ${form.phone || '—'}\nהודעה: ${form.message || '—'}`,
        });
      }
    } catch (_e) { /* silent */ }
    setSent(true);
    setSending(false);
  };

  const isDark = !textColor || textColor === '#ffffff' || textColor.startsWith('#f') === false;

  const inputStyle = {
    width: '100%', padding: '10px 14px', borderRadius: 10,
    background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
    border: isDark ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.15)',
    color: textColor || '#fff', fontSize: 14, boxSizing: 'border-box', outline: 'none',
    fontFamily: 'inherit', direction: 'rtl', textAlign: 'right',
  };

  if (sent) {
    return (
      <div style={{ textAlign: 'center', padding: '24px 0', color: accentColor || '#6366f1' }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>✅</div>
        <p style={{ fontWeight: 700, color: textColor || '#fff' }}>ההודעה נשלחה!</p>
        <p style={{ fontSize: 13, color: isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.5)', marginTop: 4 }}>
          {successMessage || 'נחזור אליך בהקדם'}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }} dir="rtl">
      <input style={inputStyle} placeholder="שם מלא *" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
      <input style={{ ...inputStyle }} type="email" placeholder="כתובת מייל *" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
      {block.show_phone !== false && (
        <input style={inputStyle} placeholder="טלפון" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
      )}
      {block.show_message !== false && (
        <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} placeholder="הודעה" value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
      )}
      <button
        type="submit"
        disabled={sending}
        style={{
          padding: '10px', background: accentColor || '#6366f1',
          color: '#fff', border: 'none', borderRadius: btnStyle?.borderRadius || 10,
          fontWeight: 700, fontSize: 14, cursor: 'pointer', opacity: sending ? 0.7 : 1,
          fontFamily: 'inherit',
        }}
      >
        {sending ? 'שולח...' : block.cta_text || 'שלח הודעה'}
      </button>
    </form>
  );
}

const SOCIAL_ICONS = {
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  twitter: Twitter,
  tiktok: Music,
  linkedin: Linkedin,
};

const SOCIAL_COLORS = {
  instagram: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
  facebook: '#1877f2',
  youtube: '#ff0000',
  twitter: '#1da1f2',
  tiktok: '#010101',
  linkedin: '#0077b5',
};

function getYouTubeId(url) {
  const m = url?.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
  return m ? m[1] : null;
}

// Product block component
function ProductBlock({ block, accentColor, btnStyle, textColor }) {
  const isDark = !textColor || textColor === '#ffffff';
  return (
    <div style={{
      display: 'flex', gap: 12, padding: '12px 16px',
      background: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.04)',
      border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.1)',
      borderRadius: btnStyle?.borderRadius || 12,
      alignItems: 'center',
    }}>
      {block.image_url ? (
        <img src={block.image_url} alt="" style={{ width: 64, height: 64, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }} />
      ) : (
        <div style={{ width: 64, height: 64, borderRadius: 8, background: `${accentColor}33`, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>
          🛍️
        </div>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontWeight: 700, fontSize: 14, color: textColor || '#fff', marginBottom: 2 }}>{block.label}</p>
        {block.description && <p style={{ fontSize: 12, color: isDark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.5)', marginBottom: 6 }}>{block.description}</p>}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          {block.price && <span style={{ fontWeight: 800, color: accentColor, fontSize: 15 }}>₪{block.price}</span>}
          <a href={block.url || '#'} target="_blank" rel="noopener noreferrer" style={{
            padding: '5px 14px', background: accentColor || '#6366f1',
            color: '#fff', borderRadius: btnStyle?.borderRadius ? Math.min(Number(String(btnStyle.borderRadius).replace('px','').replace('rem','') || 8) * 0.7, 20) + 'px' : 8,
            fontWeight: 700, fontSize: 12, textDecoration: 'none', display: 'inline-block',
          }}>
            הזמן עכשיו
          </a>
        </div>
      </div>
    </div>
  );
}

export default function BioPreview({ page, isPublic = false }) {
  const [clickedLinks, setClickedLinks] = useState({});
  const d = page?.design || {};
  const isDark = !d.textColor || d.textColor === '#ffffff' || d.textColor?.startsWith('#f') === false;

  const fontStyle = { fontFamily: d.fontFamily || 'Heebo, sans-serif' };

  const btnRadiusMap = { rounded: 12, pill: 999, square: 4 };
  const btnRadius = btnRadiusMap[d.btnStyle || 'rounded'];
  const btnStyle = { borderRadius: btnRadius };

  const handleLinkClick = async (block) => {
    if (isPublic && page?.id) {
      setClickedLinks(prev => ({ ...prev, [block.id]: true }));
      await base44.entities.BioPage.update(page.id, {
        total_clicks: (page.total_clicks || 0) + 1,
      });
    }
    if (block.url) window.open(block.url, '_blank');
  };

  if (!page) return null;

  const bg = d.bgGradient || d.bgColor || '#0f172a';
  const accent = d.accentColor || '#6366f1';
  const textColor = d.textColor || '#ffffff';
  const dimText = isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.5)';
  const blockBg = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)';
  const blockBorder = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)';

  return (
    <div
      dir="rtl"
      style={{
        minHeight: '100%',
        background: bg,
        color: textColor,
        ...fontStyle,
      }}
    >
      {/* Animated style block */}
      <style>{`
        @keyframes bio-float-orb {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(20px, -30px) scale(1.1); }
        }
        @keyframes bio-pulse-glow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.05); }
        }
        @keyframes bio-fade-up {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bio-shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes bio-avatar-glow {
          0%, 100% { box-shadow: 0 0 0 4px ${accent}22, 0 8px 32px rgba(0,0,0,0.3), 0 0 30px ${accent}44; }
          50% { box-shadow: 0 0 0 6px ${accent}33, 0 8px 40px rgba(0,0,0,0.4), 0 0 50px ${accent}77; }
        }
      `}</style>

      {/* Header hero area */}
      <div style={{
        position: 'relative',
        padding: '56px 20px 36px',
        textAlign: 'center',
        overflow: 'hidden',
      }}>
        {/* Floating orbs */}
        <div style={{ position: 'absolute', top: '-20%', left: '-10%', width: 220, height: 220, borderRadius: '50%', background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`, filter: 'blur(40px)', animation: 'bio-float-orb 8s ease-in-out infinite', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '10%', right: '-15%', width: 260, height: 260, borderRadius: '50%', background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)`, filter: 'blur(50px)', animation: 'bio-float-orb 10s ease-in-out infinite reverse', pointerEvents: 'none' }} />

        {/* Background decoration */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `radial-gradient(ellipse at 50% 0%, ${accent}40 0%, transparent 65%)`,
          pointerEvents: 'none',
        }} />

        {/* Subtle grid */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: isDark ? 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)' : 'linear-gradient(rgba(0,0,0,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.02) 1px, transparent 1px)', backgroundSize: '40px 40px', pointerEvents: 'none' }} />

        {/* Avatar with animated glow */}
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: 18, zIndex: 1, animation: 'bio-fade-up 0.5s ease-out both' }}>
          {/* Pulsing glow ring */}
          <div style={{ position: 'absolute', inset: -12, borderRadius: '50%', background: `radial-gradient(circle, ${accent}55 0%, transparent 60%)`, animation: 'bio-pulse-glow 3s ease-in-out infinite', pointerEvents: 'none' }} />
          {page.avatar_url ? (
            <img
              src={page.avatar_url}
              alt=""
              style={{
                position: 'relative',
                width: 104, height: 104, borderRadius: '50%', objectFit: 'cover',
                border: `3px solid ${accent}`,
                animation: 'bio-avatar-glow 3s ease-in-out infinite',
              }}
            />
          ) : (
            <div style={{
              position: 'relative',
              width: 104, height: 104, borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 38, fontWeight: 900, color: '#fff',
              background: `linear-gradient(135deg, ${accent}, ${accent}99)`,
              border: `3px solid ${accent}`,
              animation: 'bio-avatar-glow 3s ease-in-out infinite',
            }}>
              {page.display_name?.[0]?.toUpperCase() || '?'}
            </div>
          )}
          {/* Online indicator with pulse */}
          <div style={{
            position: 'absolute', bottom: 4, right: 4,
            width: 16, height: 16, borderRadius: '50%',
            background: '#22c55e',
            border: `3px solid ${d.bgColor || '#0f172a'}`,
            boxShadow: '0 0 12px rgba(34,197,94,0.8)',
            animation: 'bio-pulse-glow 2s ease-in-out infinite',
          }} />
        </div>

        <h1 style={{ position: 'relative', margin: '0 0 8px', fontSize: 26, fontWeight: 900, color: textColor, letterSpacing: '-0.02em', textShadow: isDark ? `0 2px 20px ${accent}44` : 'none', animation: 'bio-fade-up 0.5s ease-out 0.1s both' }}>
          {page.display_name}
        </h1>
        {page.bio && (
          <p style={{ position: 'relative', margin: 0, fontSize: 14.5, color: dimText, lineHeight: 1.65, maxWidth: 300, marginInline: 'auto', fontWeight: 500, animation: 'bio-fade-up 0.5s ease-out 0.2s both' }}>
            {page.bio}
          </p>
        )}
      </div>

      {/* Blocks */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 420, marginInline: 'auto', padding: '0 16px 60px' }}>
        {(page.blocks || []).map((block, i) => {
          switch (block.type) {
            case 'link':
              return (
                <button
                  key={i}
                  onClick={() => handleLinkClick(block)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '15px 22px', width: '100%', cursor: 'pointer',
                    background: blockBg,
                    border: `1.5px solid ${blockBorder}`,
                    color: textColor, fontWeight: 700, fontSize: 15,
                    textAlign: 'right',
                    transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    borderRadius: btnRadius,
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    animation: `bio-fade-up 0.4s ease-out ${0.05 * i}s both`,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.06)',
                    position: 'relative', overflow: 'hidden',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = `linear-gradient(135deg, ${accent}33 0%, ${accent}15 100%)`;
                    e.currentTarget.style.borderColor = `${accent}aa`;
                    e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
                    e.currentTarget.style.boxShadow = `0 12px 30px ${accent}33, 0 0 0 1px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.15)`;
                    const ic = e.currentTarget.querySelector('.bio-link-icon');
                    if (ic) ic.style.transform = 'scale(1.25) rotate(-8deg)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = blockBg;
                    e.currentTarget.style.borderColor = blockBorder;
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.06)';
                    const ic = e.currentTarget.querySelector('.bio-link-icon');
                    if (ic) ic.style.transform = 'scale(1) rotate(0)';
                  }}
                >
                  {block.icon && <span className="bio-link-icon" style={{ fontSize: 20, flexShrink: 0, transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)', display: 'inline-block' }}>{block.icon}</span>}
                  <span style={{ flex: 1 }}>{block.label}</span>
                  <ExternalLink size={13} style={{ opacity: 0.4, flexShrink: 0 }} />
                </button>
              );

            case 'text':
              return (
                <div
                  key={i}
                  style={{
                    padding: '14px 20px',
                    background: blockBg,
                    border: `1px solid ${blockBorder}`,
                    borderRadius: 14, fontSize: 14, lineHeight: 1.7,
                    color: dimText, textAlign: 'right',
                  }}
                >
                  {block.text}
                </div>
              );

            case 'video': {
              const ytId = getYouTubeId(block.url);
              if (!ytId) return null;
              return (
                <div key={i} style={{ borderRadius: 16, overflow: 'hidden', aspectRatio: '16/9', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
                  <iframe
                    src={`https://www.youtube.com/embed/${ytId}`}
                    style={{ width: '100%', height: '100%', border: 'none' }}
                    allowFullScreen
                    title={block.label || 'video'}
                  />
                </div>
              );
            }

            case 'social':
              return (
                <div key={i} style={{ display: 'flex', justifyContent: 'center', gap: 12, padding: '10px 0', animation: `bio-fade-up 0.4s ease-out ${0.05 * i}s both` }}>
                  {(block.links || []).map((s, j) => {
                    const Icon = SOCIAL_ICONS[s.platform] || ExternalLink;
                    const color = SOCIAL_COLORS[s.platform];
                    return (
                      <a
                        key={j}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          width: 46, height: 46, borderRadius: '50%',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          background: typeof color === 'string' && color.includes('gradient') ? color : (color || accent),
                          border: 'none',
                          color: '#fff',
                          transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
                          boxShadow: '0 4px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.2)',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.transform = 'translateY(-4px) scale(1.15) rotate(-8deg)';
                          e.currentTarget.style.boxShadow = `0 12px 28px rgba(0,0,0,0.4), 0 0 24px ${accent}66`;
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.transform = 'translateY(0) scale(1) rotate(0)';
                          e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.2)';
                        }}
                      >
                        <Icon size={18} />
                      </a>
                    );
                  })}
                </div>
              );

            case 'banner':
              return (
                <a key={i} href={block.url || '#'} target="_blank" rel="noopener noreferrer"
                  style={{ display: 'block', borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
                  <img src={block.image_url} alt={block.label || ''} style={{ width: '100%', objectFit: 'cover' }} />
                </a>
              );

            case 'email_form':
              return (
                <div key={i} style={{
                  background: blockBg,
                  border: `1.5px solid ${blockBorder}`,
                  borderRadius: 16, padding: '20px',
                  backdropFilter: 'blur(8px)',
                }}>
                  {block.label && <p style={{ fontWeight: 700, marginBottom: 12, fontSize: 15, textAlign: 'right', color: textColor }}>{block.label}</p>}
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      type="email"
                      placeholder="כתובת מייל שלך"
                      dir="rtl"
                      style={{
                        flex: 1, padding: '10px 14px', borderRadius: 10,
                        background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                        border: `1px solid ${blockBorder}`,
                        color: textColor, fontSize: 14, boxSizing: 'border-box',
                        outline: 'none',
                      }}
                    />
                    <button style={{
                      padding: '10px 16px', background: accent,
                      color: '#fff', border: 'none', borderRadius: 10,
                      fontWeight: 700, fontSize: 14, cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}>
                      {block.cta_text || 'הירשם'}
                    </button>
                  </div>
                </div>
              );

            case 'contact_form':
              return (
                <div key={i} style={{
                  background: blockBg,
                  border: `1.5px solid ${blockBorder}`,
                  borderRadius: 16, padding: '20px',
                  backdropFilter: 'blur(8px)',
                }}>
                  {block.label && <p style={{ fontWeight: 700, marginBottom: 14, fontSize: 15, textAlign: 'right', color: textColor }}>{block.label}</p>}
                  <ContactForm
                    block={block}
                    accentColor={accent}
                    btnStyle={btnStyle}
                    textColor={textColor}
                    recipientEmail={page.contact_form_recipient_email || page.created_by}
                    successMessage={page.contact_form_success_message}
                  />
                </div>
              );

            case 'product':
              return (
                <ProductBlock key={i} block={block} accentColor={accent} btnStyle={btnStyle} textColor={textColor} />
              );

            default:
              return null;
          }
        })}
      </div>

      {/* Powered by */}
      {!page.custom_domain && (
        <p style={{ textAlign: 'center', paddingBottom: 24, fontSize: 11, color: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.25)' }}>
          נבנה עם WiserPage ✨
        </p>
      )}
    </div>
  );
}
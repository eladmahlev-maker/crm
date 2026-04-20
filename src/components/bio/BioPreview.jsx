import { ExternalLink, Mail, Instagram, Facebook, Youtube, Twitter, Linkedin, Music } from 'lucide-react';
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
      // שליחה לבעל הדף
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

  const inputStyle = {
    width: '100%', padding: '10px 14px', borderRadius: 10,
    background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)',
    color: '#fff', fontSize: 14, boxSizing: 'border-box', outline: 'none',
    fontFamily: 'inherit', direction: 'rtl', textAlign: 'right',
  };

  if (sent) {
    return (
      <div style={{ textAlign: 'center', padding: '24px 0', color: accentColor || '#6366f1' }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>✅</div>
        <p style={{ fontWeight: 700, color: textColor || '#fff' }}>ההודעה נשלחה!</p>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>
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

function getYouTubeId(url) {
  const m = url?.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
  return m ? m[1] : null;
}

export default function BioPreview({ page, isPublic = false }) {
  const [clickedLinks, setClickedLinks] = useState({});
  const d = page?.design || {};

  const fontStyle = { fontFamily: d.fontFamily || 'Heebo, sans-serif' };

  const btnStyle = {
    rounded: { borderRadius: 12 },
    pill: { borderRadius: 999 },
    square: { borderRadius: 4 },
  }[d.btnStyle || 'rounded'];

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

  return (
    <div
      dir="rtl"
      style={{
        minHeight: '100%',
        background: d.bgGradient || d.bgColor || '#0f172a',
        color: d.textColor || '#ffffff',
        ...fontStyle,
        padding: '40px 20px 60px',
      }}
    >
      {/* Profile */}
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        {page.avatar_url ? (
          <img
            src={page.avatar_url}
            alt=""
            style={{ width: 88, height: 88, borderRadius: '50%', objectFit: 'cover', margin: '0 auto 14px', border: `3px solid ${d.accentColor || '#6366f1'}` }}
          />
        ) : (
          <div style={{
            width: 88, height: 88, borderRadius: '50%', margin: '0 auto 14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 32, fontWeight: 900, color: '#fff',
            background: d.accentColor || '#6366f1',
            border: '3px solid rgba(255,255,255,0.15)',
          }}>
            {page.display_name?.[0]?.toUpperCase() || '?'}
          </div>
        )}
        <h1 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 800, color: d.textColor || '#fff' }}>
          {page.display_name}
        </h1>
        {page.bio && (
          <p style={{ margin: 0, fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 1.5, maxWidth: 280, marginInline: 'auto' }}>
            {page.bio}
          </p>
        )}
      </div>

      {/* Blocks */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 420, marginInline: 'auto' }}>
        {(page.blocks || []).map((block, i) => {
          switch (block.type) {
            case 'link':
              return (
                <button
                  key={i}
                  onClick={() => handleLinkClick(block)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '14px 20px', width: '100%', cursor: 'pointer',
                    background: d.accentColor ? `${d.accentColor}22` : 'rgba(255,255,255,0.08)',
                    border: `1.5px solid ${d.accentColor ? `${d.accentColor}55` : 'rgba(255,255,255,0.12)'}`,
                    color: d.textColor || '#fff', fontWeight: 700, fontSize: 15,
                    textAlign: 'right', transition: 'all 0.15s',
                    ...btnStyle,
                  }}
                >
                  {block.icon && <span style={{ fontSize: 20 }}>{block.icon}</span>}
                  <span style={{ flex: 1 }}>{block.label}</span>
                  <ExternalLink size={14} style={{ opacity: 0.5, flexShrink: 0 }} />
                </button>
              );

            case 'text':
              return (
                <div
                  key={i}
                  style={{
                    padding: '14px 20px',
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: 12, fontSize: 14, lineHeight: 1.7,
                    color: 'rgba(255,255,255,0.75)',
                    textAlign: 'right',
                  }}
                >
                  {block.text}
                </div>
              );

            case 'video': {
              const ytId = getYouTubeId(block.url);
              if (!ytId) return null;
              return (
                <div key={i} style={{ borderRadius: 16, overflow: 'hidden', aspectRatio: '16/9' }}>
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
                <div
                  key={i}
                  style={{ display: 'flex', justifyContent: 'center', gap: 16, padding: '12px 0' }}
                >
                  {(block.links || []).map((s, j) => {
                    const Icon = SOCIAL_ICONS[s.platform] || ExternalLink;
                    return (
                      <a
                        key={j}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          width: 48, height: 48, borderRadius: '50%', display: 'flex',
                          alignItems: 'center', justifyContent: 'center',
                          background: 'rgba(255,255,255,0.1)',
                          border: '1.5px solid rgba(255,255,255,0.15)',
                          color: d.textColor || '#fff',
                          transition: 'all 0.15s',
                        }}
                      >
                        <Icon size={20} />
                      </a>
                    );
                  })}
                </div>
              );

            case 'banner':
              return (
                <a key={i} href={block.url || '#'} target="_blank" rel="noopener noreferrer" style={{ display: 'block', borderRadius: 16, overflow: 'hidden' }}>
                  <img src={block.image_url} alt={block.label || ''} style={{ width: '100%', objectFit: 'cover' }} />
                </a>
              );

            case 'email_form':
              return (
                <div
                  key={i}
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1.5px solid rgba(255,255,255,0.12)',
                    borderRadius: 16, padding: '20px',
                  }}
                >
                  {block.label && <p style={{ fontWeight: 700, marginBottom: 12, fontSize: 15, textAlign: 'right' }}>{block.label}</p>}
                  <input
                    type="email"
                    placeholder="כתובת מייל שלך"
                    dir="rtl"
                    style={{
                      width: '100%', padding: '10px 14px', borderRadius: 10,
                      background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)',
                      color: '#fff', fontSize: 14, boxSizing: 'border-box', marginBottom: 8,
                    }}
                  />
                  <button style={{
                    width: '100%', padding: '10px', background: d.accentColor || '#6366f1',
                    color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: 'pointer',
                  }}>
                    {block.cta_text || 'הירשם'}
                  </button>
                </div>
              );

            case 'contact_form':
              return (
                <div
                  key={i}
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1.5px solid rgba(255,255,255,0.12)',
                    borderRadius: 16, padding: '20px',
                  }}
                >
                  {block.label && <p style={{ fontWeight: 700, marginBottom: 14, fontSize: 15, textAlign: 'right', color: d.textColor || '#fff' }}>{block.label}</p>}
                  <ContactForm
                    block={block}
                    accentColor={d.accentColor}
                    btnStyle={btnStyle}
                    textColor={d.textColor}
                    recipientEmail={page.contact_form_recipient_email || page.created_by}
                    successMessage={page.contact_form_success_message}
                  />
                </div>
              );

            default:
              return null;
          }
        })}
      </div>

      {/* Powered by */}
      {!page.custom_domain && (
        <p style={{ textAlign: 'center', marginTop: 40, fontSize: 11, color: 'rgba(255,255,255,0.25)' }}>
          נבנה עם WiserPage ✨
        </p>
      )}
    </div>
  );
}
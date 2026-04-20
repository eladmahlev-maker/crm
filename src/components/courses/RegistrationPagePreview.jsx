import { CheckCircle, Star, ChevronDown, ChevronUp, X } from 'lucide-react';
import { useState } from 'react';

const accent = (design) => design?.accentColor || '#00d9ff';
const accentSecondary = '#c84aff';
const bg = (design) => design?.bgColor || '#0a0e27';
const bg2 = (design) => design?.bgColor2 || '#1a1f3a';

function HeroBlock({ block, design }) {
  return (
    <div style={{ background: `linear-gradient(135deg, ${bg(design)}, ${bg2(design)})`, minHeight: '100vh', padding: '80px 32px', textAlign: 'center', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: '400px', height: '400px', background: `radial-gradient(circle, ${accentSecondary}15, transparent)`, borderRadius: '50%', pointerEvents: 'none', animation: 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} />
      <div style={{ position: 'absolute', bottom: '-30%', left: '-10%', width: '300px', height: '300px', background: `radial-gradient(circle, ${accent(design)}15, transparent)`, borderRadius: '50%', pointerEvents: 'none', animation: 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite 1s' }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 800 }}>
        {block.eyebrow && (
          <p style={{ color: accent(design), fontSize: 13, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 14, textShadow: `0 0 20px ${accent(design)}40` }}>
            {block.eyebrow}
          </p>
        )}
        {block.badge_text && (
          <span style={{ display: 'inline-block', background: 'transparent', color: accent(design), padding: '8px 20px', borderRadius: 12, fontSize: 12, fontWeight: 700, marginBottom: 20, border: `2px solid ${accent(design)}`, boxShadow: `inset 0 0 20px ${accent(design)}20` }}>
            {block.badge_text}
          </span>
        )}
        <h1 style={{ color: '#ffffff', fontSize: 48, fontWeight: 900, lineHeight: 1.1, margin: '0 0 24px', fontFamily: design?.fontFamily || 'Heebo', textShadow: `0 0 30px rgba(0,217,255,0.3)` }}>
          {block.headline}
        </h1>
        {block.subheadline && (
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 17, lineHeight: 1.7, maxWidth: 620, margin: '0 auto 40px', fontWeight: 300 }}>
            {block.subheadline}
          </p>
        )}
        {block.cta_text && (
          <div>
            <button style={{ background: `linear-gradient(135deg, ${accent(design)}, ${accentSecondary})`, color: '#0a0e27', border: 'none', padding: '18px 48px', borderRadius: 8, fontSize: 18, fontWeight: 900, cursor: 'pointer', boxShadow: `0 0 30px ${accent(design)}60`, transition: 'all 0.3s ease', fontFamily: 'Heebo' }}>
              {block.cta_text}
            </button>
            {block.sub_cta && (
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, marginTop: 14, fontWeight: 400 }}>{block.sub_cta}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function NoExcusesBlock({ block, design }) {
  return (
    <div style={{ background: bg(design), padding: '48px 32px', textAlign: 'center' }}>
      {block.title && <p style={{ color: accent(design), fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 28, textShadow: `0 0 15px ${accent(design)}40` }}>{block.title}</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, maxWidth: 750, margin: '0 auto' }}>
        {(block.items || []).map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(0,217,255,0.05)', border: `1.5px solid ${accent(design)}40`, borderRadius: 8, padding: '14px 24px', transition: 'all 0.3s' }}>
            <span style={{ color: '#fff', fontWeight: 600, fontSize: 16 }}>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VideoBlock({ block, design }) {
  return (
    <div style={{ background: `linear-gradient(180deg, ${bg(design)}, ${bg2(design)})`, padding: '56px 32px', textAlign: 'center' }}>
      {block.title && <h2 style={{ color: '#fff', fontSize: 24, fontWeight: 800, marginBottom: 32, textShadow: `0 0 20px ${accent(design)}30` }}>{block.title}</h2>}
      <div style={{ maxWidth: 680, margin: '0 auto', position: 'relative', borderRadius: 12, overflow: 'hidden', border: `2px solid ${accent(design)}`, boxShadow: `0 0 40px ${accent(design)}40, inset 0 0 40px ${accent(design)}10` }}>
        {block.youtube_id ? (
          <iframe src={`https://www.youtube.com/embed/${block.youtube_id}`} style={{ width: '100%', aspectRatio: '16/9', border: 'none', display: 'block' }} allowFullScreen />
        ) : (
          <div style={{ aspectRatio: '16/9', background: `linear-gradient(135deg, ${accent(design)}10, ${accentSecondary}10)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: `linear-gradient(135deg, ${accent(design)}, ${accentSecondary})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, boxShadow: `0 0 30px ${accent(design)}60` }}>▶</div>
          </div>
        )}
      </div>
      {block.sub_cta && (
        <div style={{ marginTop: 28 }}>
          <button style={{ background: 'transparent', color: accent(design), border: `2px solid ${accent(design)}`, padding: '14px 36px', borderRadius: 8, fontSize: 15, fontWeight: 800, cursor: 'pointer', boxShadow: `0 0 20px ${accent(design)}40`, transition: 'all 0.3s' }}>
            {block.sub_cta}
          </button>
        </div>
      )}
    </div>
  );
}

function PainBlock({ block, design }) {
  return (
    <div style={{ padding: '56px 32px', background: `linear-gradient(180deg, ${bg(design)}, ${bg2(design)})`, textAlign: 'right' }}>
      <h2 style={{ fontSize: 28, fontWeight: 900, color: '#fff', marginBottom: 32, textAlign: 'center', textShadow: `0 0 20px ${accent(design)}30` }}>{block.title}</h2>
      <div style={{ display: 'grid', gap: 16, maxWidth: 680, margin: '0 auto' }}>
        {(block.points || []).map((p, i) => (
          <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', padding: '20px 24px', background: `linear-gradient(135deg, ${accent(design)}08, ${accentSecondary}08)`, borderRadius: 12, border: `1.5px solid ${accent(design)}40`, boxShadow: `inset 0 0 20px ${accent(design)}05`, transition: 'all 0.3s' }}>
            <span style={{ fontSize: 28, flexShrink: 0, lineHeight: 1 }}>{p.icon}</span>
            <p style={{ margin: 0, color: 'rgba(255,255,255,0.9)', fontSize: 15, lineHeight: 1.6, fontWeight: 500 }}>{p.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SocialProofBlock({ block, design }) {
  const stats = [
    { num: block.stat1_number, label: block.stat1_label },
    { num: block.stat2_number, label: block.stat2_label },
    { num: block.stat3_number, label: block.stat3_label },
  ].filter(s => s.num);
  return (
    <div style={{ background: `linear-gradient(135deg, ${accent(design)}08, ${accentSecondary}08)`, padding: '56px 32px', border: `1.5px solid ${accent(design)}40`, borderRadius: 12 }}>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${stats.length}, 1fr)`, gap: 24, maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        {stats.map((s, i) => (
          <div key={i} style={{ padding: '24px 16px', borderRight: i < stats.length - 1 ? `1px solid ${accent(design)}30` : 'none' }}>
            <p style={{ fontSize: 48, fontWeight: 900, background: `linear-gradient(135deg, ${accent(design)}, ${accentSecondary})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', margin: '0 0 8px', lineHeight: 1 }}>{s.num}</p>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 15, fontWeight: 600, margin: 0 }}>{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultBlock({ block, design }) {
  return (
    <div style={{ padding: '56px 32px', background: bg(design) }}>
      <h2 style={{ fontSize: 28, fontWeight: 900, color: '#fff', marginBottom: 32, textAlign: 'center', textShadow: `0 0 20px ${accent(design)}30` }}>{block.title}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, maxWidth: 800, margin: '0 auto' }}>
        {(block.items || []).map((item, i) => (
          <div key={i} style={{ background: `linear-gradient(135deg, ${accent(design)}10, ${accentSecondary}10)`, borderRadius: 12, padding: 28, border: `1.5px solid ${accent(design)}40`, textAlign: 'center', transition: 'all 0.3s', cursor: 'pointer' }}>
            <span style={{ fontSize: 40 }}>{item.icon}</span>
            <p style={{ fontWeight: 800, color: accent(design), margin: '14px 0 8px', fontSize: 16 }}>{item.title}</p>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, margin: 0, lineHeight: 1.6 }}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function VsBlock({ block, design }) {
  return (
    <div style={{ padding: '56px 32px', background: bg(design) }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 20, maxWidth: 800, margin: '0 auto', alignItems: 'start' }}>
        {/* Left — old way */}
        <div style={{ background: 'rgba(200, 74, 255, 0.05)', borderRadius: 12, padding: 28, border: `2px solid ${accentSecondary}40` }}>
          <p style={{ fontWeight: 800, color: accentSecondary, fontSize: 17, marginBottom: 12, textShadow: `0 0 10px ${accentSecondary}40` }}>{block.left_title}</p>
          {block.left_price && <p style={{ fontSize: 36, fontWeight: 900, color: accentSecondary, marginBottom: 20 }}>{block.left_price}</p>}
          <div style={{ display: 'grid', gap: 12 }}>
            {(block.left_items || []).map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <X size={16} color={accentSecondary} style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
        {/* VS divider */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', paddingTop: 0 }}>
          <span style={{ background: `linear-gradient(135deg, ${accent(design)}, ${accentSecondary})`, color: bg(design), fontWeight: 900, fontSize: 13, padding: '10px 14px', borderRadius: 6, boxShadow: `0 0 20px ${accent(design)}60` }}>VS</span>
        </div>
        {/* Right — new way */}
        <div style={{ background: `linear-gradient(135deg, ${accent(design)}10, ${accentSecondary}10)`, borderRadius: 12, padding: 28, border: `2px solid ${accent(design)}40`, boxShadow: `0 0 30px ${accent(design)}50, inset 0 0 30px ${accent(design)}15`, animation: `glow-pulse 3s ease-in-out infinite` }}>
          <p style={{ fontWeight: 800, color: accent(design), fontSize: 17, marginBottom: 12, textShadow: `0 0 10px ${accent(design)}40` }}>{block.right_title}</p>
          {block.right_price && <p style={{ fontSize: 36, fontWeight: 900, background: `linear-gradient(135deg, ${accent(design)}, ${accentSecondary})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 20 }}>{block.right_price}</p>}
          <div style={{ display: 'grid', gap: 12 }}>
            {(block.right_items || []).map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <CheckCircle size={16} color={accent(design)} style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {block.cta_text && (
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <button style={{ background: `linear-gradient(135deg, ${accent(design)}, ${accentSecondary})`, color: bg(design), border: 'none', padding: '16px 48px', borderRadius: 8, fontSize: 17, fontWeight: 900, cursor: 'pointer', boxShadow: `0 0 30px ${accent(design)}60`, transition: 'all 0.3s' }}>
            {block.cta_text}
          </button>
        </div>
      )}
    </div>
  );
}

function FeaturesBlock({ block, design }) {
  return (
    <div style={{ padding: '56px 32px', background: bg(design) }}>
      <h2 style={{ fontSize: 28, fontWeight: 900, color: '#fff', marginBottom: 32, textAlign: 'center', textShadow: `0 0 20px ${accent(design)}30` }}>{block.title}</h2>
      <div style={{ maxWidth: 720, margin: '0 auto', display: 'grid', gap: 14 }}>
        {(block.items || []).map((item, i) => {
          const title = typeof item === 'string' ? item : item.title;
          const desc = typeof item === 'object' ? item.desc : null;
          return (
            <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '16px 20px', background: `rgba(0,217,255,0.05)`, borderRadius: 10, border: `1px solid ${accent(design)}30`, transition: 'all 0.3s' }}>
              <CheckCircle size={18} color={accent(design)} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <span style={{ fontSize: 15, color: '#fff', fontWeight: 700 }}>{title}</span>
                {desc && <p style={{ margin: '4px 0 0', color: 'rgba(255,255,255,0.65)', fontSize: 13 }}>{desc}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BonusesBlock({ block, design }) {
  return (
    <div style={{ padding: '56px 32px', background: `linear-gradient(180deg, ${bg(design)}, ${bg2(design)})` }}>
      <h2 style={{ fontSize: 28, fontWeight: 900, color: '#fff', marginBottom: 32, textAlign: 'center', textShadow: `0 0 20px ${accent(design)}30` }}>{block.title}</h2>
      <div style={{ maxWidth: 720, margin: '0 auto', display: 'grid', gap: 16 }}>
        {(block.items || []).map((item, i) => (
          <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', padding: '22px 26px', background: `linear-gradient(135deg, ${accent(design)}08, ${accentSecondary}08)`, borderRadius: 12, border: `1.5px solid ${accent(design)}40`, transition: 'all 0.3s' }}>
            <div style={{ width: 48, height: 48, borderRadius: 10, background: `linear-gradient(135deg, ${accent(design)}, ${accentSecondary})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0, boxShadow: `0 0 20px ${accent(design)}40` }}>🎁</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 6 }}>
                <p style={{ fontWeight: 800, color: '#fff', fontSize: 15, margin: 0 }}>{item.name}</p>
                {item.value && <span style={{ background: `${accent(design)}20`, color: accent(design), padding: '4px 12px', borderRadius: 6, fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap', border: `1px solid ${accent(design)}40`, textShadow: `0 0 10px ${accent(design)}40` }}>{item.value}</span>}
              </div>
              {item.desc && <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, margin: 0, lineHeight: 1.5 }}>{item.desc}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InstructorBlock({ block, design }) {
  return (
    <div style={{ padding: '56px 32px', background: bg(design), textAlign: 'center' }}>
      {block.avatar && <div style={{ width: 120, height: 120, borderRadius: '50%', margin: '0 auto 24px', border: `3px solid ${accent(design)}`, overflow: 'hidden', boxShadow: `0 0 30px ${accent(design)}40` }}>
        <img src={block.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>}
      <p style={{ fontWeight: 900, fontSize: 24, color: '#fff', margin: '0 0 6px', textShadow: `0 0 15px ${accent(design)}30` }}>{block.name}</p>
      {block.title && <p style={{ color: accent(design), fontWeight: 600, fontSize: 14, marginBottom: 18 }}>{block.title}</p>}
      <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 15, lineHeight: 1.8, maxWidth: 600, margin: '0 auto 24px' }}>{block.bio}</p>
      {(block.achievements || []).length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, maxWidth: 600, margin: '0 auto' }}>
          {block.achievements.map((a, i) => (
            <span key={i} style={{ background: `${accent(design)}15`, color: accent(design), padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 600, border: `1px solid ${accent(design)}40` }}>✓ {a}</span>
          ))}
        </div>
      )}
    </div>
  );
}

function TestimonialsBlock({ block, design }) {
  const items = block.items || (block.quote ? [{ quote: block.quote, author: block.author }] : []);
  return (
    <div style={{ padding: '56px 32px', background: bg(design), textAlign: 'center' }}>
      <h2 style={{ fontSize: 28, fontWeight: 900, color: '#fff', marginBottom: 32, textShadow: `0 0 20px ${accent(design)}30` }}>{block.title || 'מה אומרים הסטודנטים'}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18, maxWidth: 860, margin: '0 auto' }}>
        {items.map((item, i) => (
          <div key={i} style={{ background: `linear-gradient(135deg, ${accent(design)}10, ${accentSecondary}10)`, borderRadius: 12, padding: '28px 24px', border: `1.5px solid ${accent(design)}40`, textAlign: 'right', transition: 'all 0.3s' }}>
            <div style={{ display: 'flex', gap: 3, marginBottom: 16, justifyContent: 'flex-end' }}>
              {[1,2,3,4,5].map(j => <Star key={j} size={15} fill={accent(design)} color={accent(design)} />)}
            </div>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.85)', lineHeight: 1.8, fontStyle: 'italic', margin: '0 0 16px' }}>"{item.quote}"</p>
            {item.result && <p style={{ background: `${accent(design)}20`, color: accent(design), padding: '6px 14px', borderRadius: 6, fontSize: 12, fontWeight: 700, display: 'inline-block', marginBottom: 12, border: `1px solid ${accent(design)}40` }}>{item.result}</p>}
            <p style={{ fontWeight: 700, color: 'rgba(255,255,255,0.75)', fontSize: 13, margin: 0 }}>— {item.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PricingBlock({ block, design }) {
  return (
    <div style={{ padding: '56px 32px', background: `linear-gradient(180deg, ${bg(design)}, ${bg2(design)})`, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-50%', right: '-15%', width: '500px', height: '500px', background: `radial-gradient(circle, ${accent(design)}15, transparent)`, borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h2 style={{ fontSize: 32, fontWeight: 900, color: '#fff', marginBottom: 36, textShadow: `0 0 25px ${accent(design)}30` }}>{block.title}</h2>
        <div style={{ background: 'transparent', borderRadius: 16, padding: '48px 40px', maxWidth: 480, margin: '0 auto', border: `2px solid ${accent(design)}`, boxShadow: `0 0 50px ${accent(design)}40, inset 0 0 50px ${accent(design)}10` }}>
          {block.original_price > 0 && (
            <p style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'line-through', fontSize: 18, margin: '0 0 6px' }}>₪{block.original_price}</p>
          )}
          <p style={{ fontSize: 64, fontWeight: 900, background: `linear-gradient(135deg, ${accent(design)}, ${accentSecondary})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', margin: '0 0 8px', lineHeight: 1, textShadow: `0 0 30px ${accent(design)}40` }}>₪{block.price}</p>
          {block.urgency && (
            <div style={{ background: `${accent(design)}20`, color: accent(design), padding: '10px 20px', borderRadius: 8, fontSize: 13, fontWeight: 700, marginBottom: 28, display: 'inline-block', border: `1px solid ${accent(design)}40`, textShadow: `0 0 10px ${accent(design)}40` }}>{block.urgency}</div>
          )}
          <div style={{ textAlign: 'right', marginBottom: 32 }}>
            {(block.includes || []).map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '10px 0', borderBottom: `1px solid ${accent(design)}30` }}>
                <CheckCircle size={16} color={accent(design)} style={{ flexShrink: 0 }} />
                <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)' }}>{item}</span>
              </div>
            ))}
          </div>
          <button style={{ width: '100%', background: `linear-gradient(135deg, ${accent(design)}, ${accentSecondary})`, color: bg(design), border: 'none', padding: '18px 32px', borderRadius: 8, fontSize: 18, fontWeight: 900, cursor: 'pointer', boxShadow: `0 0 40px ${accent(design)}60`, transition: 'all 0.3s', animation: `glow-shine 2.5s ease-in-out infinite` }}>
            {block.cta_text}
          </button>
          {block.guarantee && (
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, marginTop: 16 }}>🔒 {block.guarantee}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function FAQBlock({ block, design }) {
  const [openIdx, setOpenIdx] = useState(null);
  return (
    <div style={{ padding: '56px 32px', background: bg(design) }}>
      <h2 style={{ fontSize: 28, fontWeight: 900, color: '#fff', marginBottom: 32, textAlign: 'center', textShadow: `0 0 20px ${accent(design)}30` }}>{block.title}</h2>
      <div style={{ maxWidth: 700, margin: '0 auto', display: 'grid', gap: 12 }}>
        {(block.items || []).map((item, i) => (
          <div key={i} style={{ border: `1.5px solid ${accent(design)}40`, borderRadius: 12, overflow: 'hidden', background: `linear-gradient(135deg, ${accent(design)}05, transparent)` }}>
            <button
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
              style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 22px', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'right', transition: 'all 0.3s' }}
            >
              <span style={{ fontWeight: 700, color: '#fff', fontSize: 14 }}>{item.q}</span>
              {openIdx === i ? <ChevronUp size={18} color={accent(design)} /> : <ChevronDown size={18} color={accent(design)} />}
            </button>
            {openIdx === i && (
              <div style={{ padding: '16px 22px', color: 'rgba(255,255,255,0.8)', fontSize: 14, lineHeight: 1.8, background: `rgba(0,217,255,0.05)`, borderTop: `1px solid ${accent(design)}30` }}>
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function RegistrationPagePreview({ blocks, design, course, fullPage = false }) {
  const d = design || {};
  const renderBlock = (block, i) => {
    switch (block.type) {
      case 'hero': return <HeroBlock key={i} block={block} design={d} />;
      case 'no_excuses': return <NoExcusesBlock key={i} block={block} design={d} />;
      case 'video': return <VideoBlock key={i} block={block} design={d} />;
      case 'pain': return <PainBlock key={i} block={block} design={d} />;
      case 'social_proof': return <SocialProofBlock key={i} block={block} design={d} />;
      case 'result': return <ResultBlock key={i} block={block} design={d} />;
      case 'vs': return <VsBlock key={i} block={block} design={d} />;
      case 'features': return <FeaturesBlock key={i} block={block} design={d} />;
      case 'bonuses': return <BonusesBlock key={i} block={block} design={d} />;
      case 'instructor': return <InstructorBlock key={i} block={{ ...block, name: block.name || course?.instructor_name, bio: block.bio || course?.instructor_bio, avatar: block.avatar || course?.instructor_avatar }} design={d} />;
      case 'testimonials': return <TestimonialsBlock key={i} block={block} design={d} />;
      case 'testimonial': return <TestimonialsBlock key={i} block={block} design={d} />;
      case 'pricing': return <PricingBlock key={i} block={{ price: course?.price, original_price: course?.original_price, ...block }} design={d} />;
      case 'faq': return <FAQBlock key={i} block={block} design={d} />;
      default: return null;
    }
  };

  if (fullPage) {
    return (
      <div style={{ fontFamily: d.fontFamily || 'Heebo, sans-serif', direction: 'rtl' }}>
        {(blocks || []).map((block, i) => renderBlock(block, i))}
      </div>
    );
  }

  return (
    <div className="border border-border rounded-2xl overflow-hidden" dir="rtl">
      <div className="bg-muted/30 px-4 py-2 border-b border-border flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <span className="text-xs text-muted-foreground mr-2">תצוגה מקדימה — דף הרשמה</span>
      </div>
      <div style={{ fontFamily: d.fontFamily || 'Heebo, sans-serif', direction: 'rtl', maxHeight: 580, overflowY: 'auto' }}>
        {(blocks || []).map((block, i) => renderBlock(block, i))}
      </div>
    </div>
  );
}
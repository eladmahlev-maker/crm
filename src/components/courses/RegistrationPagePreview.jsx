import { CheckCircle, Star, ChevronDown, ChevronUp, X } from 'lucide-react';
import { useState } from 'react';

const accent = (design) => design?.accentColor || '#6366f1';
const bg = (design) => design?.bgColor || '#050818';
const bg2 = (design) => design?.bgColor2 || '#1e1b4b';

function HeroBlock({ block, design }) {
  return (
    <div style={{ background: `linear-gradient(135deg, ${bg(design)}, ${bg2(design)})`, padding: '72px 32px 56px', textAlign: 'center' }}>
      {block.eyebrow && (
        <p style={{ color: accent(design), fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
          {block.eyebrow}
        </p>
      )}
      {block.badge_text && (
        <span style={{ display: 'inline-block', background: accent(design), color: '#fff', padding: '5px 18px', borderRadius: 999, fontSize: 12, fontWeight: 700, marginBottom: 18 }}>
          {block.badge_text}
        </span>
      )}
      <h1 style={{ color: '#ffffff', fontSize: 38, fontWeight: 900, lineHeight: 1.15, margin: '0 0 20px', fontFamily: design?.fontFamily || 'Heebo' }}>
        {block.headline}
      </h1>
      {block.subheadline && (
        <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: 17, lineHeight: 1.7, maxWidth: 580, margin: '0 auto 36px' }}>
          {block.subheadline}
        </p>
      )}
      {block.cta_text && (
        <div>
          <button style={{ background: accent(design), color: '#fff', border: 'none', padding: '16px 44px', borderRadius: 14, fontSize: 18, fontWeight: 900, cursor: 'pointer', boxShadow: `0 8px 32px ${accent(design)}55` }}>
            {block.cta_text}
          </button>
          {block.sub_cta && (
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12, marginTop: 12 }}>{block.sub_cta}</p>
          )}
        </div>
      )}
    </div>
  );
}

function NoExcusesBlock({ block, design }) {
  return (
    <div style={{ background: '#0a0a0a', padding: '40px 32px', textAlign: 'center' }}>
      {block.title && <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 24 }}>{block.title}</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16, maxWidth: 700, margin: '0 auto' }}>
        {(block.items || []).map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 999, padding: '10px 22px' }}>
            <X size={14} color="#ef4444" style={{ flexShrink: 0 }} />
            <span style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VideoBlock({ block, design }) {
  return (
    <div style={{ background: bg(design), padding: '48px 32px', textAlign: 'center' }}>
      {block.title && <h2 style={{ color: '#fff', fontSize: 20, fontWeight: 800, marginBottom: 24 }}>{block.title}</h2>}
      <div style={{ maxWidth: 640, margin: '0 auto', position: 'relative', borderRadius: 16, overflow: 'hidden', border: `3px solid ${accent(design)}`, boxShadow: `0 0 40px ${accent(design)}44` }}>
        {block.youtube_id ? (
          <iframe src={`https://www.youtube.com/embed/${block.youtube_id}`} style={{ width: '100%', aspectRatio: '16/9', border: 'none', display: 'block' }} allowFullScreen />
        ) : (
          <div style={{ aspectRatio: '16/9', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: accent(design), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>▶</div>
          </div>
        )}
      </div>
      {block.sub_cta && (
        <div style={{ marginTop: 24 }}>
          <button style={{ background: accent(design), color: '#fff', border: 'none', padding: '14px 36px', borderRadius: 12, fontSize: 16, fontWeight: 800, cursor: 'pointer' }}>
            {block.sub_cta}
          </button>
        </div>
      )}
    </div>
  );
}

function PainBlock({ block }) {
  return (
    <div style={{ padding: '56px 32px', background: '#fff', textAlign: 'right' }}>
      <h2 style={{ fontSize: 28, fontWeight: 900, color: '#0f172a', marginBottom: 28, textAlign: 'center' }}>{block.title}</h2>
      <div style={{ display: 'grid', gap: 14, maxWidth: 620, margin: '0 auto' }}>
        {(block.points || []).map((p, i) => (
          <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '16px 20px', background: '#fef2f2', borderRadius: 14, border: '1px solid #fecaca' }}>
            <span style={{ fontSize: 24, flexShrink: 0, lineHeight: 1 }}>{p.icon}</span>
            <p style={{ margin: 0, color: '#7f1d1d', fontSize: 15, lineHeight: 1.6, fontWeight: 500 }}>{p.text}</p>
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
    <div style={{ background: accent(design), padding: '48px 32px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${stats.length}, 1fr)`, gap: 24, maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        {stats.map((s, i) => (
          <div key={i}>
            <p style={{ fontSize: 44, fontWeight: 900, color: '#fff', margin: '0 0 6px', lineHeight: 1 }}>{s.num}</p>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, fontWeight: 600, margin: 0 }}>{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultBlock({ block, design }) {
  return (
    <div style={{ padding: '56px 32px', background: '#f8fafc' }}>
      <h2 style={{ fontSize: 28, fontWeight: 900, color: '#0f172a', marginBottom: 28, textAlign: 'center' }}>{block.title}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, maxWidth: 720, margin: '0 auto' }}>
        {(block.items || []).map((item, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 18, padding: 24, border: `2px solid ${accent(design)}22`, textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <span style={{ fontSize: 36 }}>{item.icon}</span>
            <p style={{ fontWeight: 800, color: '#0f172a', margin: '10px 0 6px', fontSize: 15 }}>{item.title}</p>
            <p style={{ color: '#64748b', fontSize: 13, margin: 0, lineHeight: 1.5 }}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function VsBlock({ block, design }) {
  return (
    <div style={{ padding: '56px 32px', background: '#fff' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 16, maxWidth: 720, margin: '0 auto', alignItems: 'start' }}>
        {/* Left — old way */}
        <div style={{ background: '#fef2f2', borderRadius: 18, padding: 24, border: '2px solid #fecaca' }}>
          <p style={{ fontWeight: 800, color: '#dc2626', fontSize: 16, marginBottom: 8 }}>{block.left_title}</p>
          {block.left_price && <p style={{ fontSize: 32, fontWeight: 900, color: '#991b1b', marginBottom: 16 }}>{block.left_price}</p>}
          <div style={{ display: 'grid', gap: 10 }}>
            {(block.left_items || []).map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <X size={14} color="#dc2626" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: 13, color: '#7f1d1d' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
        {/* VS divider */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', paddingTop: 32 }}>
          <span style={{ background: accent(design), color: '#fff', fontWeight: 900, fontSize: 14, padding: '8px 12px', borderRadius: 999 }}>VS</span>
        </div>
        {/* Right — new way */}
        <div style={{ background: `${accent(design)}10`, borderRadius: 18, padding: 24, border: `2px solid ${accent(design)}44` }}>
          <p style={{ fontWeight: 800, color: accent(design), fontSize: 16, marginBottom: 8 }}>{block.right_title}</p>
          {block.right_price && <p style={{ fontSize: 32, fontWeight: 900, color: accent(design), marginBottom: 16 }}>{block.right_price}</p>}
          <div style={{ display: 'grid', gap: 10 }}>
            {(block.right_items || []).map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <CheckCircle size={14} color={accent(design)} style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: 13, color: '#1e293b' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {block.cta_text && (
        <div style={{ textAlign: 'center', marginTop: 32 }}>
          <button style={{ background: accent(design), color: '#fff', border: 'none', padding: '15px 44px', borderRadius: 14, fontSize: 17, fontWeight: 900, cursor: 'pointer', boxShadow: `0 6px 24px ${accent(design)}44` }}>
            {block.cta_text}
          </button>
        </div>
      )}
    </div>
  );
}

function FeaturesBlock({ block, design }) {
  return (
    <div style={{ padding: '56px 32px', background: '#f8fafc' }}>
      <h2 style={{ fontSize: 26, fontWeight: 900, color: '#0f172a', marginBottom: 28, textAlign: 'center' }}>{block.title}</h2>
      <div style={{ maxWidth: 660, margin: '0 auto', display: 'grid', gap: 14 }}>
        {(block.items || []).map((item, i) => {
          const title = typeof item === 'string' ? item : item.title;
          const desc = typeof item === 'object' ? item.desc : null;
          return (
            <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '14px 18px', background: '#fff', borderRadius: 14, boxShadow: '0 1px 8px rgba(0,0,0,0.06)' }}>
              <CheckCircle size={18} color={accent(design)} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <span style={{ fontSize: 15, color: '#1e293b', fontWeight: 700 }}>{title}</span>
                {desc && <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: 13 }}>{desc}</p>}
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
    <div style={{ padding: '56px 32px', background: bg(design) || '#050818' }}>
      <h2 style={{ fontSize: 26, fontWeight: 900, color: '#fff', marginBottom: 28, textAlign: 'center' }}>{block.title}</h2>
      <div style={{ maxWidth: 680, margin: '0 auto', display: 'grid', gap: 16 }}>
        {(block.items || []).map((item, i) => (
          <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', padding: '20px 24px', background: 'rgba(255,255,255,0.06)', borderRadius: 16, border: `1px solid ${accent(design)}33` }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: accent(design), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>🎁</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 4 }}>
                <p style={{ fontWeight: 800, color: '#fff', fontSize: 15, margin: 0 }}>{item.name}</p>
                {item.value && <span style={{ background: `${accent(design)}22`, color: accent(design), padding: '2px 10px', borderRadius: 999, fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap', border: `1px solid ${accent(design)}44` }}>{item.value}</span>}
              </div>
              {item.desc && <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, margin: 0 }}>{item.desc}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InstructorBlock({ block }) {
  return (
    <div style={{ padding: '56px 32px', background: '#fff', textAlign: 'center' }}>
      {block.avatar && <img src={block.avatar} alt="" style={{ width: 96, height: 96, borderRadius: '50%', objectFit: 'cover', margin: '0 auto 16px', border: '4px solid #e2e8f0' }} />}
      <p style={{ fontWeight: 900, fontSize: 22, color: '#0f172a', margin: '0 0 4px' }}>{block.name}</p>
      {block.title && <p style={{ color: '#64748b', fontWeight: 600, fontSize: 14, marginBottom: 16 }}>{block.title}</p>}
      <p style={{ color: '#475569', fontSize: 15, lineHeight: 1.7, maxWidth: 560, margin: '0 auto 20px' }}>{block.bio}</p>
      {(block.achievements || []).length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, maxWidth: 560, margin: '0 auto' }}>
          {block.achievements.map((a, i) => (
            <span key={i} style={{ background: '#f1f5f9', color: '#334155', padding: '6px 14px', borderRadius: 999, fontSize: 13, fontWeight: 600 }}>✓ {a}</span>
          ))}
        </div>
      )}
    </div>
  );
}

function TestimonialsBlock({ block, design }) {
  const items = block.items || (block.quote ? [{ quote: block.quote, author: block.author }] : []);
  return (
    <div style={{ padding: '56px 32px', background: '#f8fafc', textAlign: 'center' }}>
      <h2 style={{ fontSize: 26, fontWeight: 900, color: '#0f172a', marginBottom: 28 }}>{block.title || 'מה אומרים הסטודנטים'}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, maxWidth: 760, margin: '0 auto' }}>
        {items.map((item, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 20, padding: '24px 20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', textAlign: 'right' }}>
            <div style={{ display: 'flex', gap: 3, marginBottom: 14 }}>
              {[1,2,3,4,5].map(j => <Star key={j} size={14} fill="#f59e0b" color="#f59e0b" />)}
            </div>
            <p style={{ fontSize: 14, color: '#1e293b', lineHeight: 1.7, fontStyle: 'italic', margin: '0 0 14px' }}>"{item.quote}"</p>
            {item.result && <p style={{ background: `${accent(design)}15`, color: accent(design), padding: '4px 12px', borderRadius: 999, fontSize: 12, fontWeight: 700, display: 'inline-block', marginBottom: 10 }}>{item.result}</p>}
            <p style={{ fontWeight: 700, color: '#64748b', fontSize: 13, margin: 0 }}>— {item.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PricingBlock({ block, design }) {
  return (
    <div style={{ padding: '56px 32px', background: bg(design) || '#050818', textAlign: 'center' }}>
      <h2 style={{ fontSize: 28, fontWeight: 900, color: '#fff', marginBottom: 32 }}>{block.title}</h2>
      <div style={{ background: '#fff', borderRadius: 28, padding: '40px 36px', maxWidth: 440, margin: '0 auto', border: `3px solid ${accent(design)}`, boxShadow: `0 0 60px ${accent(design)}33` }}>
        {block.original_price > 0 && (
          <p style={{ color: '#94a3b8', textDecoration: 'line-through', fontSize: 20, margin: '0 0 4px' }}>₪{block.original_price}</p>
        )}
        <p style={{ fontSize: 56, fontWeight: 900, color: '#0f172a', margin: '0 0 6px', lineHeight: 1 }}>₪{block.price}</p>
        {block.urgency && (
          <div style={{ background: '#fef3c7', color: '#92400e', padding: '8px 20px', borderRadius: 10, fontSize: 13, fontWeight: 700, marginBottom: 24, display: 'inline-block' }}>{block.urgency}</div>
        )}
        <div style={{ textAlign: 'right', marginBottom: 28 }}>
          {(block.includes || []).map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f1f5f9' }}>
              <CheckCircle size={15} color={accent(design)} style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 14, color: '#1e293b' }}>{item}</span>
            </div>
          ))}
        </div>
        <button style={{ width: '100%', background: accent(design), color: '#fff', border: 'none', padding: '16px', borderRadius: 14, fontSize: 17, fontWeight: 900, cursor: 'pointer', boxShadow: `0 6px 24px ${accent(design)}44` }}>
          {block.cta_text}
        </button>
        {block.guarantee && (
          <p style={{ color: '#64748b', fontSize: 12, marginTop: 14 }}>🔒 {block.guarantee}</p>
        )}
      </div>
    </div>
  );
}

function FAQBlock({ block }) {
  const [openIdx, setOpenIdx] = useState(null);
  return (
    <div style={{ padding: '56px 32px', background: '#fff' }}>
      <h2 style={{ fontSize: 26, fontWeight: 900, color: '#0f172a', marginBottom: 24, textAlign: 'center' }}>{block.title}</h2>
      <div style={{ maxWidth: 640, margin: '0 auto', display: 'grid', gap: 10 }}>
        {(block.items || []).map((item, i) => (
          <div key={i} style={{ border: '1px solid #e2e8f0', borderRadius: 14, overflow: 'hidden' }}>
            <button
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
              style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', background: '#f8fafc', border: 'none', cursor: 'pointer', textAlign: 'right' }}
            >
              <span style={{ fontWeight: 700, color: '#0f172a', fontSize: 14 }}>{item.q}</span>
              {openIdx === i ? <ChevronUp size={16} color="#64748b" /> : <ChevronDown size={16} color="#64748b" />}
            </button>
            {openIdx === i && (
              <div style={{ padding: '14px 20px', color: '#64748b', fontSize: 14, lineHeight: 1.7, background: '#fff' }}>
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
      case 'instructor': return <InstructorBlock key={i} block={{ ...block, name: block.name || course?.instructor_name, bio: block.bio || course?.instructor_bio, avatar: block.avatar || course?.instructor_avatar }} />;
      case 'testimonials': return <TestimonialsBlock key={i} block={block} design={d} />;
      case 'testimonial': return <TestimonialsBlock key={i} block={block} design={d} />;
      case 'pricing': return <PricingBlock key={i} block={{ price: course?.price, original_price: course?.original_price, ...block }} design={d} />;
      case 'faq': return <FAQBlock key={i} block={block} />;
      default: return null;
    }
  };

  return (
    {fullPage ? (
      <div style={{ fontFamily: d.fontFamily || 'Heebo, sans-serif', direction: 'rtl' }}>
        {(blocks || []).map((block, i) => renderBlock(block, i))}
      </div>
    ) : (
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
    )}
  );
}
import { CheckCircle, Star, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

function HeroBlock({ block, design }) {
  return (
    <div style={{ background: `linear-gradient(135deg, ${design.bgColor || '#050818'}, ${design.bgColor2 || '#1e1b4b'})`, padding: '60px 32px', textAlign: 'center' }}>
      {block.badge_text && (
        <span style={{ display: 'inline-block', background: design.accentColor || '#6366f1', color: '#fff', padding: '4px 16px', borderRadius: 999, fontSize: 12, fontWeight: 700, marginBottom: 16 }}>
          {block.badge_text}
        </span>
      )}
      <h1 style={{ color: design.textColor || '#ffffff', fontSize: 32, fontWeight: 900, lineHeight: 1.2, margin: '0 0 16px', fontFamily: design.fontFamily || 'Heebo' }}>
        {block.headline}
      </h1>
      {block.subheadline && (
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 16, lineHeight: 1.6, maxWidth: 560, margin: '0 auto 32px' }}>
          {block.subheadline}
        </p>
      )}
      {block.cta_text && (
        <button style={{ background: design.accentColor || '#6366f1', color: '#fff', border: 'none', padding: '14px 36px', borderRadius: 12, fontSize: 16, fontWeight: 800, cursor: 'pointer' }}>
          {block.cta_text}
        </button>
      )}
    </div>
  );
}

function PainBlock({ block }) {
  return (
    <div style={{ padding: '48px 32px', background: '#fff', textAlign: 'right' }}>
      <h2 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', marginBottom: 24, textAlign: 'center' }}>{block.title}</h2>
      <div style={{ display: 'grid', gap: 16, maxWidth: 600, margin: '0 auto' }}>
        {(block.points || []).map((p, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: 16, background: '#fef2f2', borderRadius: 12, border: '1px solid #fecaca' }}>
            <span style={{ fontSize: 22, flexShrink: 0 }}>{p.icon}</span>
            <p style={{ margin: 0, color: '#7f1d1d', fontSize: 14, lineHeight: 1.6 }}>{p.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultBlock({ block, design }) {
  return (
    <div style={{ padding: '48px 32px', background: '#f8fafc' }}>
      <h2 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', marginBottom: 24, textAlign: 'center' }}>{block.title}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, maxWidth: 700, margin: '0 auto' }}>
        {(block.items || []).map((item, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 16, padding: 20, border: `2px solid ${design.accentColor || '#6366f1'}20`, textAlign: 'center' }}>
            <span style={{ fontSize: 32 }}>{item.icon}</span>
            <p style={{ fontWeight: 700, color: '#0f172a', margin: '8px 0 4px', fontSize: 14 }}>{item.title}</p>
            <p style={{ color: '#64748b', fontSize: 12, margin: 0 }}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeaturesBlock({ block, design }) {
  return (
    <div style={{ padding: '48px 32px', background: '#fff' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', marginBottom: 20, textAlign: 'center' }}>{block.title}</h2>
      <div style={{ maxWidth: 560, margin: '0 auto', display: 'grid', gap: 12 }}>
        {(block.items || []).map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 16px', background: '#f8fafc', borderRadius: 10 }}>
            <CheckCircle size={16} color={design.accentColor || '#6366f1'} style={{ flexShrink: 0 }} />
            <span style={{ fontSize: 14, color: '#1e293b' }}>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function InstructorBlock({ block }) {
  return (
    <div style={{ padding: '48px 32px', background: '#f8fafc', textAlign: 'center' }}>
      {block.avatar && <img src={block.avatar} alt="" style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', margin: '0 auto 16px' }} />}
      <p style={{ fontWeight: 800, fontSize: 18, color: '#0f172a', margin: '0 0 8px' }}>{block.name}</p>
      <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.6, maxWidth: 500, margin: '0 auto' }}>{block.bio}</p>
    </div>
  );
}

function TestimonialBlock({ block }) {
  return (
    <div style={{ padding: '48px 32px', background: '#fff', textAlign: 'center' }}>
      <div style={{ maxWidth: 560, margin: '0 auto', background: '#f8fafc', borderRadius: 20, padding: '28px 32px', border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: 16 }}>
          {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="#f59e0b" color="#f59e0b" />)}
        </div>
        <p style={{ fontSize: 16, color: '#1e293b', lineHeight: 1.7, fontStyle: 'italic', margin: '0 0 16px' }}>"{block.quote}"</p>
        <p style={{ fontWeight: 700, color: '#64748b', fontSize: 13, margin: 0 }}>— {block.author}</p>
      </div>
    </div>
  );
}

function PricingBlock({ block, design }) {
  return (
    <div style={{ padding: '48px 32px', background: '#f8fafc', textAlign: 'center' }}>
      <h2 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', marginBottom: 24 }}>{block.title}</h2>
      <div style={{ background: '#fff', borderRadius: 24, padding: '32px', maxWidth: 420, margin: '0 auto', border: `2px solid ${design.accentColor || '#6366f1'}` }}>
        {block.original_price > 0 && (
          <p style={{ color: '#94a3b8', textDecoration: 'line-through', fontSize: 18, margin: '0 0 4px' }}>₪{block.original_price}</p>
        )}
        <p style={{ fontSize: 48, fontWeight: 900, color: '#0f172a', margin: '0 0 4px' }}>₪{block.price}</p>
        {block.urgency && (
          <p style={{ background: '#fef3c7', color: '#92400e', padding: '6px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, marginBottom: 20 }}>{block.urgency}</p>
        )}
        <div style={{ textAlign: 'right', marginBottom: 24 }}>
          {(block.includes || []).map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #f1f5f9' }}>
              <CheckCircle size={14} color={design.accentColor || '#6366f1'} />
              <span style={{ fontSize: 13, color: '#1e293b' }}>{item}</span>
            </div>
          ))}
        </div>
        <button style={{ width: '100%', background: design.accentColor || '#6366f1', color: '#fff', border: 'none', padding: '14px', borderRadius: 12, fontSize: 16, fontWeight: 800, cursor: 'pointer' }}>
          {block.cta_text}
        </button>
      </div>
    </div>
  );
}

function FAQBlock({ block }) {
  const [openIdx, setOpenIdx] = useState(null);
  return (
    <div style={{ padding: '48px 32px', background: '#fff' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', marginBottom: 20, textAlign: 'center' }}>{block.title}</h2>
      <div style={{ maxWidth: 600, margin: '0 auto', display: 'grid', gap: 8 }}>
        {(block.items || []).map((item, i) => (
          <div key={i} style={{ border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden' }}>
            <button
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
              style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', background: '#f8fafc', border: 'none', cursor: 'pointer', textAlign: 'right' }}
            >
              <span style={{ fontWeight: 600, color: '#0f172a', fontSize: 14 }}>{item.q}</span>
              {openIdx === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {openIdx === i && (
              <div style={{ padding: '12px 16px', color: '#64748b', fontSize: 14, lineHeight: 1.7, background: '#fff' }}>
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function RegistrationPagePreview({ blocks, design, course }) {
  const renderBlock = (block, i) => {
    switch (block.type) {
      case 'hero': return <HeroBlock key={i} block={block} design={design} />;
      case 'pain': return <PainBlock key={i} block={block} design={design} />;
      case 'result': return <ResultBlock key={i} block={block} design={design} />;
      case 'features': return <FeaturesBlock key={i} block={block} design={design} />;
      case 'instructor': return <InstructorBlock key={i} block={{ ...block, name: block.name || course.instructor_name, bio: block.bio || course.instructor_bio, avatar: course.instructor_avatar }} />;
      case 'testimonial': return block.quote ? <TestimonialBlock key={i} block={block} /> : null;
      case 'pricing': return <PricingBlock key={i} block={{ price: course.price, original_price: course.original_price, ...block }} design={design} />;
      case 'faq': return <FAQBlock key={i} block={block} />;
      default: return null;
    }
  };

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
      <div style={{ fontFamily: design.fontFamily || 'Heebo, sans-serif', direction: 'rtl', maxHeight: 520, overflowY: 'auto' }}>
        {blocks.map((block, i) => renderBlock(block, i))}
      </div>
    </div>
  );
}
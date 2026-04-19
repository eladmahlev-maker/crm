import { useState } from 'react';
import { BLOCK_CATEGORIES, BLOCK_TEMPLATES } from './block-templates/index';
import { Search, Plus } from 'lucide-react';

// Visual mini-preview thumbnails for each block type/variant
function BlockThumbnail({ template }) {
  const colors = {
    hero: { bg: 'from-indigo-900 to-purple-900', accent: '#818cf8', lines: true },
    features: { bg: 'from-slate-800 to-slate-900', accent: '#38bdf8', lines: false },
    testimonials: { bg: 'from-violet-900 to-indigo-900', accent: '#c084fc', lines: false },
    contact: { bg: 'from-emerald-900 to-teal-900', accent: '#34d399', lines: false },
    pricing: { bg: 'from-amber-900 to-orange-900', accent: '#fbbf24', lines: false },
    gallery: { bg: 'from-pink-900 to-rose-900', accent: '#f472b6', lines: false },
    stats: { bg: 'from-cyan-900 to-blue-900', accent: '#22d3ee', lines: false },
    team: { bg: 'from-slate-800 to-gray-900', accent: '#94a3b8', lines: false },
    faq: { bg: 'from-gray-800 to-slate-900', accent: '#a78bfa', lines: false },
    cta: { bg: 'from-rose-900 to-pink-900', accent: '#fb7185', lines: false },
    logo_bar: { bg: 'from-gray-800 to-gray-900', accent: '#64748b', lines: false },
    blog: { bg: 'from-blue-900 to-indigo-900', accent: '#60a5fa', lines: false },
    video: { bg: 'from-gray-900 to-black', accent: '#f87171', lines: false },
    steps: { bg: 'from-teal-900 to-cyan-900', accent: '#2dd4bf', lines: false },
    about: { bg: 'from-slate-800 to-slate-700', accent: '#93c5fd', lines: false },
    navbar: { bg: 'from-gray-800 to-gray-900', accent: '#e2e8f0', lines: false },
    footer: { bg: 'from-gray-900 to-black', accent: '#64748b', lines: false },
  };

  const c = colors[template.category] || colors.hero;
  const accent = c.accent;

  const layouts = {
    // Hero variants
    hero_centered: () => (
      <div className={`w-full h-full bg-gradient-to-br ${c.bg} flex flex-col items-center justify-center p-3 gap-1.5`}>
        <div className="w-10 h-1 rounded-full opacity-50" style={{ background: accent }} />
        <div className="w-16 h-2 rounded-full" style={{ background: accent }} />
        <div className="w-12 h-1 rounded-full opacity-40" style={{ background: accent }} />
        <div className="mt-1.5 w-8 h-3 rounded-full" style={{ background: accent, opacity: 0.9 }} />
      </div>
    ),
    hero_split: () => (
      <div className={`w-full h-full bg-gradient-to-br ${c.bg} flex gap-2 p-3 items-center`}>
        <div className="flex-1 flex flex-col gap-1">
          <div className="w-8 h-1.5 rounded-full" style={{ background: accent }} />
          <div className="w-10 h-1 rounded-full opacity-40" style={{ background: accent }} />
          <div className="w-6 h-2 rounded-full mt-1" style={{ background: accent, opacity: 0.8 }} />
        </div>
        <div className="flex-1 rounded-lg opacity-30" style={{ background: accent, minHeight: 40 }} />
      </div>
    ),
    hero_dark: () => (
      <div className="w-full h-full bg-gray-950 flex flex-col items-center justify-center p-3 gap-1.5">
        <div className="w-8 h-1 rounded-full opacity-40" style={{ background: accent }} />
        <div className="w-14 h-2.5 rounded-full" style={{ background: accent }} />
        <div className="w-10 h-1 rounded-full opacity-30" style={{ background: accent }} />
        <div className="mt-1.5 w-9 h-3 rounded-full border" style={{ borderColor: accent, opacity: 0.6 }} />
      </div>
    ),
    // Features
    features_grid: () => (
      <div className={`w-full h-full bg-gradient-to-br ${c.bg} p-2.5`}>
        <div className="w-8 h-1.5 rounded-full mx-auto mb-2" style={{ background: accent }} />
        <div className="grid grid-cols-3 gap-1">
          {[0,1,2,3,4,5].map(i => (
            <div key={i} className="rounded-md p-1 flex flex-col gap-0.5" style={{ background: 'rgba(255,255,255,0.07)' }}>
              <div className="w-2 h-2 rounded-sm" style={{ background: accent, opacity: 0.7 }} />
              <div className="w-full h-0.5 rounded-full opacity-30" style={{ background: accent }} />
            </div>
          ))}
        </div>
      </div>
    ),
    features_alternating: () => (
      <div className={`w-full h-full bg-gradient-to-br ${c.bg} p-2.5 flex flex-col gap-1.5`}>
        {[0,1,2].map(i => (
          <div key={i} className={`flex gap-2 items-center ${i % 2 !== 0 ? 'flex-row-reverse' : ''}`}>
            <div className="flex-1 flex flex-col gap-0.5">
              <div className="h-1.5 rounded-full" style={{ background: accent, opacity: 0.8 }} />
              <div className="h-0.5 rounded-full opacity-30" style={{ background: accent }} />
            </div>
            <div className="w-7 h-5 rounded" style={{ background: 'rgba(255,255,255,0.1)' }} />
          </div>
        ))}
      </div>
    ),
    // Testimonials
    testimonials_cards: () => (
      <div className={`w-full h-full bg-gradient-to-br ${c.bg} p-2.5`}>
        <div className="w-8 h-1.5 rounded-full mx-auto mb-2" style={{ background: accent }} />
        <div className="grid grid-cols-3 gap-1">
          {[0,1,2].map(i => (
            <div key={i} className="rounded-md p-1.5" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <div className="flex gap-0.5 mb-1">{[0,1,2].map(j => <div key={j} className="w-1.5 h-1.5" style={{ background: '#fbbf24', borderRadius: 2, opacity: 0.8 }} />)}</div>
              <div className="w-full h-0.5 rounded-full opacity-30" style={{ background: accent }} />
              <div className="w-2/3 h-0.5 rounded-full opacity-20 mt-0.5" style={{ background: accent }} />
            </div>
          ))}
        </div>
      </div>
    ),
    testimonials_single: () => (
      <div className="w-full h-full bg-gray-900 flex flex-col items-center justify-center p-3 gap-1.5">
        <div className="flex gap-0.5">{[0,1,2,3,4].map(i => <div key={i} className="w-2 h-2" style={{ background: '#fbbf24', borderRadius: 2 }} />)}</div>
        <div className="w-14 h-1 rounded-full opacity-50" style={{ background: accent }} />
        <div className="w-10 h-1 rounded-full opacity-30" style={{ background: accent }} />
        <div className="w-5 h-5 rounded-full mt-1" style={{ background: accent, opacity: 0.3 }} />
      </div>
    ),
    testimonials_wall: () => (
      <div className={`w-full h-full bg-gradient-to-br ${c.bg} p-2`}>
        <div className="columns-3 gap-1">
          {[0,1,2,3,4,5].map(i => (
            <div key={i} className="rounded mb-1 p-1 break-inside-avoid" style={{ background: 'rgba(255,255,255,0.07)' }}>
              <div className="w-full h-1 rounded-full opacity-30 mb-0.5" style={{ background: accent }} />
              <div className="w-2/3 h-0.5 rounded-full opacity-20" style={{ background: accent }} />
            </div>
          ))}
        </div>
      </div>
    ),
    // Contact
    contact_simple: () => (
      <div className={`w-full h-full bg-gradient-to-br ${c.bg} p-3 flex flex-col items-center gap-1.5`}>
        <div className="w-8 h-1.5 rounded-full" style={{ background: accent }} />
        {[0,1,2].map(i => <div key={i} className="w-full h-2.5 rounded" style={{ background: 'rgba(255,255,255,0.1)' }} />)}
        <div className="w-full h-3 rounded mt-0.5" style={{ background: accent, opacity: 0.7 }} />
      </div>
    ),
    contact_with_info: () => (
      <div className={`w-full h-full bg-gradient-to-br ${c.bg} p-2.5 flex gap-2`}>
        <div className="flex-1 flex flex-col gap-1">
          <div className="h-1.5 rounded-full" style={{ background: accent, opacity: 0.8 }} />
          {[0,1,2].map(i => <div key={i} className="flex gap-1 items-center"><div className="w-1.5 h-1.5 rounded-full" style={{ background: accent, opacity: 0.5 }} /><div className="flex-1 h-0.5 rounded-full opacity-20" style={{ background: accent }} /></div>)}
        </div>
        <div className="flex-1 flex flex-col gap-1">
          {[0,1,2].map(i => <div key={i} className="h-2 rounded" style={{ background: 'rgba(255,255,255,0.1)' }} />)}
          <div className="h-3 rounded" style={{ background: accent, opacity: 0.7 }} />
        </div>
      </div>
    ),
    // Pricing
    pricing_cards: () => (
      <div className={`w-full h-full bg-gradient-to-br ${c.bg} p-2 flex gap-1 items-center`}>
        {[false, true, false].map((hi, i) => (
          <div key={i} className={`flex-1 rounded-lg p-1.5 flex flex-col gap-0.5 ${hi ? 'scale-110' : ''}`} style={{ background: hi ? accent : 'rgba(255,255,255,0.08)', opacity: hi ? 1 : 0.7 }}>
            <div className="w-full h-1 rounded-full" style={{ background: hi ? '#fff' : accent, opacity: 0.6 }} />
            <div className="w-2/3 h-1.5 rounded-full" style={{ background: hi ? '#fff' : accent, opacity: 0.9 }} />
            {[0,1,2].map(j => <div key={j} className="w-full h-0.5 rounded-full" style={{ background: hi ? '#fff' : accent, opacity: 0.3 }} />)}
          </div>
        ))}
      </div>
    ),
    // Stats
    stats_row: () => (
      <div className={`w-full h-full flex items-center justify-center p-2`} style={{ background: accent }}>
        <div className="flex gap-2">
          {[0,1,2,3].map(i => (
            <div key={i} className="flex flex-col items-center gap-0.5">
              <div className="w-4 h-2 rounded" style={{ background: 'rgba(255,255,255,0.9)' }} />
              <div className="w-3 h-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.5)' }} />
            </div>
          ))}
        </div>
      </div>
    ),
    // FAQ
    faq_accordion: () => (
      <div className={`w-full h-full bg-gradient-to-br ${c.bg} p-2.5 flex flex-col gap-1`}>
        <div className="w-10 h-1.5 rounded-full mx-auto mb-1" style={{ background: accent }} />
        {[0,1,2,3].map(i => (
          <div key={i} className="flex items-center justify-between px-1.5 py-1 rounded" style={{ background: 'rgba(255,255,255,0.07)' }}>
            <div className="w-10 h-0.5 rounded-full opacity-50" style={{ background: accent }} />
            <div className="w-1.5 h-1.5 rounded-sm opacity-60" style={{ background: accent }}>+</div>
          </div>
        ))}
      </div>
    ),
    // CTA
    cta_centered: () => (
      <div className={`w-full h-full flex flex-col items-center justify-center gap-1.5 p-3`} style={{ background: accent }}>
        <div className="w-12 h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.9)' }} />
        <div className="w-8 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.5)' }} />
        <div className="w-8 h-3 rounded-full mt-1" style={{ background: 'rgba(255,255,255,0.25)', border: '1px solid rgba(255,255,255,0.5)' }} />
      </div>
    ),
    cta_banner: () => (
      <div className="w-full h-full bg-gray-900 flex items-center justify-between px-3">
        <div className="flex flex-col gap-0.5">
          <div className="w-10 h-1.5 rounded-full" style={{ background: accent }} />
          <div className="w-7 h-0.5 rounded-full opacity-40" style={{ background: accent }} />
        </div>
        <div className="w-8 h-4 rounded" style={{ background: accent, opacity: 0.8 }} />
      </div>
    ),
    // Gallery
    gallery_grid: () => (
      <div className={`w-full h-full bg-gradient-to-br ${c.bg} p-2`}>
        <div className="grid grid-cols-3 gap-1 h-full">
          {[0,1,2,3,4,5].map(i => (
            <div key={i} className="rounded" style={{ background: `rgba(255,255,255,${0.05 + i * 0.03})` }} />
          ))}
        </div>
      </div>
    ),
    // Team
    team_grid: () => (
      <div className={`w-full h-full bg-gradient-to-br ${c.bg} p-2.5`}>
        <div className="w-8 h-1.5 rounded-full mx-auto mb-2" style={{ background: accent }} />
        <div className="flex gap-1.5 justify-center">
          {[0,1,2].map(i => (
            <div key={i} className="flex flex-col items-center gap-0.5">
              <div className="w-7 h-7 rounded-full" style={{ background: accent, opacity: 0.3 }} />
              <div className="w-6 h-0.5 rounded-full opacity-50" style={{ background: accent }} />
              <div className="w-4 h-0.5 rounded-full opacity-30" style={{ background: accent }} />
            </div>
          ))}
        </div>
      </div>
    ),
    // Steps
    steps_numbered: () => (
      <div className={`w-full h-full bg-gradient-to-br ${c.bg} p-2.5 flex gap-1.5 items-center`}>
        {[0,1,2].map(i => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-black" style={{ background: accent, color: '#fff', fontSize: 7 }}>{i+1}</div>
            <div className="w-full h-0.5 rounded-full opacity-30" style={{ background: accent }} />
          </div>
        ))}
      </div>
    ),
    // Logo
    logo_bar_simple: () => (
      <div className="w-full h-full bg-white flex flex-col items-center justify-center gap-2">
        <div className="w-8 h-0.5 rounded-full" style={{ background: '#cbd5e1' }} />
        <div className="flex gap-2 items-center">
          {[0,1,2,3,4].map(i => <div key={i} className="w-5 h-2 rounded" style={{ background: '#e2e8f0' }} />)}
        </div>
      </div>
    ),
    // Blog
    blog_grid: () => (
      <div className={`w-full h-full bg-gradient-to-br ${c.bg} p-2.5`}>
        <div className="w-8 h-1.5 rounded-full mx-auto mb-2" style={{ background: accent }} />
        <div className="grid grid-cols-3 gap-1">
          {[0,1,2].map(i => (
            <div key={i} className="rounded-md overflow-hidden">
              <div className="h-4 w-full" style={{ background: 'rgba(255,255,255,0.12)' }} />
              <div className="p-0.5">
                <div className="h-0.5 rounded-full opacity-50 mb-0.5" style={{ background: accent }} />
                <div className="h-0.5 rounded-full opacity-25" style={{ background: accent }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    // Navbar
    navbar_light: () => (
      <div className="w-full h-full bg-white flex items-center justify-between px-3">
        <div className="w-8 h-2 rounded" style={{ background: '#0f172a', opacity: 0.7 }} />
        <div className="flex gap-2">
          {[0,1,2,3].map(i => <div key={i} className="w-4 h-1 rounded-full" style={{ background: '#64748b', opacity: 0.5 }} />)}
        </div>
        <div className="w-6 h-3 rounded" style={{ background: '#6366f1' }} />
      </div>
    ),
    navbar_dark: () => (
      <div className="w-full h-full bg-gray-950 flex items-center justify-between px-3">
        <div className="w-8 h-2 rounded" style={{ background: '#fff', opacity: 0.8 }} />
        <div className="flex gap-2">
          {[0,1,2,3].map(i => <div key={i} className="w-4 h-1 rounded-full" style={{ background: '#fff', opacity: 0.4 }} />)}
        </div>
        <div className="w-6 h-3 rounded" style={{ background: '#6366f1' }} />
      </div>
    ),
    navbar_transparent: () => (
      <div className="w-full h-full flex items-center justify-between px-3" style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}>
        <div className="w-8 h-2 rounded" style={{ background: '#0f172a', opacity: 0.7 }} />
        <div className="flex gap-2">
          {[0,1,2,3].map(i => <div key={i} className="w-4 h-1 rounded-full" style={{ background: '#475569', opacity: 0.6 }} />)}
        </div>
        <div className="w-6 h-3 rounded" style={{ background: '#6366f1' }} />
      </div>
    ),
    // Footer
    footer_columns: () => (
      <div className="w-full h-full bg-gray-900 p-2 flex flex-col justify-between">
        <div className="flex gap-3">
          {[0,1,2].map(i => (
            <div key={i} className="flex-1 flex flex-col gap-1">
              <div className="h-1 rounded-full" style={{ background: '#e2e8f0', opacity: 0.3 }} />
              {[0,1,2].map(j => <div key={j} className="h-0.5 rounded-full" style={{ background: '#94a3b8', opacity: 0.2 }} />)}
            </div>
          ))}
        </div>
        <div className="h-px bg-white/10 my-1" />
        <div className="w-12 h-0.5 rounded-full mx-auto" style={{ background: '#64748b', opacity: 0.4 }} />
      </div>
    ),
    footer_dark: () => (
      <div className="w-full h-full bg-black p-2 flex flex-col justify-between">
        <div className="flex gap-2">
          {[0,1,2].map(i => <div key={i} className="flex-1 flex flex-col gap-1">{[0,1,2].map(j => <div key={j} className="h-0.5 rounded-full bg-white/15" />)}</div>)}
        </div>
        <div className="w-10 h-0.5 rounded-full mx-auto bg-white/10 mt-1" />
      </div>
    ),
    footer_minimal: () => (
      <div className="w-full h-full bg-gray-100 flex flex-col items-center justify-center gap-1.5">
        <div className="flex gap-3">{[0,1,2,3].map(i => <div key={i} className="w-5 h-0.5 rounded-full bg-gray-400" />)}</div>
        <div className="w-8 h-0.5 rounded-full bg-gray-300" />
      </div>
    ),
    // Ecommerce
    ecommerce_grid: () => (
      <div className="w-full h-full bg-gray-50 p-2">
        <div className="w-6 h-1.5 rounded-full mx-auto mb-1.5" style={{ background: '#6366f1' }} />
        <div className="grid grid-cols-3 gap-1">
          {[0,1,2].map(i => (
            <div key={i} className="rounded-md overflow-hidden" style={{ background: '#fff', border: '1px solid #e2e8f0' }}>
              <div className="h-4" style={{ background: '#f1f5f9' }} />
              <div className="p-0.5">
                <div className="h-0.5 rounded-full" style={{ background: '#6366f1', opacity: 0.6 }} />
                <div className="h-1.5 rounded mt-0.5" style={{ background: '#6366f1', opacity: 0.8 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),

    // Video
    video_centered: () => (
      <div className="w-full h-full bg-gray-950 flex flex-col items-center justify-center gap-1.5 p-3">
        <div className="w-12 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="w-3 h-3 rounded-full" style={{ background: accent }} />
        </div>
        <div className="w-8 h-0.5 rounded-full opacity-30" style={{ background: accent }} />
      </div>
    ),
  };

  const Thumb = layouts[template.id];
  if (Thumb) return <Thumb />;

  // Generic fallback
  const c2 = colors[template.category] || colors.hero;
  return (
    <div className={`w-full h-full bg-gradient-to-br ${c2.bg} flex items-center justify-center`}>
      <span className="text-2xl opacity-60">{template.thumbnail}</span>
    </div>
  );
}

export default function BlockLibraryPanel({ onAddBlock }) {
  const [activeCategory, setActiveCategory] = useState('hero');
  const [search, setSearch] = useState('');
  const [hoveredId, setHoveredId] = useState(null);

  const allFiltered = search
    ? BLOCK_TEMPLATES.filter(t => t.label.includes(search) || BLOCK_CATEGORIES.find(c => c.id === t.category)?.label.includes(search))
    : BLOCK_TEMPLATES.filter(t => t.category === activeCategory);

  return (
    <div className="flex h-full overflow-hidden bg-gray-950" dir="rtl">
      {/* Category sidebar */}
      <div className="w-[72px] flex flex-col border-l border-white/5 bg-gray-900/80 overflow-y-auto shrink-0">
        {BLOCK_CATEGORIES.map(cat => {
          const isActive = !search && activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setSearch(''); }}
              title={cat.label}
              className={`w-full flex flex-col items-center gap-1 py-2.5 px-1 text-center transition-all border-b border-white/5 ${
                isActive
                  ? 'bg-white/10 text-white'
                  : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
              }`}
            >
              <span className="text-base leading-none">{cat.label.split(' ')[0]}</span>
              <span className={`text-[9px] font-medium leading-tight ${isActive ? 'text-white/70' : 'text-gray-600'}`}>
                {cat.label.replace(/^[^\s]+ /, '')}
              </span>
              {isActive && <div className="w-1 h-1 rounded-full bg-indigo-400" />}
            </button>
          );
        })}
      </div>

      {/* Main panel */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Search */}
        <div className="px-3 pt-3 pb-2 border-b border-white/5">
          <div className="relative">
            <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-600" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="חפש בלוק..."
              className="w-full bg-white/5 border border-white/8 rounded-lg text-xs text-gray-300 placeholder:text-gray-600 pr-8 pl-3 py-2 focus:outline-none focus:border-indigo-500/50 focus:bg-white/8 transition-all"
            />
          </div>
          {!search && (
            <p className="text-[10px] text-gray-600 mt-1.5 font-medium">
              {BLOCK_CATEGORIES.find(c => c.id === activeCategory)?.label}
            </p>
          )}
        </div>

        {/* Blocks grid */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
          {allFiltered.length === 0 && (
            <div className="text-center py-10 text-gray-600 text-xs">לא נמצאו בלוקים</div>
          )}
          {allFiltered.map(template => (
            <button
              key={template.id}
              onClick={() => onAddBlock({ ...template.defaultData, id: `${template.id}_${Date.now()}`, templateId: template.id })}
              onMouseEnter={() => setHoveredId(template.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`w-full group rounded-xl overflow-hidden border transition-all duration-200 text-right ${
                hoveredId === template.id
                  ? 'border-indigo-500/60 shadow-lg shadow-indigo-500/10 scale-[1.02]'
                  : 'border-white/6 hover:border-white/15'
              }`}
            >
              {/* Visual thumbnail */}
              <div className="h-[72px] w-full overflow-hidden relative">
                <BlockThumbnail template={template} />
                {/* Hover overlay with add button */}
                <div className={`absolute inset-0 flex items-center justify-center transition-all duration-200 pointer-events-none ${
                  hoveredId === template.id ? 'opacity-100' : 'opacity-0'
                }`} style={{ background: 'rgba(99,102,241,0.35)', backdropFilter: 'blur(2px)' }}>
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-xl">
                    <Plus className="w-4 h-4 text-indigo-600" />
                  </div>
                </div>
              </div>
              {/* Label */}
              <div className={`px-2.5 py-2 transition-colors ${
                hoveredId === template.id ? 'bg-indigo-500/10' : 'bg-white/3'
              }`}>
                <span className="text-[11px] font-semibold text-gray-300">{template.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
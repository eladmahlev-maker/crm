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
    hero_glass: () => (
      <div className="w-full h-full relative overflow-hidden flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1e1b4b, #6366f1)' }}>
        <div className="absolute w-12 h-12 rounded-full" style={{ background: 'rgba(255,255,255,0.1)', filter: 'blur(8px)', top: '10%', left: '15%' }} />
        <div className="rounded-lg p-2 flex flex-col items-center gap-1" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)', width: '70%' }}>
          <div className="w-12 h-2 rounded-full bg-white/90" />
          <div className="w-9 h-1 rounded-full bg-white/50" />
          <div className="w-7 h-2.5 rounded-full bg-white mt-0.5" />
        </div>
      </div>
    ),
    hero_gradient_mesh: () => (
      <div className="w-full h-full relative overflow-hidden flex items-center justify-center" style={{ background: '#0a0a0f' }}>
        <div className="absolute w-16 h-16 rounded-full" style={{ background: '#6366f1', filter: 'blur(20px)', opacity: 0.6, top: '-20%', left: '10%' }} />
        <div className="absolute w-16 h-16 rounded-full" style={{ background: '#ec4899', filter: 'blur(20px)', opacity: 0.6, bottom: '-20%', right: '10%' }} />
        <div className="absolute w-12 h-12 rounded-full" style={{ background: '#06b6d4', filter: 'blur(20px)', opacity: 0.5, top: '40%', right: '30%' }} />
        <div className="relative z-10 flex flex-col items-center gap-1">
          <div className="w-14 h-2.5 rounded-full" style={{ background: 'linear-gradient(90deg, #fff, #6366f1, #ec4899)' }} />
          <div className="w-10 h-1 rounded-full bg-white/40" />
          <div className="w-8 h-2.5 rounded-full mt-1" style={{ background: 'linear-gradient(135deg, #6366f1, #ec4899)' }} />
        </div>
      </div>
    ),
    hero_minimal: () => (
      <div className="w-full h-full bg-white flex flex-col items-center justify-center p-3 gap-1.5">
        <div className="w-16 h-2.5 rounded-full bg-slate-900" />
        <div className="w-12 h-1 rounded-full bg-slate-400" />
        <div className="flex gap-1 mt-1">
          <div className="w-7 h-2.5 rounded-full" style={{ background: accent }} />
          <div className="w-7 h-2.5 rounded-full bg-slate-200" />
        </div>
        <div className="w-px h-3 mt-1" style={{ background: `linear-gradient(to bottom, ${accent}, transparent)` }} />
      </div>
    ),
    hero_image_overlay: () => (
      <div className="w-full h-full relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1e293b, #334155)' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(15,23,42,0.7), rgba(99,102,241,0.4))' }} />
        <div className="relative z-10 h-full flex flex-col justify-center p-3 gap-1">
          <div className="w-12 h-2 rounded-full bg-white" />
          <div className="w-9 h-1 rounded-full bg-white/60" />
          <div className="w-7 h-2.5 rounded-full mt-1" style={{ background: accent }} />
        </div>
      </div>
    ),
    hero_split_dark: () => (
      <div className="w-full h-full flex bg-gray-950 p-2 gap-1.5 items-center">
        <div className="flex-1 flex flex-col gap-0.5">
          <div className="w-3/4 h-1.5 rounded-full bg-white" />
          <div className="w-1/2 h-0.5 rounded-full bg-white/40" />
          <div className="w-1/3 h-2 rounded-full mt-0.5" style={{ background: accent, boxShadow: `0 0 6px ${accent}` }} />
        </div>
        <div className="flex-1 rounded-md h-12" style={{ background: 'linear-gradient(135deg, #6366f1, #1e1b4b)', boxShadow: `0 0 12px ${accent}66` }} />
      </div>
    ),
    hero_animated: () => (
      <div className="w-full h-full relative overflow-hidden flex items-center justify-center" style={{ background: 'radial-gradient(ellipse at top, #1e1b4b, #050818)' }}>
        <div className="absolute rounded-full border" style={{ width: '80%', height: '80%', borderColor: 'rgba(99,102,241,0.2)' }} />
        <div className="absolute rounded-full border" style={{ width: '120%', height: '120%', borderColor: 'rgba(99,102,241,0.1)' }} />
        <div className="absolute w-10 h-10 rounded-full" style={{ background: '#6366f1', filter: 'blur(15px)', opacity: 0.6, top: '10%', right: '10%' }} />
        <div className="relative z-10 flex flex-col items-center gap-1">
          <div className="w-14 h-2.5 rounded-full bg-white" />
          <div className="w-10 h-1 rounded-full bg-white/50" />
          <div className="w-8 h-2.5 rounded-full mt-1" style={{ background: '#6366f1', boxShadow: '0 0 8px #6366f1' }} />
        </div>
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
    features_list: () => (
      <div className="w-full h-full bg-slate-50 p-2 flex flex-col gap-1">
        {[0,1,2,3].map(i => (
          <div key={i} className="flex items-center gap-1.5 bg-white rounded-md px-1.5 py-1">
            <div className="w-2.5 h-2.5 rounded-full flex items-center justify-center" style={{ background: `${accent}22`, color: accent, fontSize: 6 }}>✓</div>
            <div className="flex-1 h-0.5 rounded-full bg-slate-300" />
          </div>
        ))}
      </div>
    ),
    features_glass: () => (
      <div className="w-full h-full relative overflow-hidden p-2" style={{ background: 'linear-gradient(135deg, #0f172a, #1e1b4b)' }}>
        <div className="absolute w-12 h-12 rounded-full" style={{ background: '#6366f1', filter: 'blur(15px)', opacity: 0.4, top: '-20%', left: '20%' }} />
        <div className="grid grid-cols-3 gap-1 relative z-10">
          {[0,1,2,3,4,5].map(i => (
            <div key={i} className="rounded p-1 flex flex-col gap-0.5" style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div className="w-2 h-2 rounded-md" style={{ background: 'linear-gradient(135deg, #6366f1, #6366f155)' }} />
              <div className="w-full h-0.5 rounded-full bg-white/30" />
            </div>
          ))}
        </div>
      </div>
    ),
    features_bento: () => (
      <div className="w-full h-full bg-slate-50 p-2 grid gap-1" style={{ gridTemplateColumns: 'repeat(6, 1fr)', gridAutoRows: 'minmax(20px, 1fr)' }}>
        <div className="rounded p-1 flex flex-col gap-0.5" style={{ gridColumn: 'span 4', background: '#6366f1' }}>
          <div className="w-2 h-2 rounded bg-white/40" />
          <div className="w-3/4 h-0.5 rounded-full bg-white" />
        </div>
        <div className="rounded p-1 bg-white" style={{ gridColumn: 'span 2', border: '1px solid #e2e8f0' }}>
          <div className="w-1.5 h-1.5 rounded mb-0.5" style={{ background: '#6366f155' }} />
          <div className="w-3/4 h-0.5 rounded-full bg-slate-300" />
        </div>
        <div className="rounded p-1 bg-white" style={{ gridColumn: 'span 2', border: '1px solid #e2e8f0' }}>
          <div className="w-1.5 h-1.5 rounded mb-0.5" style={{ background: '#6366f155' }} />
          <div className="w-3/4 h-0.5 rounded-full bg-slate-300" />
        </div>
        <div className="rounded p-1 bg-white" style={{ gridColumn: 'span 4', border: '1px solid #e2e8f0' }}>
          <div className="w-2 h-2 rounded mb-0.5" style={{ background: '#6366f155' }} />
          <div className="w-1/2 h-0.5 rounded-full bg-slate-300" />
        </div>
      </div>
    ),
    features_icons_dark: () => (
      <div className="w-full h-full p-2 grid grid-cols-4 gap-1" style={{ background: '#09090b' }}>
        {[0,1,2,3].map(i => (
          <div key={i} className="flex flex-col items-center gap-0.5">
            <div className="w-4 h-4 rounded flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f133, transparent)', border: '1px solid #6366f166', boxShadow: '0 0 6px #6366f155' }} />
            <div className="w-3/4 h-0.5 rounded-full bg-white/60" />
            <div className="w-1/2 h-0.5 rounded-full bg-white/30" />
          </div>
        ))}
      </div>
    ),
    features_numbered: () => (
      <div className="w-full h-full bg-white p-2 grid grid-cols-2 gap-1.5">
        {[1,2,3,4].map(i => (
          <div key={i}>
            <div className="text-base font-black leading-none" style={{ background: 'linear-gradient(135deg, #6366f1, #6366f155)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>0{i}</div>
            <div className="w-3 h-px my-0.5" style={{ background: '#6366f1', opacity: 0.4 }} />
            <div className="w-3/4 h-1 rounded-full bg-slate-800" />
          </div>
        ))}
      </div>
    ),
    features_centered_grid: () => (
      <div className="w-full h-full bg-slate-50 p-2 grid grid-cols-3 gap-1">
        {[0,1,2,3,4,5].map(i => (
          <div key={i} className="bg-white rounded p-1 flex flex-col items-center gap-0.5" style={{ border: '1px solid rgba(0,0,0,0.04)' }}>
            <div className="w-3 h-3 rounded-full" style={{ background: 'linear-gradient(135deg, #6366f122, #6366f108)' }} />
            <div className="w-3/4 h-0.5 rounded-full bg-slate-700" />
            <div className="w-1/2 h-0.5 rounded-full bg-slate-300" />
          </div>
        ))}
      </div>
    ),
    features_cards_glow: () => (
      <div className="w-full h-full relative overflow-hidden p-2 grid grid-cols-3 gap-1" style={{ background: '#0a0a0f' }}>
        <div className="absolute w-12 h-12 rounded-full" style={{ background: '#6366f1', filter: 'blur(15px)', opacity: 0.5, top: '20%', left: '30%' }} />
        {[0,1,2].map(i => (
          <div key={i} className="rounded p-1 flex flex-col gap-0.5 relative z-10" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 0 8px rgba(99,102,241,0.3)' }}>
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #6366f1, transparent)' }} />
            <div className="w-2.5 h-2.5 rounded" style={{ background: 'linear-gradient(135deg, #6366f1, #6366f166)', boxShadow: '0 0 6px #6366f1' }} />
            <div className="w-3/4 h-0.5 rounded-full bg-white/80 mt-0.5" />
            <div className="w-1/2 h-0.5 rounded-full bg-white/30" />
          </div>
        ))}
      </div>
    ),
    features_split_image: () => (
      <div className="w-full h-full bg-white p-2 flex gap-1.5 items-center">
        <div className="flex-1 rounded h-12" style={{ background: 'linear-gradient(135deg, #6366f130, #6366f110)' }} />
        <div className="flex-1 flex flex-col gap-0.5">
          {[0,1,2,3].map(i => (
            <div key={i} className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded" style={{ background: 'linear-gradient(135deg, #6366f1, #6366f1cc)' }} />
              <div className="flex-1 h-0.5 rounded-full bg-slate-700" />
            </div>
          ))}
        </div>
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
    testimonials_glass: () => (
      <div className="w-full h-full relative overflow-hidden p-2" style={{ background: 'linear-gradient(135deg, #0f172a, #1e1b4b)' }}>
        <div className="absolute w-12 h-12 rounded-full" style={{ background: '#6366f1', filter: 'blur(15px)', opacity: 0.4, top: '-20%', right: '20%' }} />
        <div className="grid grid-cols-3 gap-1 relative z-10">
          {[0,1,2].map(i => (
            <div key={i} className="rounded p-1" style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div className="flex gap-0.5 mb-0.5">{[0,1,2].map(j => <div key={j} className="w-1 h-1" style={{ background: '#fbbf24', borderRadius: 1 }} />)}</div>
              <div className="w-full h-0.5 rounded-full bg-white/30 mb-0.5" />
              <div className="w-2/3 h-0.5 rounded-full bg-white/20" />
              <div className="flex items-center gap-0.5 mt-1 pt-0.5" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#6366f1' }} />
                <div className="flex-1 h-0.5 rounded-full bg-white/40" />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    testimonials_carousel: () => (
      <div className="w-full h-full bg-slate-50 flex flex-col items-center justify-center p-2 gap-1">
        <div className="bg-white rounded-lg p-2 shadow-md w-full" style={{ border: '1px solid rgba(0,0,0,0.04)' }}>
          <div className="text-xl leading-none" style={{ color: '#6366f1', opacity: 0.3 }}>"</div>
          <div className="w-full h-0.5 rounded-full bg-slate-700 mb-0.5" />
          <div className="w-3/4 h-0.5 rounded-full bg-slate-300 mb-1" />
          <div className="flex justify-center gap-0.5 mb-1">{[0,1,2,3,4].map(i => <div key={i} className="w-1 h-1" style={{ background: '#fbbf24', borderRadius: 1 }} />)}</div>
          <div className="flex items-center gap-1 justify-center">
            <div className="w-2 h-2 rounded-full" style={{ background: '#6366f1' }} />
            <div className="w-6 h-0.5 rounded-full bg-slate-700" />
          </div>
        </div>
        <div className="flex gap-0.5">
          <div className="w-3 h-1 rounded-full" style={{ background: '#6366f1' }} />
          <div className="w-1 h-1 rounded-full bg-slate-300" />
          <div className="w-1 h-1 rounded-full bg-slate-300" />
        </div>
      </div>
    ),
    testimonials_minimal: () => (
      <div className="w-full h-full bg-white p-2 grid grid-cols-3 gap-1.5">
        {[0,1,2].map(i => (
          <div key={i} className="flex flex-col gap-0.5">
            <div className="text-base leading-none" style={{ color: '#6366f1' }}>"</div>
            <div className="w-full h-0.5 rounded-full bg-slate-700" />
            <div className="w-3/4 h-0.5 rounded-full bg-slate-700" />
            <div className="w-1/2 h-0.5 rounded-full bg-slate-300" />
            <div className="w-3 h-px mt-0.5" style={{ background: '#6366f1' }} />
            <div className="w-2/3 h-0.5 rounded-full bg-slate-700" />
          </div>
        ))}
      </div>
    ),
    testimonials_video: () => (
      <div className="w-full h-full bg-slate-50 p-2 grid grid-cols-2 gap-1">
        {[0,1].map(i => (
          <div key={i} className="bg-white rounded-md overflow-hidden" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <div className="h-5 w-full" style={{ background: 'linear-gradient(135deg, #94a3b8, #64748b)' }} />
            <div className="p-1">
              <div className="flex gap-0.5 mb-0.5">{[0,1,2,3,4].map(j => <div key={j} className="w-1 h-1" style={{ background: '#fbbf24', borderRadius: 1 }} />)}</div>
              <div className="w-full h-0.5 rounded-full bg-slate-300 mb-0.5" />
              <div className="flex items-center gap-0.5">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#6366f1' }} />
                <div className="w-3 h-0.5 rounded-full bg-slate-700" />
              </div>
            </div>
          </div>
        ))}
      </div>
    ),
    testimonials_stats: () => (
      <div className="w-full h-full bg-white p-2 flex flex-col gap-1">
        <div className="rounded-md p-1 flex justify-around" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(99,102,241,0.02))', border: '1px solid rgba(99,102,241,0.15)' }}>
          {[0,1,2].map(i => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-3 h-1.5 rounded" style={{ background: '#6366f1' }} />
              <div className="w-3 h-0.5 rounded-full bg-slate-400 mt-0.5" />
            </div>
          ))}
        </div>
        <div className="flex-1 grid grid-cols-2 gap-1">
          {[0,1].map(i => (
            <div key={i} className="bg-slate-50 rounded-md p-1">
              <div className="flex gap-0.5 mb-0.5">{[0,1,2,3,4].map(j => <div key={j} className="w-0.5 h-0.5" style={{ background: '#fbbf24', borderRadius: 1 }} />)}</div>
              <div className="w-full h-0.5 rounded-full bg-slate-300 mb-0.5" />
              <div className="flex items-center gap-0.5">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#6366f1' }} />
                <div className="w-3 h-0.5 rounded-full bg-slate-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    testimonials_quotes: () => (
      <div className="w-full h-full bg-slate-50 p-2 grid grid-cols-3 gap-1">
        {[0,1,2].map(i => (
          <div key={i} className="bg-white rounded-md p-1 relative" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <div className="absolute -top-1 right-1 w-3 h-3 rounded-full flex items-center justify-center text-white text-[8px] font-black" style={{ background: 'linear-gradient(135deg, #6366f1, #6366f1cc)', boxShadow: '0 2px 4px rgba(99,102,241,0.4)' }}>"</div>
            <div className="flex gap-0.5 mb-0.5 mt-1">{[0,1,2,3,4].map(j => <div key={j} className="w-0.5 h-0.5" style={{ background: '#fbbf24', borderRadius: 1 }} />)}</div>
            <div className="w-full h-0.5 rounded-full bg-slate-300 mb-0.5" />
            <div className="w-2/3 h-0.5 rounded-full bg-slate-300 mb-0.5" />
            <div className="flex items-center gap-0.5 pt-0.5" style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#6366f1' }} />
              <div className="w-3 h-0.5 rounded-full bg-slate-700" />
            </div>
          </div>
        ))}
      </div>
    ),
    testimonials_dark_grid: () => (
      <div className="w-full h-full p-2 grid grid-cols-2 gap-1" style={{ background: '#09090b' }}>
        {[0,1,2,3].map(i => (
          <div key={i} className="rounded p-1" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="flex gap-0.5 mb-0.5">{[0,1,2,3,4].map(j => <div key={j} className="w-0.5 h-0.5" style={{ background: '#fbbf24', borderRadius: 1 }} />)}</div>
            <div className="w-full h-0.5 rounded-full bg-white/40 mb-0.5" />
            <div className="w-2/3 h-0.5 rounded-full bg-white/20 mb-0.5" />
            <div className="flex items-center gap-0.5">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#6366f1' }} />
              <div className="w-3 h-0.5 rounded-full bg-white/60" />
            </div>
          </div>
        ))}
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
    contact_lead: () => (
      <div className="w-full h-full relative overflow-hidden flex items-center justify-center p-2" style={{ background: 'linear-gradient(135deg, #050818, #1e1b4b)' }}>
        <div className="rounded p-1.5 w-full flex flex-col gap-1" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="w-12 h-1.5 rounded-full bg-white/80 mx-auto" />
          <div className="w-9 h-0.5 rounded-full bg-white/40 mx-auto mb-0.5" />
          {[0,1].map(i => <div key={i} className="h-2 rounded" style={{ background: 'rgba(255,255,255,0.08)' }} />)}
          <div className="h-3 rounded" style={{ background: '#6366f1', boxShadow: '0 0 6px #6366f1' }} />
        </div>
      </div>
    ),
    contact_glass: () => (
      <div className="w-full h-full relative overflow-hidden flex items-center justify-center p-2" style={{ background: 'linear-gradient(135deg, #0f172a, #1e1b4b)' }}>
        <div className="absolute w-12 h-12 rounded-full" style={{ background: '#6366f1', filter: 'blur(15px)', opacity: 0.5, top: '-20%', left: '-10%' }} />
        <div className="rounded-lg p-2 w-full flex flex-col gap-1 relative z-10" style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 8px 16px rgba(0,0,0,0.3)' }}>
          <div className="w-12 h-1.5 rounded-full bg-white mx-auto" />
          <div className="w-9 h-0.5 rounded-full bg-white/40 mx-auto mb-0.5" />
          {[0,1].map(i => <div key={i} className="h-2 rounded" style={{ background: 'rgba(255,255,255,0.08)' }} />)}
          <div className="h-3 rounded" style={{ background: 'linear-gradient(135deg, #6366f1, #6366f1cc)', boxShadow: '0 0 6px #6366f1' }} />
        </div>
      </div>
    ),
    contact_split_image: () => (
      <div className="w-full h-full bg-white flex">
        <div className="flex-1 p-2 flex flex-col gap-1 justify-center">
          <div className="w-12 h-1.5 rounded-full bg-slate-800" />
          <div className="w-9 h-0.5 rounded-full bg-slate-400 mb-0.5" />
          {[0,1].map(i => <div key={i} className="h-1.5 rounded bg-slate-100" />)}
          <div className="h-2 rounded mt-0.5" style={{ background: '#6366f1' }} />
        </div>
        <div className="flex-1" style={{ background: 'linear-gradient(135deg, #6366f1, #6366f188)' }} />
      </div>
    ),
    contact_minimal: () => (
      <div className="w-full h-full bg-white p-2 flex flex-col justify-center gap-1.5">
        <div className="w-14 h-1.5 rounded-full bg-slate-900 mx-auto" />
        <div className="w-9 h-0.5 rounded-full bg-slate-400 mx-auto mb-1" />
        {[0,1,2].map(i => <div key={i} className="border-b-2 border-slate-200 h-2" />)}
        <div className="self-start mt-1 px-2 py-0.5 rounded-full bg-slate-900 flex items-center gap-1">
          <div className="w-3 h-0.5 rounded-full bg-white" />
          <div className="text-white text-[6px]">→</div>
        </div>
      </div>
    ),
    contact_card_floating: () => (
      <div className="w-full h-full relative flex items-center justify-center p-2" style={{ background: 'linear-gradient(135deg, #6366f1, #6366f188)' }}>
        <div className="bg-white rounded-lg p-2 w-full flex flex-col gap-1" style={{ boxShadow: '0 12px 24px rgba(0,0,0,0.2)' }}>
          <div className="w-12 h-1.5 rounded-full bg-slate-800 mx-auto" />
          <div className="w-9 h-0.5 rounded-full bg-slate-400 mx-auto mb-0.5" />
          {[0,1,2].map(i => <div key={i} className="h-1.5 rounded bg-slate-100" />)}
          <div className="h-2 rounded mt-0.5" style={{ background: '#6366f1' }} />
        </div>
      </div>
    ),
    contact_dark_premium: () => (
      <div className="w-full h-full p-2 flex gap-1.5" style={{ background: '#09090b' }}>
        <div className="flex-1 flex flex-col gap-1 justify-center">
          <div className="w-12 h-1.5 rounded-full bg-white" />
          <div className="w-9 h-0.5 rounded-full bg-white/40 mb-0.5" />
          {[0,1,2].map(i => (
            <div key={i} className="rounded p-0.5 flex items-center gap-1" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="w-3 h-3 rounded" style={{ background: 'linear-gradient(135deg, #6366f133, transparent)', border: '1px solid #6366f166' }} />
              <div className="flex-1 h-0.5 rounded-full bg-white/60" />
            </div>
          ))}
        </div>
        <div className="flex-1 rounded-md p-1 flex flex-col gap-0.5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}>
          {[0,1,2].map(i => <div key={i} className="h-1.5 rounded" style={{ background: 'rgba(255,255,255,0.05)' }} />)}
          <div className="h-2 rounded mt-0.5" style={{ background: '#6366f1', boxShadow: '0 0 4px #6366f1' }} />
        </div>
      </div>
    ),
    contact_multi_step: () => (
      <div className="w-full h-full bg-slate-50 p-2 flex flex-col gap-1">
        <div className="text-center">
          <div className="w-12 h-1.5 rounded-full bg-slate-800 mx-auto" />
          <div className="w-9 h-0.5 rounded-full bg-slate-400 mx-auto mt-0.5" />
        </div>
        <div className="flex-1 grid grid-cols-2 gap-1">
          <div className="flex flex-col gap-0.5">
            {[0,1,2].map(i => (
              <div key={i} className="bg-white rounded p-0.5 flex items-center gap-1" style={{ border: '1px solid rgba(0,0,0,0.05)' }}>
                <div className="w-2 h-2 rounded" style={{ background: 'linear-gradient(135deg, #6366f1, #6366f1cc)' }} />
                <div className="flex-1 h-0.5 rounded-full bg-slate-700" />
              </div>
            ))}
          </div>
          <div className="bg-white rounded p-1 flex flex-col gap-0.5" style={{ border: '1px solid rgba(0,0,0,0.05)' }}>
            {[0,1,2].map(i => <div key={i} className="h-1.5 rounded bg-slate-100" />)}
            <div className="h-2 rounded mt-0.5" style={{ background: '#6366f1' }} />
          </div>
        </div>
      </div>
    ),
    contact_centered_box: () => (
      <div className="w-full h-full relative overflow-hidden flex items-center justify-center p-2" style={{ background: 'linear-gradient(135deg, #050818, #1e1b4b)' }}>
        <div className="absolute w-10 h-10 rounded-full" style={{ background: '#6366f1', filter: 'blur(12px)', opacity: 0.5, bottom: '-20%', right: '20%' }} />
        <div className="bg-white rounded-lg p-2 w-full flex flex-col gap-1 relative z-10" style={{ boxShadow: '0 12px 24px rgba(0,0,0,0.4), 0 0 16px rgba(99,102,241,0.3)' }}>
          {[0,1,2].map(i => <div key={i} className="h-1.5 rounded bg-slate-100" />)}
          <div className="h-2 rounded mt-0.5" style={{ background: '#6366f1' }} />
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
    pricing_simple: () => (
      <div className="w-full h-full bg-amber-50 flex items-center justify-center p-2">
        <div className="bg-white rounded-lg p-2 w-full flex flex-col gap-0.5 items-center" style={{ border: '2px solid #fbbf24' }}>
          <div className="text-base font-black" style={{ color: '#fbbf24' }}>₪199</div>
          <div className="w-9 h-0.5 rounded-full bg-slate-300" />
          {[0,1,2].map(i => (
            <div key={i} className="flex items-center gap-1 w-full">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#fbbf2433', color: '#fbbf24' }} />
              <div className="flex-1 h-0.5 rounded-full bg-slate-300" />
            </div>
          ))}
          <div className="h-2 w-full rounded mt-0.5" style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }} />
        </div>
      </div>
    ),
    pricing_glass: () => (
      <div className="w-full h-full relative overflow-hidden p-2 flex gap-1 items-center" style={{ background: 'linear-gradient(135deg, #0f172a, #1e1b4b)' }}>
        <div className="absolute w-12 h-12 rounded-full" style={{ background: '#6366f1', filter: 'blur(15px)', opacity: 0.4, top: '20%', left: '40%' }} />
        {[false, true, false].map((hi, i) => (
          <div key={i} className="flex-1 rounded-lg p-1 flex flex-col gap-0.5 relative z-10" style={{
            background: hi ? 'linear-gradient(135deg, #6366f1, #6366f1aa)' : 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(8px)',
            border: hi ? 'none' : '1px solid rgba(255,255,255,0.1)',
            transform: hi ? 'translateY(-3px)' : 'none',
            boxShadow: hi ? '0 8px 16px rgba(99,102,241,0.5)' : 'none',
          }}>
            <div className="w-full h-1 rounded-full" style={{ background: hi ? '#fff' : '#6366f1', opacity: 0.5 }} />
            <div className="w-2/3 h-1.5 rounded-full bg-white" />
            {[0,1].map(j => <div key={j} className="w-full h-0.5 rounded-full bg-white/30" />)}
          </div>
        ))}
      </div>
    ),
    pricing_toggle: () => (
      <div className="w-full h-full bg-slate-50 p-2 flex flex-col gap-1">
        <div className="flex justify-center">
          <div className="bg-white rounded-full p-0.5 flex gap-0.5" style={{ border: '1px solid rgba(0,0,0,0.06)' }}>
            <div className="px-2 py-0.5 rounded-full" style={{ background: 'linear-gradient(135deg, #6366f1, #6366f1cc)' }}>
              <div className="w-4 h-1 rounded-full bg-white" />
            </div>
            <div className="px-2 py-0.5">
              <div className="w-4 h-1 rounded-full bg-slate-300" />
            </div>
          </div>
        </div>
        <div className="flex-1 flex gap-1">
          {[false, true, false].map((hi, i) => (
            <div key={i} className="flex-1 rounded p-1 flex flex-col gap-0.5" style={{ background: hi ? '#6366f1' : '#fff', border: hi ? 'none' : '1px solid rgba(0,0,0,0.05)' }}>
              <div className="w-full h-1 rounded-full" style={{ background: hi ? '#fff' : '#6366f1', opacity: 0.5 }} />
              <div className="w-2/3 h-1 rounded-full" style={{ background: hi ? '#fff' : '#6366f1' }} />
              <div className="w-full h-1 rounded mt-0.5" style={{ background: hi ? '#fff' : '#6366f1' }} />
            </div>
          ))}
        </div>
      </div>
    ),
    pricing_compare: () => (
      <div className="w-full h-full bg-slate-50 p-2">
        <div className="bg-white rounded-md overflow-hidden flex flex-col" style={{ boxShadow: '0 4px 8px rgba(0,0,0,0.05)' }}>
          <div className="flex">
            <div className="flex-1 p-1 bg-slate-100" />
            <div className="flex-1 p-1 text-center bg-white" />
            <div className="flex-1 p-1 text-center" style={{ background: '#6366f1' }}>
              <div className="w-3/4 h-1 rounded-full bg-white mx-auto" />
            </div>
            <div className="flex-1 p-1 text-center bg-white" />
          </div>
          {[0,1,2,3].map(i => (
            <div key={i} className="flex" style={{ borderTop: '1px solid #f1f5f9' }}>
              <div className="flex-1 p-0.5"><div className="h-0.5 rounded-full bg-slate-700 w-3/4" /></div>
              <div className="flex-1 p-0.5"><div className="h-0.5 rounded-full bg-slate-300 w-1/2 mx-auto" /></div>
              <div className="flex-1 p-0.5"><div className="h-0.5 rounded-full mx-auto w-1/2" style={{ background: '#6366f1' }} /></div>
              <div className="flex-1 p-0.5"><div className="h-0.5 rounded-full bg-slate-300 w-1/2 mx-auto" /></div>
            </div>
          ))}
        </div>
      </div>
    ),
    pricing_dark_premium: () => (
      <div className="w-full h-full p-2 flex gap-1 items-center" style={{ background: '#09090b' }}>
        {[false, true, false].map((hi, i) => (
          <div key={i} className="flex-1 rounded p-1 flex flex-col gap-0.5 relative" style={{
            background: hi ? 'linear-gradient(135deg, #6366f1, #6366f188)' : 'rgba(255,255,255,0.03)',
            border: hi ? 'none' : '1px solid rgba(255,255,255,0.08)',
            transform: hi ? 'translateY(-3px)' : 'none',
            boxShadow: hi ? '0 8px 16px rgba(99,102,241,0.5), 0 0 12px rgba(99,102,241,0.3)' : 'none',
          }}>
            {hi && <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-1 rounded-full bg-white" />}
            <div className="w-full h-1 rounded-full" style={{ background: hi ? '#fff' : '#6366f1', opacity: 0.5 }} />
            <div className="w-2/3 h-1 rounded-full bg-white" />
            <div className="w-full h-1 rounded mt-0.5" style={{ background: hi ? '#fff' : 'rgba(255,255,255,0.06)', border: hi ? 'none' : '1px solid rgba(255,255,255,0.15)' }} />
          </div>
        ))}
      </div>
    ),
    pricing_minimal: () => (
      <div className="w-full h-full bg-white flex p-2">
        {[false, true, false].map((hi, i) => (
          <div key={i} className="flex-1 p-1" style={{ borderLeft: i > 0 ? '1px solid #f1f5f9' : 'none' }}>
            <div className="text-[6px] uppercase tracking-wider mb-0.5 text-slate-400 font-bold">תכנית</div>
            <div className="text-base font-black leading-none text-slate-800">{hi ? '₪199' : '₪99'}</div>
            <div className="w-3/4 h-px my-0.5 bg-slate-200" />
            {[0,1].map(j => (
              <div key={j} className="flex items-center gap-1 mt-0.5">
                <span className="text-[6px] font-black" style={{ color: '#6366f1' }}>—</span>
                <div className="flex-1 h-px bg-slate-700" />
              </div>
            ))}
            <div className="mt-1 text-[6px] font-bold" style={{ color: hi ? '#6366f1' : '#0f172a', borderBottom: '1px solid', display: 'inline-block', paddingBottom: 1 }}>בחר →</div>
          </div>
        ))}
      </div>
    ),
    pricing_two_plans: () => (
      <div className="w-full h-full bg-slate-50 p-2 flex gap-1 items-center">
        <div className="flex-1 bg-white rounded p-1.5 flex flex-col gap-0.5" style={{ border: '1px solid rgba(0,0,0,0.04)' }}>
          <div className="text-[7px] font-bold text-slate-700">אישי</div>
          <div className="text-sm font-black leading-none" style={{ color: '#6366f1' }}>₪99</div>
          {[0,1,2].map(i => (
            <div key={i} className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-slate-200" />
              <div className="flex-1 h-px bg-slate-300" />
            </div>
          ))}
          <div className="h-2 rounded mt-0.5 bg-slate-800" />
        </div>
        <div className="flex-1 rounded p-1.5 flex flex-col gap-0.5 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f172a, #1e293b)' }}>
          <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full" style={{ background: 'rgba(99,102,241,0.3)', filter: 'blur(6px)' }} />
          <div className="text-[7px] font-bold text-white">עסקי</div>
          <div className="text-sm font-black leading-none" style={{ color: '#6366f1' }}>₪299</div>
          {[0,1,2].map(i => (
            <div key={i} className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full" style={{ background: '#6366f1' }} />
              <div className="flex-1 h-px bg-white/40" />
            </div>
          ))}
          <div className="h-2 rounded mt-0.5" style={{ background: 'linear-gradient(135deg, #6366f1, #6366f1cc)' }} />
        </div>
      </div>
    ),
    pricing_gradient: () => (
      <div className="w-full h-full bg-white p-2 flex gap-1 items-center">
        {[
          { bg: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
          { bg: 'linear-gradient(135deg, #ec4899, #f43f5e)' },
          { bg: 'linear-gradient(135deg, #06b6d4, #3b82f6)' },
        ].map((p, i) => (
          <div key={i} className="flex-1 rounded p-1 flex flex-col gap-0.5 relative overflow-hidden text-white" style={{ background: p.bg, transform: i === 1 ? 'translateY(-3px)' : 'none' }}>
            <div className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-white/20" style={{ filter: 'blur(6px)' }} />
            <div className="w-full h-1 rounded-full bg-white/40" />
            <div className="w-2/3 h-1.5 rounded-full bg-white" />
            {[0,1].map(j => <div key={j} className="w-full h-0.5 rounded-full bg-white/30" />)}
            <div className="h-1.5 rounded mt-0.5 bg-white" />
          </div>
        ))}
      </div>
    ),
    pricing_feature_focus: () => (
      <div className="w-full h-full bg-amber-50 p-2 flex gap-1 items-stretch">
        {[false, true, false].map((hi, i) => (
          <div key={i} className="flex-1 bg-white rounded p-1 flex flex-col gap-0.5 relative" style={{
            border: hi ? '2px solid #6366f1' : '1px solid rgba(0,0,0,0.05)',
            boxShadow: hi ? '0 4px 12px rgba(99,102,241,0.2)' : 'none',
            transform: hi ? 'translateY(-2px)' : 'none',
          }}>
            {hi && <div className="absolute top-0.5 left-0.5 px-1 rounded-full text-white text-[5px] font-bold" style={{ background: 'linear-gradient(135deg, #6366f1, #6366f1cc)' }}>מומלץ</div>}
            <div className="text-[7px] font-bold text-slate-800 mt-1.5">תכנית</div>
            <div className="text-base font-black leading-none" style={{ color: '#6366f1' }}>{hi ? '₪249' : '₪99'}</div>
            {[0,1,2].map(j => (
              <div key={j} className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-sm flex items-center justify-center text-white text-[5px] font-bold" style={{ background: 'linear-gradient(135deg, #6366f1, #6366f1cc)' }}>✓</div>
                <div className="flex-1 h-0.5 rounded-full bg-slate-300" />
              </div>
            ))}
            <div className="h-1.5 rounded mt-0.5" style={{ background: hi ? 'linear-gradient(135deg, #6366f1, #6366f1cc)' : 'transparent', border: hi ? 'none' : '1px solid #6366f1' }} />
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
    navbar_glass: () => (
      <div className="w-full h-full relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1e1b4b, #312e81)' }}>
        <div className="absolute inset-0 flex items-center justify-between px-3" style={{ background: 'rgba(15,23,42,0.4)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>
          <div className="w-8 h-2 rounded bg-white/90" />
          <div className="flex gap-2">
            {[0,1,2,3].map(i => <div key={i} className="w-4 h-1 rounded-full bg-white/50" />)}
          </div>
          <div className="w-7 h-3 rounded" style={{ background: '#6366f1', boxShadow: '0 0 8px rgba(99,102,241,0.8)' }} />
        </div>
      </div>
    ),
    navbar_pill: () => (
      <div className="w-full h-full flex items-center justify-center px-2" style={{ background: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)' }}>
        <div className="w-full h-6 rounded-full bg-white shadow-md flex items-center justify-between px-2 gap-1" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          <div className="w-5 h-1.5 rounded bg-slate-800" />
          <div className="flex gap-1">
            {[0,1,2,3].map(i => <div key={i} className="w-2.5 h-0.5 rounded-full bg-slate-400" />)}
          </div>
          <div className="w-4 h-2.5 rounded-full" style={{ background: '#6366f1' }} />
        </div>
      </div>
    ),
    navbar_centered: () => (
      <div className="w-full h-full bg-white flex items-center justify-between px-3 border-b border-slate-100">
        <div className="flex gap-1.5">
          {[0,1].map(i => <div key={i} className="w-3 h-1 rounded-full bg-slate-400" />)}
        </div>
        <div className="w-6 h-2.5 rounded bg-slate-900" />
        <div className="flex gap-1.5 items-center">
          {[0,1].map(i => <div key={i} className="w-3 h-1 rounded-full bg-slate-400" />)}
          <div className="w-5 h-2.5 rounded" style={{ background: '#6366f1' }} />
        </div>
      </div>
    ),
    navbar_minimal: () => (
      <div className="w-full h-full bg-white flex items-center justify-between px-4">
        <div className="w-7 h-1.5 rounded bg-slate-900" />
        <div className="flex gap-3">
          {[0,1,2,3].map(i => <div key={i} className="w-3 h-0.5 rounded bg-slate-900" />)}
        </div>
        <div className="w-5 h-0.5 rounded" style={{ background: '#6366f1' }} />
      </div>
    ),
    navbar_gradient: () => (
      <div className="w-full h-full flex items-center justify-between px-3" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #6366f1 100%)' }}>
        <div className="w-8 h-2 rounded bg-white" />
        <div className="flex gap-2">
          {[0,1,2,3].map(i => <div key={i} className="w-4 h-1 rounded-full bg-white/80" />)}
        </div>
        <div className="w-6 h-3 rounded bg-white" />
      </div>
    ),
    navbar_split: () => (
      <div className="w-full h-full bg-white flex items-center px-3 gap-2 border-b border-slate-100">
        <div className="flex-1 flex gap-1.5 justify-start">
          {[0,1].map(i => <div key={i} className="w-3 h-1 rounded-full bg-slate-400" />)}
        </div>
        <div className="w-7 h-2.5 rounded bg-slate-900" />
        <div className="flex-1 flex gap-1.5 justify-end items-center">
          {[0,1].map(i => <div key={i} className="w-3 h-1 rounded-full bg-slate-400" />)}
          <div className="w-5 h-2.5 rounded" style={{ background: '#6366f1' }} />
        </div>
      </div>
    ),
    navbar_premium: () => (
      <div className="w-full h-full flex flex-col" style={{ background: '#0a0a0f' }}>
        <div className="h-0.5 w-full" style={{ background: 'linear-gradient(90deg, transparent, #6366f1, transparent)' }} />
        <div className="flex-1 flex items-center justify-between px-3" style={{ borderBottom: '1px solid rgba(99,102,241,0.2)' }}>
          <div className="w-8 h-2 rounded bg-white" />
          <div className="flex gap-2">
            {[0,1,2,3].map(i => <div key={i} className="w-4 h-1 rounded-full bg-white/60" />)}
          </div>
          <div className="w-6 h-3 rounded" style={{ background: '#6366f1', boxShadow: '0 0 8px rgba(99,102,241,0.6)' }} />
        </div>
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
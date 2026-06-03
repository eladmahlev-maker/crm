import { getSectionDef } from './sectionCatalog.jsx';
import { Trash2, Edit3, GripVertical, ArrowUp, ArrowDown } from 'lucide-react';

// Renders a grayscale skeleton preview of the wireframe.
// Each section shows as a "box" with placeholder content.

function SectionPreview({ section, isActive }) {
  const def = getSectionDef(section.id);
  const data = section.data || {};

  if (section.id === 'hero') {
    return (
      <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl px-12 py-16 text-center">
        <div className="text-slate-800 text-3xl font-bold mb-3">
          {data.title || 'כותרת ראשית כאן'}
        </div>
        {data.subtitle && <div className="text-slate-500 text-sm mb-6 max-w-lg mx-auto">{data.subtitle}</div>}
        <div className="flex gap-2 justify-center">
          <div className="bg-slate-800 text-white px-5 py-2 rounded-lg text-sm">{data.cta_primary || 'כפתור ראשי'}</div>
          {data.cta_secondary && <div className="border border-slate-300 text-slate-700 px-5 py-2 rounded-lg text-sm">{data.cta_secondary}</div>}
        </div>
      </div>
    );
  }

  if (section.id === 'about') {
    return (
      <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-10 grid grid-cols-2 gap-6">
        <div>
          <div className="text-slate-800 text-xl font-bold mb-3">{data.title || 'אודות'}</div>
          <div className="text-slate-500 text-sm leading-relaxed">{data.content || 'תוכן האודות שלך יופיע כאן...'}</div>
        </div>
        <div className="bg-slate-100 rounded-xl flex items-center justify-center text-slate-300 text-4xl">🖼️</div>
      </div>
    );
  }

  if (section.id === 'features' || section.id === 'steps') {
    const items = data.items_text ? data.items_text.split('\n').filter(Boolean).slice(0, 6) : [];
    return (
      <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-10">
        <div className="text-slate-800 text-xl font-bold mb-5 text-center">{data.title || def?.label}</div>
        <div className="grid grid-cols-3 gap-3">
          {(items.length ? items : ['', '', '']).map((line, i) => {
            const [t, d] = (line || '').split('|').map(s => s.trim());
            return (
              <div key={i} className="bg-slate-50 rounded-xl p-4">
                <div className="w-8 h-8 rounded-lg bg-slate-300 mb-2"></div>
                <div className="text-slate-700 text-sm font-semibold">{t || `יתרון ${i + 1}`}</div>
                <div className="text-slate-400 text-xs mt-1">{d || 'תיאור'}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (section.id === 'testimonials') {
    const items = data.items_text ? data.items_text.split('\n').filter(Boolean).slice(0, 3) : ['', '', ''];
    return (
      <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-10">
        <div className="text-slate-800 text-xl font-bold mb-5 text-center">{data.title || 'מה אומרים עלינו'}</div>
        <div className="grid grid-cols-3 gap-3">
          {items.map((line, i) => {
            const [n, r, c] = (line || '').split('|').map(s => s.trim());
            return (
              <div key={i} className="bg-white rounded-xl p-4 border border-slate-200">
                <div className="text-amber-400 text-xs mb-2">★★★★★</div>
                <div className="text-slate-600 text-xs leading-relaxed mb-3">{c || 'המלצת לקוח...'}</div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-slate-300"></div>
                  <div>
                    <div className="text-slate-700 text-xs font-semibold">{n || 'שם'}</div>
                    <div className="text-slate-400 text-xs">{r || 'תפקיד'}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (section.id === 'stats') {
    const items = data.items_text ? data.items_text.split('\n').filter(Boolean).slice(0, 4) : ['', '', '', ''];
    return (
      <div className="bg-slate-800 border-2 border-dashed border-slate-400 rounded-2xl p-8">
        <div className="grid grid-cols-4 gap-4">
          {items.map((line, i) => {
            const [v, l] = (line || '').split('|').map(s => s.trim());
            return (
              <div key={i} className="text-center">
                <div className="text-white text-2xl font-black">{v || '00+'}</div>
                <div className="text-slate-300 text-xs mt-1">{l || 'תיאור'}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (section.id === 'pricing') {
    const items = data.plans_text ? data.plans_text.split('\n').filter(Boolean).slice(0, 3) : ['', '', ''];
    return (
      <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-10">
        <div className="text-slate-800 text-xl font-bold mb-5 text-center">{data.title || 'מחירים'}</div>
        <div className="grid grid-cols-3 gap-3">
          {items.map((line, i) => {
            const parts = (line || '').split('|').map(s => s.trim());
            return (
              <div key={i} className={`rounded-xl p-4 ${i === 1 ? 'bg-slate-800 text-white' : 'bg-slate-50'}`}>
                <div className={`text-sm font-semibold ${i === 1 ? 'text-white' : 'text-slate-700'}`}>{parts[0] || `חבילה ${i + 1}`}</div>
                <div className={`text-2xl font-black mt-2 ${i === 1 ? 'text-white' : 'text-slate-800'}`}>{parts[1] || '₪—'}</div>
                <div className={`text-xs mt-3 ${i === 1 ? 'text-slate-300' : 'text-slate-500'}`}>{parts[2] || 'יתרונות...'}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (section.id === 'faq') {
    const items = data.items_text ? data.items_text.split('\n').filter(Boolean).slice(0, 4) : ['', '', '', ''];
    return (
      <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-10">
        <div className="text-slate-800 text-xl font-bold mb-5 text-center">{data.title || 'שאלות נפוצות'}</div>
        <div className="space-y-2 max-w-xl mx-auto">
          {items.map((line, i) => {
            const [q] = (line || '').split('|').map(s => s.trim());
            return (
              <div key={i} className="bg-slate-50 rounded-lg px-4 py-3 flex items-center justify-between">
                <span className="text-slate-700 text-sm">{q || `שאלה ${i + 1}?`}</span>
                <span className="text-slate-400">+</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (section.id === 'team') {
    const items = data.members_text ? data.members_text.split('\n').filter(Boolean).slice(0, 4) : ['', '', '', ''];
    return (
      <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-10">
        <div className="text-slate-800 text-xl font-bold mb-5 text-center">{data.title || 'הצוות שלנו'}</div>
        <div className="grid grid-cols-4 gap-3">
          {items.map((line, i) => {
            const [n, r] = (line || '').split('|').map(s => s.trim());
            return (
              <div key={i} className="text-center">
                <div className="w-16 h-16 rounded-full bg-slate-200 mx-auto mb-2"></div>
                <div className="text-slate-700 text-sm font-semibold">{n || 'שם'}</div>
                <div className="text-slate-400 text-xs">{r || 'תפקיד'}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (section.id === 'gallery') {
    return (
      <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-10">
        <div className="text-slate-800 text-xl font-bold mb-5 text-center">{data.title || 'גלריה'}</div>
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <div key={i} className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center text-slate-300 text-2xl">🖼️</div>
          ))}
        </div>
      </div>
    );
  }

  if (section.id === 'cta') {
    return (
      <div className="bg-slate-800 border-2 border-dashed border-slate-400 rounded-2xl p-12 text-center">
        <div className="text-white text-2xl font-bold mb-2">{data.title || 'מוכן להתחיל?'}</div>
        {data.subtitle && <div className="text-slate-300 text-sm mb-5">{data.subtitle}</div>}
        <div className="inline-block bg-white text-slate-800 px-6 py-2.5 rounded-lg text-sm font-semibold">
          {data.cta_primary || 'התחל עכשיו'}
        </div>
      </div>
    );
  }

  if (section.id === 'contact') {
    return (
      <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-10 grid grid-cols-2 gap-6">
        <div>
          <div className="text-slate-800 text-xl font-bold mb-3">{data.title || 'צור קשר'}</div>
          {data.subtitle && <div className="text-slate-500 text-sm mb-4">{data.subtitle}</div>}
          <div className="space-y-2 text-sm text-slate-600">
            {data.phone && <div>📞 {data.phone}</div>}
            {data.email && <div>✉️ {data.email}</div>}
            {data.address && <div>📍 {data.address}</div>}
          </div>
        </div>
        <div className="space-y-2">
          {[1, 2, 3].map(i => <div key={i} className="h-9 bg-slate-100 rounded-lg"></div>)}
          <div className="h-20 bg-slate-100 rounded-lg"></div>
          <div className="h-9 bg-slate-800 rounded-lg"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-10 text-center">
      <div className="text-slate-500">{def?.icon} {def?.label}</div>
    </div>
  );
}

export default function WireframePreview({ sections, activeId, onEdit, onRemove, onMoveUp, onMoveDown }) {
  return (
    <div className="space-y-3 p-6 bg-gradient-to-b from-slate-50 to-slate-100 rounded-3xl min-h-full">
      {/* Browser chrome */}
      <div className="bg-white rounded-t-2xl border border-slate-200 px-4 py-2.5 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-300"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-300"></div>
          <div className="w-3 h-3 rounded-full bg-green-300"></div>
        </div>
        <div className="flex-1 mx-4 bg-slate-100 rounded-md py-1 px-3 text-xs text-slate-400 text-center">your-website.com</div>
      </div>

      {/* Navbar placeholder */}
      <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl px-8 py-4 flex items-center justify-between">
        <div className="w-24 h-5 bg-slate-200 rounded"></div>
        <div className="flex gap-6">
          <div className="w-12 h-3 bg-slate-200 rounded"></div>
          <div className="w-12 h-3 bg-slate-200 rounded"></div>
          <div className="w-12 h-3 bg-slate-200 rounded"></div>
        </div>
        <div className="w-20 h-7 bg-slate-800 rounded-lg"></div>
      </div>

      {sections.length === 0 && (
        <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-16 text-center text-slate-400">
          <div className="text-5xl mb-3">📐</div>
          <div className="font-semibold">השלד שלך יבנה כאן</div>
          <div className="text-sm mt-1">התחל להוסיף סקשנים מהפאנל בצד</div>
        </div>
      )}

      {sections.map((section, idx) => {
        const isActive = section.id === activeId;
        return (
          <div key={`${section.id}_${idx}`} className={`relative group transition-all ${isActive ? 'ring-2 ring-primary ring-offset-2 rounded-2xl' : ''}`}>
            <SectionPreview section={section} isActive={isActive} />
            <div className="absolute top-3 left-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded-lg shadow-lg border border-slate-200 p-1">
              <button onClick={() => onMoveUp(idx)} disabled={idx === 0} className="p-1.5 hover:bg-slate-100 rounded disabled:opacity-30" title="העבר למעלה"><ArrowUp className="w-3.5 h-3.5" /></button>
              <button onClick={() => onMoveDown(idx)} disabled={idx === sections.length - 1} className="p-1.5 hover:bg-slate-100 rounded disabled:opacity-30" title="העבר למטה"><ArrowDown className="w-3.5 h-3.5" /></button>
              <button onClick={() => onEdit(section)} className="p-1.5 hover:bg-primary/10 text-primary rounded" title="ערוך"><Edit3 className="w-3.5 h-3.5" /></button>
              <button onClick={() => onRemove(idx)} className="p-1.5 hover:bg-red-50 text-red-500 rounded" title="הסר"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          </div>
        );
      })}

      {/* Footer placeholder */}
      {sections.length > 0 && (
        <div className="bg-slate-800 border-2 border-dashed border-slate-400 rounded-2xl px-8 py-6">
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="space-y-2">
                <div className="w-16 h-3 bg-slate-500 rounded"></div>
                <div className="w-20 h-2 bg-slate-600 rounded"></div>
                <div className="w-20 h-2 bg-slate-600 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
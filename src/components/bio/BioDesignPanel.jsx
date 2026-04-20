import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

const PRESETS = [
  { name: 'לילה', bgGradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', accentColor: '#6366f1', textColor: '#ffffff' },
  { name: 'שקיעה', bgGradient: 'linear-gradient(135deg, #1a0533 0%, #6b21a8 100%)', accentColor: '#e879f9', textColor: '#ffffff' },
  { name: 'אוקיינוס', bgGradient: 'linear-gradient(135deg, #0c4a6e 0%, #0891b2 100%)', accentColor: '#22d3ee', textColor: '#ffffff' },
  { name: 'יער', bgGradient: 'linear-gradient(135deg, #052e16 0%, #166534 100%)', accentColor: '#4ade80', textColor: '#ffffff' },
  { name: 'אש', bgGradient: 'linear-gradient(135deg, #450a0a 0%, #b91c1c 100%)', accentColor: '#fb923c', textColor: '#ffffff' },
  { name: 'מינימל', bgGradient: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', accentColor: '#6366f1', textColor: '#0f172a' },
  { name: 'ורדים', bgGradient: 'linear-gradient(135deg, #4a044e 0%, #a21caf 100%)', accentColor: '#f472b6', textColor: '#ffffff' },
  { name: 'זהב', bgGradient: 'linear-gradient(135deg, #292524 0%, #78350f 100%)', accentColor: '#fbbf24', textColor: '#ffffff' },
];

const BTN_STYLES = [
  { id: 'rounded', label: 'מעוגל', preview: 'rounded-xl' },
  { id: 'pill', label: 'עיגול', preview: 'rounded-full' },
  { id: 'square', label: 'מרובע', preview: 'rounded' },
];

const FONTS = ['Heebo', 'Arial', 'Georgia', 'Courier New'];

export default function BioDesignPanel({ page, onChange }) {
  const d = page.design || {};
  const setDesign = (key, val) => onChange(p => ({ ...p, design: { ...p.design, [key]: val } }));

  return (
    <div className="space-y-5">
      {/* Presets */}
      <div>
        <p className="text-xs font-bold text-foreground mb-2">ערכות צבעים מוכנות</p>
        <div className="grid grid-cols-4 gap-2">
          {PRESETS.map(preset => (
            <button
              key={preset.name}
              onClick={() => onChange(p => ({ ...p, design: { ...p.design, ...preset } }))}
              className="flex flex-col items-center gap-1 group"
            >
              <div
                className="w-full h-10 rounded-xl border-2 border-transparent group-hover:border-primary transition-all"
                style={{ background: preset.bgGradient }}
              />
              <span className="text-[10px] text-muted-foreground">{preset.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="h-px bg-border" />

      {/* Custom colors */}
      <div className="space-y-3">
        <p className="text-xs font-bold text-foreground">צבעים מותאמים</p>
        {[
          { key: 'accentColor', label: 'צבע ראשי' },
          { key: 'textColor', label: 'צבע טקסט' },
          { key: 'bgColor', label: 'צבע רקע (ללא גרדיאנט)' },
        ].map(({ key, label }) => (
          <div key={key} className="flex items-center gap-3">
            <input
              type="color"
              value={d[key] || '#6366f1'}
              onChange={e => setDesign(key, e.target.value)}
              className="w-8 h-8 rounded-lg border border-border cursor-pointer"
            />
            <Label className="text-xs text-muted-foreground">{label}</Label>
            <span className="mr-auto font-mono text-xs text-muted-foreground">{d[key] || ''}</span>
          </div>
        ))}
      </div>

      <div className="h-px bg-border" />

      {/* Button style */}
      <div>
        <p className="text-xs font-bold text-foreground mb-2">סגנון כפתורים</p>
        <div className="flex gap-2">
          {BTN_STYLES.map(s => (
            <button
              key={s.id}
              onClick={() => setDesign('btnStyle', s.id)}
              className={`flex-1 py-2 text-xs font-semibold border transition-all ${d.btnStyle === s.id ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:border-muted-foreground'} ${s.preview}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Font */}
      <div>
        <p className="text-xs font-bold text-foreground mb-2">פונט</p>
        <div className="grid grid-cols-2 gap-2">
          {FONTS.map(f => (
            <button
              key={f}
              onClick={() => setDesign('fontFamily', f)}
              className={`py-2 text-xs border rounded-xl transition-all ${d.fontFamily === f ? 'border-primary bg-primary/10 text-primary font-semibold' : 'border-border text-muted-foreground hover:border-muted-foreground'}`}
              style={{ fontFamily: f }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
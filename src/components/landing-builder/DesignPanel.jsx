import { useState } from 'react';
import { Palette, Type, Code, Layers, ChevronDown, ChevronUp, Upload, ImageIcon } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FONT_OPTIONS, SCALE_OPTIONS, WEIGHT_OPTIONS, LETTER_SPACING_OPTIONS, LINE_HEIGHT_OPTIONS, ensureFontLoaded } from '@/lib/typography';
import { useEffect } from 'react';

const COLOR_PRESETS = [
  { label: 'אינדיגו', bg: '#1e1b4b', bg2: '#312e81', accent: '#6366f1', text: '#ffffff' },
  { label: 'כחול כהה', bg: '#0f172a', bg2: '#1e3a5f', accent: '#3b82f6', text: '#ffffff' },
  { label: 'ירוק', bg: '#052e16', bg2: '#14532d', accent: '#22c55e', text: '#ffffff' },
  { label: 'אדום', bg: '#450a0a', bg2: '#7f1d1d', accent: '#ef4444', text: '#ffffff' },
  { label: 'כתום', bg: '#431407', bg2: '#7c2d12', accent: '#f97316', text: '#ffffff' },
  { label: 'ורוד', bg: '#500724', bg2: '#831843', accent: '#ec4899', text: '#ffffff' },
  { label: 'סגול', bg: '#2e1065', bg2: '#4c1d95', accent: '#a855f7', text: '#ffffff' },
  { label: 'טורקיז', bg: '#042f2e', bg2: '#134e4a', accent: '#14b8a6', text: '#ffffff' },
  { label: 'ברונזה', bg: '#1c1008', bg2: '#44260a', accent: '#d97706', text: '#ffffff' },
  { label: 'בהיר נקי', bg: '#ffffff', bg2: '#f8fafc', accent: '#6366f1', text: '#111827' },
  { label: 'אפור מודרני', bg: '#111827', bg2: '#1f2937', accent: '#9ca3af', text: '#ffffff' },
  { label: 'שחור מט', bg: '#09090b', bg2: '#18181b', accent: '#e4e4e7', text: '#ffffff' },
];

function Section({ title, icon: Icon, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between px-4 py-3 bg-muted/40 hover:bg-muted/70 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Icon className="w-4 h-4 text-primary" />
          {title}
        </span>
        {open ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
      </button>
      {open && <div className="p-4 space-y-3 bg-card">{children}</div>}
    </div>
  );
}

export default function DesignPanel({ design, onChange }) {
  const update = (key, value) => onChange({ ...design, [key]: value });
  const [colorMode, setColorMode] = useState('presets'); // 'presets' | 'custom'
  const [logoUploading, setLogoUploading] = useState(false);
  const [heroUploading, setHeroUploading] = useState(false);
  const [formBgUploading, setFormBgUploading] = useState(false);

  const handleFormBgUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormBgUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    update('formBgImage', file_url);
    setFormBgUploading(false);
  };

  const handleHeroUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setHeroUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    update('heroBgImage', file_url);
    setHeroUploading(false);
  };

  const applyPreset = (preset) => {
    onChange({
      ...design,
      bgColor: preset.bg,
      bgColor2: preset.bg2 || preset.bg,
      accentColor: preset.accent,
      textColor: preset.text,
    });
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    update('logoUrl', file_url);
    setLogoUploading(false);
  };

  return (
    <div className="space-y-3" dir="rtl">

      {/* Logo */}
      <Section title="לוגו" icon={ImageIcon}>
        <div>
          {design.logoUrl ? (
            <div className="flex items-center gap-3">
              <img src={design.logoUrl} alt="לוגו" className="h-12 max-w-[120px] object-contain rounded-lg border border-border bg-muted p-1" />
              <div className="flex flex-col gap-1">
                <label className="cursor-pointer text-xs font-medium text-primary hover:text-primary/80 transition-colors">
                  החלף לוגו
                  <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                </label>
                <button onClick={() => update('logoUrl', '')} className="text-xs text-red-500 hover:text-red-600 transition-colors text-right">הסר</button>
              </div>
            </div>
          ) : (
            <label className={`flex flex-col items-center gap-2 p-4 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all ${logoUploading ? 'opacity-60 pointer-events-none' : ''}`}>
              <Upload className="w-5 h-5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{logoUploading ? 'מעלה...' : 'לחץ להעלאת לוגו'}</span>
              <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} disabled={logoUploading} />
            </label>
          )}
          {design.logoUrl && (
            <div className="mt-2">
              <Label className="text-xs text-muted-foreground">יישור לוגו</Label>
              <div className="flex gap-1.5 mt-1">
                {['right', 'center', 'left'].map(align => (
                  <button
                    key={align}
                    onClick={() => update('logoAlign', align)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-all ${design.logoAlign === align || (!design.logoAlign && align === 'center') ? 'bg-primary text-white border-primary' : 'border-border hover:border-primary/50'}`}
                  >
                    {align === 'right' ? 'ימין' : align === 'center' ? 'מרכז' : 'שמאל'}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </Section>

      {/* Hero Background Image */}
      <Section title="תמונת רקע Hero" icon={ImageIcon}>
        {design.heroBgImage ? (
          <div className="relative rounded-xl overflow-hidden border border-border">
            <img src={design.heroBgImage} alt="hero bg" className="w-full h-28 object-cover" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-2 opacity-0 hover:opacity-100 transition-opacity">
              <label className="cursor-pointer bg-white/20 hover:bg-white/30 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">
                החלף
                <input type="file" accept="image/*" className="hidden" onChange={handleHeroUpload} />
              </label>
              <button onClick={() => update('heroBgImage', '')} className="bg-red-500/80 hover:bg-red-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">הסר</button>
            </div>
          </div>
        ) : (
          <label className={`flex flex-col items-center gap-2 p-4 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all ${heroUploading ? 'opacity-60 pointer-events-none' : ''}`}>
            <Upload className="w-5 h-5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-medium">{heroUploading ? 'מעלה...' : 'לחץ להעלאת תמונת רקע'}</span>
            <span className="text-xs text-muted-foreground/60">גודל נדרש: 1920×1080 פיקסלים (יחס 16:9)</span>
            <input type="file" accept="image/*" className="hidden" onChange={handleHeroUpload} disabled={heroUploading} />
          </label>
        )}
      </Section>

      {/* Form Background */}
      <Section title="רקע טופס" icon={ImageIcon} defaultOpen={false}>
        <p className="text-xs text-muted-foreground">בחר צבע רקע ו/או תמונה לסקשן הטופס בתחתית הדף. תמונה תגבר על צבע.</p>
        {/* Color picker */}
        <div>
          <Label className="text-xs text-muted-foreground">צבע רקע</Label>
          <div className="flex items-center gap-2 mt-1">
            <input
              type="color"
              value={design.formBgColor || design.bgColor || '#0f172a'}
              onChange={e => update('formBgColor', e.target.value)}
              className="w-9 h-9 rounded-xl border border-border cursor-pointer p-0.5 bg-card flex-shrink-0"
            />
            <Input
              value={design.formBgColor || ''}
              onChange={e => update('formBgColor', e.target.value)}
              placeholder={design.bgColor || '#0f172a'}
              className="h-9 text-xs font-mono"
            />
            {design.formBgColor && (
              <button onClick={() => update('formBgColor', '')} className="text-xs text-muted-foreground hover:text-red-500 transition-colors flex-shrink-0">נקה</button>
            )}
          </div>
        </div>
        {/* Image upload */}
        <div>
          <Label className="text-xs text-muted-foreground">תמונת רקע (אופציונלי)</Label>
          <div className="mt-1">
            {design.formBgImage ? (
              <div className="relative rounded-xl overflow-hidden border border-border">
                <img src={design.formBgImage} alt="form bg" className="w-full h-24 object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-2 opacity-0 hover:opacity-100 transition-opacity">
                  <label className="cursor-pointer bg-white/20 hover:bg-white/30 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">
                    החלף
                    <input type="file" accept="image/*" className="hidden" onChange={handleFormBgUpload} />
                  </label>
                  <button onClick={() => update('formBgImage', '')} className="bg-red-500/80 hover:bg-red-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">הסר</button>
                </div>
              </div>
            ) : (
              <label className={`flex flex-col items-center gap-1.5 p-3 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all ${formBgUploading ? 'opacity-60 pointer-events-none' : ''}`}>
                <Upload className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{formBgUploading ? 'מעלה...' : 'לחץ להעלאת תמונה'}</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleFormBgUpload} disabled={formBgUploading} />
              </label>
            )}
          </div>
        </div>
      </Section>

      {/* Colors */}
      <Section title="צבעים" icon={Palette}>
        {/* Mode toggle */}
        <div className="flex gap-1.5 mb-1">
          <button
            onClick={() => setColorMode('presets')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition-all ${colorMode === 'presets' ? 'bg-primary text-white border-primary' : 'border-border hover:border-primary/50'}`}
          >
            פלטות מוכנות
          </button>
          <button
            onClick={() => setColorMode('custom')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition-all ${colorMode === 'custom' ? 'bg-primary text-white border-primary' : 'border-border hover:border-primary/50'}`}
          >
            צבעים מותאמים
          </button>
        </div>

        {colorMode === 'presets' ? (
          <div>
            <p className="text-xs text-muted-foreground mb-2">בחר פלטה מוכנה — ניתן לשנות אחר כך בצבעים מותאמים</p>
            <div className="grid grid-cols-4 gap-1.5">
              {COLOR_PRESETS.map(preset => {
                const isActive = design.bgColor === preset.bg && design.accentColor === preset.accent;
                return (
                  <button
                    key={preset.label}
                    title={preset.label}
                    onClick={() => applyPreset(preset)}
                    className={`h-10 rounded-xl border-2 transition-all overflow-hidden flex flex-col gap-0 relative ${isActive ? 'border-primary scale-105 shadow-glow-sm' : 'border-border hover:border-primary/60 hover:scale-105'}`}
                  >
                    <span className="flex-1 flex">
                      <span className="flex-1" style={{ background: preset.bg2 ? `linear-gradient(135deg,${preset.bg},${preset.bg2})` : preset.bg }} />
                      <span className="w-3" style={{ background: preset.accent }} />
                    </span>
                    <span className="absolute bottom-0 left-0 right-0 text-center text-[9px] font-medium py-0.5" style={{ background: 'rgba(0,0,0,0.5)', color: '#fff' }}>{preset.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground">הזן צבע HEX או בחר מהבורר. ניתן להשתמש בכל צבע שהלקוח מבקש.</p>
            <div className="grid grid-cols-1 gap-2.5">
              {[
                { key: 'bgColor', label: 'צבע רקע', default: '#1e1b4b' },
                { key: 'bgColor2', label: 'צבע רקע שני (גרדיאנט)', default: '#312e81', placeholder: 'השאר ריק לצבע אחיד' },
                { key: 'accentColor', label: 'צבע הדגשה (כפתור, כותרות)', default: '#6366f1' },
                { key: 'textColor', label: 'צבע טקסט', default: '#ffffff' },
              ].map(({ key, label, default: def, placeholder }) => (
                <div key={key}>
                  <Label className="text-xs text-muted-foreground">{label}</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="color"
                      value={design[key] || def}
                      onChange={e => update(key, e.target.value)}
                      className="w-9 h-9 rounded-xl border border-border cursor-pointer p-0.5 bg-card flex-shrink-0"
                    />
                    <Input
                      value={design[key] || ''}
                      onChange={e => update(key, e.target.value)}
                      placeholder={placeholder || def}
                      className="h-9 text-xs font-mono"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* Typography */}
      <Section title="טיפוגרפיה" icon={Type}>
        <div>
          <Label className="text-xs text-muted-foreground">פונט ראשי (גלובלי)</Label>
          <Select value={design.fontFamily || 'Heebo'} onValueChange={v => { update('fontFamily', v); ensureFontLoaded(v); }}>
            <SelectTrigger className="mt-1 h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <div className="px-2 py-1 text-[10px] font-bold text-muted-foreground">עברית</div>
              {FONT_OPTIONS.filter(f => f.lang === 'he').map(f => (
                <SelectItem key={f.value} value={f.value} style={{ fontFamily: f.value }}>
                  {f.label}
                </SelectItem>
              ))}
              <div className="px-2 py-1 text-[10px] font-bold text-muted-foreground">אנגלית</div>
              {FONT_OPTIONS.filter(f => f.lang === 'en').map(f => (
                <SelectItem key={f.value} value={f.value} style={{ fontFamily: f.value }}>
                  {f.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-[10px] text-muted-foreground mt-1">ניתן לדרוס פר-בלוק בעורך הבלוק</p>
        </div>
        <div>
          <Label className="text-xs text-muted-foreground">סקייל טקסט גלובלי</Label>
          <Select value={design.textScale || 'md'} onValueChange={v => update('textScale', v)}>
            <SelectTrigger className="mt-1 h-8 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              {SCALE_OPTIONS.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label className="text-xs text-muted-foreground">משקל כותרת</Label>
            <Select value={String(design.headingWeight ?? 900)} onValueChange={v => update('headingWeight', Number(v))}>
              <SelectTrigger className="mt-1 h-8 text-xs"><SelectValue /></SelectTrigger>
              <SelectContent>
                {WEIGHT_OPTIONS.map(w => <SelectItem key={w.value} value={String(w.value)}>{w.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">משקל גוף</Label>
            <Select value={String(design.bodyWeight ?? 400)} onValueChange={v => update('bodyWeight', Number(v))}>
              <SelectTrigger className="mt-1 h-8 text-xs"><SelectValue /></SelectTrigger>
              <SelectContent>
                {WEIGHT_OPTIONS.map(w => <SelectItem key={w.value} value={String(w.value)}>{w.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label className="text-xs text-muted-foreground">רווח בין אותיות</Label>
            <Select value={String(design.letterSpacing ?? 0)} onValueChange={v => update('letterSpacing', Number(v))}>
              <SelectTrigger className="mt-1 h-8 text-xs"><SelectValue /></SelectTrigger>
              <SelectContent>
                {LETTER_SPACING_OPTIONS.map(l => <SelectItem key={l.value} value={String(l.value)}>{l.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">גובה שורה</Label>
            <Select value={String(design.lineHeight ?? 1.4)} onValueChange={v => update('lineHeight', Number(v))}>
              <SelectTrigger className="mt-1 h-8 text-xs"><SelectValue /></SelectTrigger>
              <SelectContent>
                {LINE_HEIGHT_OPTIONS.map(l => <SelectItem key={l.value} value={String(l.value)}>{l.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div>
          <Label className="text-xs text-muted-foreground">יישור טקסט</Label>
          <div className="flex gap-1.5 mt-1">
            {['right', 'center', 'left'].map(align => (
              <button
                key={align}
                onClick={() => update('textAlign', align)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-all ${design.textAlign === align ? 'bg-primary text-white border-primary' : 'border-border hover:border-primary/50'}`}
              >
                {align === 'right' ? 'ימין' : align === 'center' ? 'מרכז' : 'שמאל'}
              </button>
            ))}
          </div>
        </div>
      </Section>

      {/* Layout */}
      <Section title="פריסה ועיצוב" icon={Layers}>
        <div>
          <Label className="text-xs text-muted-foreground">עגלת פינות</Label>
          <Select value={design.borderRadius || 'xl'} onValueChange={v => update('borderRadius', v)}>
            <SelectTrigger className="mt-1 h-8 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="none">ישר (none)</SelectItem>
              <SelectItem value="md">קטן (md)</SelectItem>
              <SelectItem value="xl">בינוני (xl)</SelectItem>
              <SelectItem value="2xl">גדול (2xl)</SelectItem>
              <SelectItem value="3xl">עגול מאוד (3xl)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-xs text-muted-foreground">סגנון כפתור CTA</Label>
          <div className="flex gap-1.5 mt-1">
            {['solid', 'outline', 'gradient'].map(style => (
              <button
                key={style}
                onClick={() => update('btnStyle', style)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-all ${design.btnStyle === style ? 'bg-primary text-white border-primary' : 'border-border hover:border-primary/50'}`}
              >
                {style === 'solid' ? 'מלא' : style === 'outline' ? 'מסגרת' : 'גרדיאנט'}
              </button>
            ))}
          </div>
        </div>
      </Section>

      {/* Custom CSS */}
      <Section title="CSS מותאם אישית" icon={Code} defaultOpen={false}>
        <p className="text-xs text-muted-foreground">הוסף CSS שיוחל ישירות על הדף. השתמש ב-<code className="bg-muted px-1 rounded">.lp-wrapper</code> כ-selector ראשי.</p>
        <Textarea
          value={design.customCss || ''}
          onChange={e => update('customCss', e.target.value)}
          placeholder={`.lp-wrapper {\n  background-image: url('...');\n}\n.lp-wrapper h1 {\n  text-shadow: 2px 2px 8px rgba(0,0,0,0.5);\n}`}
          className="font-mono text-xs h-32 resize-none"
          dir="ltr"
        />
      </Section>

    </div>
  );
}
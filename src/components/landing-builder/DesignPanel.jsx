import { useState } from 'react';
import { Palette, Type, Code, Layers, ChevronDown, ChevronUp } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const FONT_OPTIONS = [
  { value: 'Heebo', label: 'Heebo (ברירת מחדל)' },
  { value: 'Assistant', label: 'Assistant' },
  { value: 'Rubik', label: 'Rubik' },
  { value: 'Frank Ruhl Libre', label: 'Frank Ruhl Libre' },
  { value: 'Noto Sans Hebrew', label: 'Noto Sans Hebrew' },
  { value: 'Inter', label: 'Inter (לטינית)' },
  { value: 'Playfair Display', label: 'Playfair Display (אלגנטי)' },
  { value: 'Poppins', label: 'Poppins (מודרני)' },
];

const COLOR_PRESETS = [
  { label: 'אינדיגו', bg: '#1e1b4b', accent: '#6366f1', text: '#ffffff' },
  { label: 'כחול', bg: '#0f172a', accent: '#3b82f6', text: '#ffffff' },
  { label: 'ירוק', bg: '#052e16', accent: '#22c55e', text: '#ffffff' },
  { label: 'אדום', bg: '#450a0a', accent: '#ef4444', text: '#ffffff' },
  { label: 'כתום', bg: '#431407', accent: '#f97316', text: '#ffffff' },
  { label: 'ורוד', bg: '#500724', accent: '#ec4899', text: '#ffffff' },
  { label: 'בהיר נקי', bg: '#ffffff', accent: '#6366f1', text: '#111827' },
  { label: 'אפור מודרני', bg: '#111827', accent: '#9ca3af', text: '#ffffff' },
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

  return (
    <div className="space-y-3" dir="rtl">

      {/* Colors */}
      <Section title="צבעים" icon={Palette}>
        <div>
          <Label className="text-xs text-muted-foreground mb-2 block">פריסטים מהירים</Label>
          <div className="grid grid-cols-4 gap-1.5">
            {COLOR_PRESETS.map(preset => (
              <button
                key={preset.label}
                title={preset.label}
                onClick={() => onChange({ ...design, bgColor: preset.bg, accentColor: preset.accent, textColor: preset.text })}
                className="h-8 rounded-lg border-2 border-border hover:border-primary transition-all overflow-hidden flex"
                style={{ borderColor: design.bgColor === preset.bg ? preset.accent : undefined }}
              >
                <span className="flex-1" style={{ background: preset.bg }} />
                <span className="w-3" style={{ background: preset.accent }} />
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <Label className="text-xs text-muted-foreground">רקע</Label>
            <div className="flex items-center gap-1.5 mt-1">
              <input
                type="color"
                value={design.bgColor || '#1e1b4b'}
                onChange={e => update('bgColor', e.target.value)}
                className="w-8 h-8 rounded-lg border border-border cursor-pointer p-0.5 bg-card"
              />
              <Input
                value={design.bgColor || '#1e1b4b'}
                onChange={e => update('bgColor', e.target.value)}
                className="h-8 text-xs font-mono"
              />
            </div>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">הדגשה</Label>
            <div className="flex items-center gap-1.5 mt-1">
              <input
                type="color"
                value={design.accentColor || '#6366f1'}
                onChange={e => update('accentColor', e.target.value)}
                className="w-8 h-8 rounded-lg border border-border cursor-pointer p-0.5 bg-card"
              />
              <Input
                value={design.accentColor || '#6366f1'}
                onChange={e => update('accentColor', e.target.value)}
                className="h-8 text-xs font-mono"
              />
            </div>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">טקסט</Label>
            <div className="flex items-center gap-1.5 mt-1">
              <input
                type="color"
                value={design.textColor || '#ffffff'}
                onChange={e => update('textColor', e.target.value)}
                className="w-8 h-8 rounded-lg border border-border cursor-pointer p-0.5 bg-card"
              />
              <Input
                value={design.textColor || '#ffffff'}
                onChange={e => update('textColor', e.target.value)}
                className="h-8 text-xs font-mono"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Typography */}
      <Section title="טיפוגרפיה" icon={Type}>
        <div>
          <Label className="text-xs text-muted-foreground">פונט ראשי</Label>
          <Select value={design.fontFamily || 'Heebo'} onValueChange={v => update('fontFamily', v)}>
            <SelectTrigger className="mt-1 h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {FONT_OPTIONS.map(f => (
                <SelectItem key={f.value} value={f.value} style={{ fontFamily: f.value }}>
                  {f.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label className="text-xs text-muted-foreground">גודל כותרת</Label>
            <Select value={design.headingSize || '4xl'} onValueChange={v => update('headingSize', v)}>
              <SelectTrigger className="mt-1 h-8 text-xs"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="2xl">קטן (2xl)</SelectItem>
                <SelectItem value="3xl">בינוני (3xl)</SelectItem>
                <SelectItem value="4xl">גדול (4xl)</SelectItem>
                <SelectItem value="5xl">XL (5xl)</SelectItem>
                <SelectItem value="6xl">XXL (6xl)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">עיבוי טקסט</Label>
            <Select value={design.fontWeight || 'black'} onValueChange={v => update('fontWeight', v)}>
              <SelectTrigger className="mt-1 h-8 text-xs"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="normal">רגיל</SelectItem>
                <SelectItem value="semibold">Semi Bold</SelectItem>
                <SelectItem value="bold">Bold</SelectItem>
                <SelectItem value="black">Black (כבד)</SelectItem>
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
        <div>
          <Label className="text-xs text-muted-foreground">רקע נוסף (גרדיאנט)</Label>
          <div className="flex gap-1.5 mt-1">
            <input
              type="color"
              value={design.bgColor2 || design.bgColor || '#312e81'}
              onChange={e => update('bgColor2', e.target.value)}
              className="w-8 h-8 rounded-lg border border-border cursor-pointer p-0.5 bg-card"
            />
            <Input
              value={design.bgColor2 || ''}
              onChange={e => update('bgColor2', e.target.value)}
              placeholder="צבע רקע שני (גרדיאנט)"
              className="h-8 text-xs font-mono"
            />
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
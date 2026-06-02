import { useEffect } from 'react';
import { Type } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FONT_OPTIONS, SCALE_OPTIONS, WEIGHT_OPTIONS, LETTER_SPACING_OPTIONS, LINE_HEIGHT_OPTIONS, ensureFontLoaded } from '@/lib/typography';

// Per-block typography overrides — empty values fall back to global design
export default function BlockTypographyEditor({ value = {}, onChange }) {
  const update = (key, val) => {
    const next = { ...value };
    if (val === '' || val === null || val === undefined) delete next[key];
    else next[key] = val;
    onChange(next);
  };

  // Preload preview of selected font
  useEffect(() => {
    if (value.font) ensureFontLoaded(value.font);
  }, [value.font]);

  const reset = () => onChange({});
  const hasOverrides = Object.keys(value).length > 0;

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 space-y-2.5">
      <div className="flex items-start gap-2">
        <Type className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
        <div className="flex-1">
          <Label className="text-xs font-bold text-amber-900 block mb-0.5">טיפוגרפיה (Override)</Label>
          <p className="text-[10px] text-amber-700/70">השאר ריק לשימוש בהגדרה הגלובלית של האתר</p>
        </div>
        {hasOverrides && (
          <button onClick={reset} className="text-[10px] text-amber-700 hover:text-red-600 underline">איפוס</button>
        )}
      </div>

      <div>
        <Label className="text-[10px] text-muted-foreground mb-1 block">פונט</Label>
        <Select value={value.font || '__inherit'} onValueChange={v => update('font', v === '__inherit' ? '' : v)}>
          <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="בחר פונט" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="__inherit">— ירש מהאתר —</SelectItem>
            <div className="px-2 py-1 text-[10px] font-bold text-muted-foreground">עברית</div>
            {FONT_OPTIONS.filter(f => f.lang === 'he').map(f => (
              <SelectItem key={f.value} value={f.value} style={{ fontFamily: f.value }}>{f.label}</SelectItem>
            ))}
            <div className="px-2 py-1 text-[10px] font-bold text-muted-foreground">אנגלית</div>
            {FONT_OPTIONS.filter(f => f.lang === 'en').map(f => (
              <SelectItem key={f.value} value={f.value} style={{ fontFamily: f.value }}>{f.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="text-[10px] text-muted-foreground mb-1 block">סקייל טקסט</Label>
        <Select value={value.scale || '__inherit'} onValueChange={v => update('scale', v === '__inherit' ? '' : v)}>
          <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="ירש" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="__inherit">— ירש מהאתר —</SelectItem>
            {SCALE_OPTIONS.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-[10px] text-muted-foreground mb-1 block">משקל כותרת</Label>
          <Select value={String(value.headingWeight ?? '__inherit')} onValueChange={v => update('headingWeight', v === '__inherit' ? '' : Number(v))}>
            <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="ירש" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="__inherit">— ירש —</SelectItem>
              {WEIGHT_OPTIONS.map(w => <SelectItem key={w.value} value={String(w.value)}>{w.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-[10px] text-muted-foreground mb-1 block">משקל גוף</Label>
          <Select value={String(value.bodyWeight ?? '__inherit')} onValueChange={v => update('bodyWeight', v === '__inherit' ? '' : Number(v))}>
            <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="ירש" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="__inherit">— ירש —</SelectItem>
              {WEIGHT_OPTIONS.map(w => <SelectItem key={w.value} value={String(w.value)}>{w.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-[10px] text-muted-foreground mb-1 block">רווח בין אותיות</Label>
          <Select value={String(value.letterSpacing ?? '__inherit')} onValueChange={v => update('letterSpacing', v === '__inherit' ? '' : Number(v))}>
            <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="ירש" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="__inherit">— ירש —</SelectItem>
              {LETTER_SPACING_OPTIONS.map(l => <SelectItem key={l.value} value={String(l.value)}>{l.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-[10px] text-muted-foreground mb-1 block">גובה שורה</Label>
          <Select value={String(value.lineHeight ?? '__inherit')} onValueChange={v => update('lineHeight', v === '__inherit' ? '' : Number(v))}>
            <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="ירש" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="__inherit">— ירש —</SelectItem>
              {LINE_HEIGHT_OPTIONS.map(l => <SelectItem key={l.value} value={String(l.value)}>{l.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
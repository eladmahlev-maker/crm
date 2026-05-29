import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { X, Plus, Trash2 } from 'lucide-react';
import { CONDITION_OPERATORS } from '@/lib/formFieldTypes';

export default function FieldSettingsPanel({ field, allFields, onChange, onClose, onDelete }) {
  if (!field) return null;

  const update = (key, val) => onChange({ ...field, [key]: val });

  const updateOption = (i, v) => {
    const opts = [...(field.options || [])];
    opts[i] = v;
    update('options', opts);
  };
  const addOption = () => update('options', [...(field.options || []), `אפשרות ${(field.options?.length || 0) + 1}`]);
  const removeOption = (i) => update('options', (field.options || []).filter((_, idx) => idx !== i));

  const hasOptions = ['select', 'radio', 'checkbox'].includes(field.type);
  const otherFields = allFields.filter(f => f.id !== field.id);

  const cond = field.conditional_logic || {};
  const updateCond = (key, val) => update('conditional_logic', { ...cond, [key]: val });
  const clearCond = () => update('conditional_logic', null);

  return (
    <div className="w-[340px] bg-card border-l border-border h-full flex flex-col" dir="rtl">
      <div className="flex items-center justify-between px-4 py-3 border-b bg-muted/30">
        <h3 className="font-bold text-sm">הגדרות שדה</h3>
        <button onClick={onClose} className="p-1 hover:bg-muted rounded">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div>
          <Label className="text-xs">תווית השדה</Label>
          <Input value={field.label || ''} onChange={e => update('label', e.target.value)} className="h-8 mt-1" />
        </div>

        <div>
          <Label className="text-xs">טקסט עזר (placeholder)</Label>
          <Input value={field.placeholder || ''} onChange={e => update('placeholder', e.target.value)} className="h-8 mt-1" />
        </div>

        <div>
          <Label className="text-xs">ערך ברירת מחדל</Label>
          <Input value={field.default_value || ''} onChange={e => update('default_value', e.target.value)} className="h-8 mt-1" />
        </div>

        <div className="flex items-center justify-between p-2 rounded-lg bg-muted/30 border">
          <Label className="text-xs font-semibold">שדה חובה</Label>
          <Switch checked={!!field.required} onCheckedChange={v => update('required', v)} />
        </div>

        {field.type === 'rating' && (
          <div>
            <Label className="text-xs">מספר כוכבים מקסימלי</Label>
            <Input type="number" value={field.max_rating || 5} onChange={e => update('max_rating', Number(e.target.value))} className="h-8 mt-1" min={3} max={10} />
          </div>
        )}

        {field.type === 'file' && (
          <div>
            <Label className="text-xs">סוגי קבצים מותרים</Label>
            <Input value={field.accept || ''} onChange={e => update('accept', e.target.value)} placeholder="image/*,application/pdf" className="h-8 mt-1" />
          </div>
        )}

        {hasOptions && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-xs font-semibold">אפשרויות בחירה</Label>
              <button onClick={addOption} className="text-xs text-primary flex items-center gap-1">
                <Plus className="w-3 h-3" /> הוסף
              </button>
            </div>
            <div className="space-y-1.5">
              {(field.options || []).map((opt, i) => (
                <div key={i} className="flex gap-1">
                  <Input value={opt} onChange={e => updateOption(i, e.target.value)} className="h-7 text-xs" />
                  <button onClick={() => removeOption(i)} className="p-1 text-muted-foreground hover:text-red-500">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Conditional logic */}
        <div className="border-t pt-3">
          <div className="flex items-center justify-between mb-2">
            <Label className="text-xs font-bold">לוגיקה מותנית</Label>
            {cond.field_id && (
              <button onClick={clearCond} className="text-xs text-red-500">נקה</button>
            )}
          </div>
          <p className="text-[10px] text-muted-foreground mb-2">הצג/הסתר את השדה לפי תשובה לשדה אחר</p>

          {otherFields.length === 0 ? (
            <p className="text-xs text-muted-foreground italic">אין שדות נוספים</p>
          ) : (
            <div className="space-y-2">
              <Select value={cond.action || 'show'} onValueChange={v => updateCond('action', v)}>
                <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="show">הצג שדה זה כאשר...</SelectItem>
                  <SelectItem value="hide">הסתר שדה זה כאשר...</SelectItem>
                </SelectContent>
              </Select>

              <Select value={cond.field_id || ''} onValueChange={v => updateCond('field_id', v)}>
                <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="בחר שדה..." /></SelectTrigger>
                <SelectContent>
                  {otherFields.map(f => <SelectItem key={f.id} value={f.id}>{f.label}</SelectItem>)}
                </SelectContent>
              </Select>

              {cond.field_id && (
                <>
                  <Select value={cond.operator || 'equals'} onValueChange={v => updateCond('operator', v)}>
                    <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {CONDITION_OPERATORS.map(op => <SelectItem key={op.id} value={op.id}>{op.label}</SelectItem>)}
                    </SelectContent>
                  </Select>

                  {!['is_empty', 'is_not_empty'].includes(cond.operator || 'equals') && (
                    <Input
                      value={cond.value || ''}
                      onChange={e => updateCond('value', e.target.value)}
                      placeholder="ערך להשוואה"
                      className="h-8 text-xs"
                    />
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="p-3 border-t">
        <Button onClick={onDelete} variant="outline" size="sm" className="w-full text-red-600 hover:bg-red-50">
          <Trash2 className="w-3.5 h-3.5 ml-1" /> מחק שדה
        </Button>
      </div>
    </div>
  );
}
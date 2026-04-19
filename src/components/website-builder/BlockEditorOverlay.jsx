import { useState } from 'react';
import { X, GripVertical, Trash2, ChevronUp, ChevronDown, Settings } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

// Renders a small floating toolbar over a selected block
export function BlockToolbar({ onMoveUp, onMoveDown, onDelete, onEdit, dragHandleProps }) {
  return (
    <div
      className="absolute top-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 bg-gray-900/90 backdrop-blur-sm rounded-xl px-2 py-1.5 shadow-2xl border border-white/10"
      style={{ whiteSpace: 'nowrap' }}
    >
      <span {...dragHandleProps} className="cursor-grab active:cursor-grabbing px-1">
        <GripVertical className="w-3.5 h-3.5 text-gray-400" />
      </span>
      <div className="w-px h-4 bg-white/10" />
      <button onClick={onMoveUp} className="p-1 text-gray-400 hover:text-white transition-colors" title="העבר למעלה">
        <ChevronUp className="w-3.5 h-3.5" />
      </button>
      <button onClick={onMoveDown} className="p-1 text-gray-400 hover:text-white transition-colors" title="העבר למטה">
        <ChevronDown className="w-3.5 h-3.5" />
      </button>
      <div className="w-px h-4 bg-white/10" />
      <button onClick={onEdit} className="p-1 text-blue-400 hover:text-blue-300 transition-colors" title="ערוך">
        <Settings className="w-3.5 h-3.5" />
      </button>
      <button onClick={onDelete} className="p-1 text-red-400 hover:text-red-300 transition-colors" title="מחק">
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

// Deep editor panel for editing block content fields
export function BlockContentEditor({ block, onChange, onClose }) {
  const [data, setData] = useState({ ...block });
  const update = (key, val) => setData(d => ({ ...d, [key]: val }));
  const save = () => { onChange(data); onClose(); };

  const renderField = (key, label, value) => {
    const isLong = typeof value === 'string' && value.length > 60;
    return (
      <div key={key}>
        <Label className="text-xs text-muted-foreground mb-1 block">{label}</Label>
        {isLong ? (
          <Textarea value={value || ''} onChange={e => update(key, e.target.value)} className="text-sm resize-none h-20" />
        ) : (
          <Input value={value || ''} onChange={e => update(key, e.target.value)} className="h-8 text-sm" />
        )}
      </div>
    );
  };

  // Generic string fields
  const stringFields = Object.entries(data).filter(([k, v]) =>
    typeof v === 'string' && !['id', 'type', 'variant', 'templateId', 'bg_style', 'bg'].includes(k)
  );

  return (
    <div className="fixed inset-y-0 left-0 w-80 bg-card border-r border-border shadow-2xl z-50 flex flex-col" dir="rtl">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border shrink-0">
        <h3 className="font-bold text-sm text-foreground">עריכת בלוק</h3>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {stringFields.map(([key, val]) => renderField(key, key, val))}

        {/* Array items editing */}
        {Array.isArray(data.items) && typeof data.items[0] === 'object' && (
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-2 block">פריטים</Label>
            {data.items.map((item, i) => (
              <div key={i} className="border border-border rounded-lg p-3 mb-2 space-y-1.5 bg-muted/20">
                <p className="text-xs font-semibold text-muted-foreground">פריט {i + 1}</p>
                {Object.entries(item).filter(([k, v]) => typeof v === 'string').map(([k, v]) => (
                  <div key={k}>
                    <Label className="text-xs text-muted-foreground">{k}</Label>
                    <Input value={v} onChange={e => {
                      const newItems = [...data.items];
                      newItems[i] = { ...newItems[i], [k]: e.target.value };
                      update('items', newItems);
                    }} className="h-7 text-xs mt-0.5" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* String items list */}
        {Array.isArray(data.items) && typeof data.items[0] === 'string' && (
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">פריטים (שורה = פריט)</Label>
            <Textarea value={data.items.join('\n')} onChange={e => update('items', e.target.value.split('\n'))} className="text-sm resize-none h-32" />
          </div>
        )}
      </div>
      <div className="px-4 py-3 border-t border-border shrink-0 flex gap-2">
        <Button onClick={save} size="sm" className="flex-1">שמור שינויים</Button>
        <Button onClick={onClose} variant="outline" size="sm">ביטול</Button>
      </div>
    </div>
  );
}
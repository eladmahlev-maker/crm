import { useState } from 'react';
import { Plus, Trash2, GripVertical, ChevronDown, ChevronUp, Code2, Type, Image, Star, CheckCircle, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const BLOCK_TYPES = [
  { type: 'text', label: 'פסקת טקסט', icon: Type },
  { type: 'bullet', label: 'רשימת יתרונות', icon: CheckCircle },
  { type: 'testimonial', label: 'המלצה', icon: Star },
  { type: 'image', label: 'תמונה', icon: Image },
  { type: 'video', label: 'סרטון (URL)', icon: Video },
  { type: 'code', label: 'בלוק קוד/HTML', icon: Code2 },
];

function BlockEditor({ block, onChange, onDelete, index }) {
  const [open, setOpen] = useState(true);
  const update = (key, value) => onChange({ ...block, [key]: value });
  const Icon = BLOCK_TYPES.find(b => b.type === block.type)?.icon || Type;

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      <div className="flex items-center gap-2 px-3 py-2.5 bg-muted/30">
        <GripVertical className="w-4 h-4 text-muted-foreground/40 cursor-grab" />
        <Icon className="w-3.5 h-3.5 text-primary" />
        <span className="text-xs font-semibold flex-1 text-foreground">
          {BLOCK_TYPES.find(b => b.type === block.type)?.label || block.type}
        </span>
        <button onClick={() => setOpen(!open)} className="text-muted-foreground hover:text-foreground">
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        <button onClick={onDelete} className="text-muted-foreground hover:text-red-500 transition-colors">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {open && (
        <div className="p-3 space-y-2.5">
          {block.type === 'text' && (
            <>
              <div>
                <Label className="text-xs text-muted-foreground">כותרת (אופציונלי)</Label>
                <Input value={block.title || ''} onChange={e => update('title', e.target.value)} placeholder="כותרת הסעיף" className="mt-1 h-8 text-sm" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">תוכן</Label>
                <Textarea value={block.content || ''} onChange={e => update('content', e.target.value)} placeholder="הטקסט שיופיע..." className="mt-1 text-sm h-24 resize-none" />
              </div>
            </>
          )}

          {block.type === 'bullet' && (
            <>
              <div>
                <Label className="text-xs text-muted-foreground">כותרת הרשימה</Label>
                <Input value={block.title || ''} onChange={e => update('title', e.target.value)} placeholder="למה לבחור בנו?" className="mt-1 h-8 text-sm" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">פריטים (שורה אחת = פריט אחד)</Label>
                <Textarea
                  value={block.items || ''}
                  onChange={e => update('items', e.target.value)}
                  placeholder={"שירות מהיר ואמין\nמחירים הוגנים\nתוצאות מובטחות"}
                  className="mt-1 text-sm h-24 resize-none"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">אייקון</Label>
                <Select value={block.icon || 'check'} onValueChange={v => update('icon', v)}>
                  <SelectTrigger className="mt-1 h-8 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="check">✅ וי ירוק</SelectItem>
                    <SelectItem value="star">⭐ כוכב</SelectItem>
                    <SelectItem value="arrow">➡️ חץ</SelectItem>
                    <SelectItem value="fire">🔥 אש</SelectItem>
                    <SelectItem value="diamond">💎 יהלום</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          {block.type === 'testimonial' && (
            <>
              <div>
                <Label className="text-xs text-muted-foreground">ציטוט</Label>
                <Textarea value={block.content || ''} onChange={e => update('content', e.target.value)} placeholder="&quot;השירות היה מדהים, ממליץ בחום!&quot;" className="mt-1 text-sm h-20 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs text-muted-foreground">שם</Label>
                  <Input value={block.author || ''} onChange={e => update('author', e.target.value)} placeholder="ישראל ישראלי" className="mt-1 h-8 text-sm" />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">תפקיד/חברה</Label>
                  <Input value={block.role || ''} onChange={e => update('role', e.target.value)} placeholder="מנכ&quot;ל" className="mt-1 h-8 text-sm" />
                </div>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">דירוג כוכבים</Label>
                <Select value={String(block.stars || 5)} onValueChange={v => update('stars', Number(v))}>
                  <SelectTrigger className="mt-1 h-8 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {[5,4,3].map(n => <SelectItem key={n} value={String(n)}>{'⭐'.repeat(n)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          {block.type === 'image' && (
            <>
              <div>
                <Label className="text-xs text-muted-foreground">URL תמונה</Label>
                <Input value={block.src || ''} onChange={e => update('src', e.target.value)} placeholder="https://..." className="mt-1 h-8 text-sm" dir="ltr" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">כיתוב (אופציונלי)</Label>
                <Input value={block.caption || ''} onChange={e => update('caption', e.target.value)} placeholder="תיאור התמונה" className="mt-1 h-8 text-sm" />
              </div>
            </>
          )}

          {block.type === 'video' && (
            <>
              <div>
                <Label className="text-xs text-muted-foreground">URL וידאו (YouTube / Vimeo)</Label>
                <Input value={block.src || ''} onChange={e => update('src', e.target.value)} placeholder="https://youtube.com/embed/..." className="mt-1 h-8 text-sm" dir="ltr" />
              </div>
              <p className="text-xs text-muted-foreground">לYouTube: השתמש ב-embed URL: youtube.com/embed/VIDEO_ID</p>
            </>
          )}

          {block.type === 'code' && (
            <>
              <Label className="text-xs text-muted-foreground">HTML / Embed code (יוזרק ישירות לדף)</Label>
              <Textarea
                value={block.content || ''}
                onChange={e => update('content', e.target.value)}
                placeholder={'<div style="...">\n  <!-- כל קוד HTML תקין -->\n</div>'}
                className="mt-1 font-mono text-xs h-32 resize-none"
                dir="ltr"
              />
              <p className="text-xs text-amber-600 bg-amber-50 rounded-lg px-2.5 py-1.5">⚠️ הקוד יוזרק כ-HTML — ודא שהוא בטוח ותקין</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default function BlocksPanel({ blocks, onChange }) {
  const addBlock = (type) => {
    onChange([...blocks, { id: Date.now(), type, content: '', title: '' }]);
  };

  const updateBlock = (id, updated) => {
    onChange(blocks.map(b => b.id === id ? updated : b));
  };

  const deleteBlock = (id) => {
    onChange(blocks.filter(b => b.id !== id));
  };

  return (
    <div className="space-y-3" dir="rtl">
      <div className="space-y-2">
        {blocks.map((block, i) => (
          <BlockEditor
            key={block.id}
            block={block}
            index={i}
            onChange={(updated) => updateBlock(block.id, updated)}
            onDelete={() => deleteBlock(block.id)}
          />
        ))}
      </div>

      {blocks.length === 0 && (
        <div className="text-center py-6 text-muted-foreground text-sm">
          <p>הוסף בלוקים כדי להעשיר את הדף</p>
        </div>
      )}

      <div>
        <p className="text-xs font-semibold text-muted-foreground mb-2">הוסף בלוק:</p>
        <div className="grid grid-cols-2 gap-1.5">
          {BLOCK_TYPES.map(({ type, label, icon: Icon }) => (
            <button
              key={type}
              onClick={() => addBlock(type)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:border-primary hover:bg-primary/5 text-xs font-medium text-foreground transition-all"
            >
              <Plus className="w-3 h-3 text-primary" />
              <Icon className="w-3.5 h-3.5 text-muted-foreground" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
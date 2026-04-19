import { useState } from 'react';
import { Plus, Trash2, GripVertical, ChevronDown, ChevronUp, Code2, Type, Image, Star, CheckCircle, Video, Upload, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { base44 } from '@/api/base44Client';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

const ICON_OPTIONS = [
  { value: 'check', label: '✓ וי' },
  { value: 'star', label: '★ כוכב' },
  { value: 'arrow', label: '→ חץ' },
  { value: 'fire', label: '🔥 אש' },
  { value: 'diamond', label: '◆ יהלום' },
  { value: 'shield', label: '⊕ מגן' },
  { value: 'zap', label: '⚡ ברק' },
];

const ALIGN_OPTIONS = [
  { value: 'right', label: 'ימין' },
  { value: 'center', label: 'מרכז' },
  { value: 'left', label: 'שמאל' },
];

function FeatureItemEditor({ item, onChange, onDelete, uploading, onUpload }) {
  return (
    <div className="border border-border rounded-lg p-3 space-y-2 bg-muted/20 relative">
      <button onClick={onDelete} className="absolute left-2 top-2 text-muted-foreground hover:text-red-500 transition-colors">
        <X className="w-3.5 h-3.5" />
      </button>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-xs text-muted-foreground">כותרת</Label>
          <Input value={item.title || ''} onChange={e => onChange({ ...item, title: e.target.value })} placeholder="יתרון..." className="mt-1 h-7 text-xs" />
        </div>
        <div>
          <Label className="text-xs text-muted-foreground">תיאור</Label>
          <Input value={item.desc || ''} onChange={e => onChange({ ...item, desc: e.target.value })} placeholder="תיאור קצר..." className="mt-1 h-7 text-xs" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-xs text-muted-foreground">אייקון</Label>
          <Select value={item.icon || 'check'} onValueChange={v => onChange({ ...item, icon: v, imageUrl: '' })}>
            <SelectTrigger className="mt-1 h-7 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              {ICON_OPTIONS.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-xs text-muted-foreground">מיקום</Label>
          <Select value={item.align || 'right'} onValueChange={v => onChange({ ...item, align: v })}>
            <SelectTrigger className="mt-1 h-7 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              {ALIGN_OPTIONS.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>
      {/* Image instead of icon */}
      <div>
        <Label className="text-xs text-muted-foreground">תמונה במקום אייקון (אופציונלי)</Label>
        <div className="mt-1">
          {item.imageUrl ? (
            <div className="flex items-center gap-2">
              <img src={item.imageUrl} alt="" className="w-10 h-10 object-cover rounded-lg border border-border" />
              <button onClick={() => onChange({ ...item, imageUrl: '' })} className="text-xs text-red-500 hover:text-red-600">הסר</button>
            </div>
          ) : (
            <label className={`flex items-center gap-2 px-3 py-1.5 border border-dashed border-border rounded-lg cursor-pointer hover:border-primary/50 text-xs text-muted-foreground transition-all ${uploading ? 'opacity-60 pointer-events-none' : ''}`}>
              <Upload className="w-3.5 h-3.5" />
              {uploading ? 'מעלה...' : 'העלה תמונה'}
              <input type="file" accept="image/*" className="hidden" onChange={onUpload} disabled={uploading} />
            </label>
          )}
        </div>
      </div>
    </div>
  );
}

const BLOCK_TYPES = [
  { type: 'text', label: 'פסקת טקסט', icon: Type },
  { type: 'features', label: 'כרטיסי יתרונות', icon: Star },
  { type: 'bullet', label: 'רשימת יתרונות', icon: CheckCircle },
  { type: 'testimonial', label: 'המלצה', icon: Star },
  { type: 'image', label: 'תמונה', icon: Image },
  { type: 'video', label: 'סרטון (URL)', icon: Video },
  { type: 'code', label: 'בלוק קוד/HTML', icon: Code2 },
];

function BlockEditor({ block, onChange, onDelete, dragHandleProps }) {
  const [open, setOpen] = useState(true);
  const [uploadingIdx, setUploadingIdx] = useState(null);
  const update = (key, value) => onChange({ ...block, [key]: value });
  const Icon = BLOCK_TYPES.find(b => b.type === block.type)?.icon || Type;

  const updateFeatureItem = (i, updated) => {
    const items = [...(block.items || [])];
    items[i] = updated;
    update('items', items);
  };

  const addFeatureItem = () => {
    const items = [...(block.items || [])];
    items.push({ icon: 'check', title: '', desc: '', align: 'right' });
    update('items', items);
  };

  const deleteFeatureItem = (i) => {
    const items = [...(block.items || [])].filter((_, idx) => idx !== i);
    update('items', items);
  };

  const handleFeatureImageUpload = async (e, i) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingIdx(i);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    updateFeatureItem(i, { ...(block.items[i] || {}), imageUrl: file_url, icon: '' });
    setUploadingIdx(null);
  };

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      <div className="flex items-center gap-2 px-3 py-2.5 bg-muted/30">
        <span {...dragHandleProps} className="cursor-grab active:cursor-grabbing touch-none">
          <GripVertical className="w-4 h-4 text-muted-foreground/40 hover:text-muted-foreground transition-colors" />
        </span>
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
              <div>
                <Label className="text-xs text-muted-foreground">טקסט כפתור CTA (אופציונלי)</Label>
                <Input value={block.cta || ''} onChange={e => update('cta', e.target.value)} placeholder="לדוגמה: לפרטים נוספים" className="mt-1 h-8 text-sm" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">URL תמונה צדדית (אופציונלי)</Label>
                <Input value={block.src || ''} onChange={e => update('src', e.target.value)} placeholder="https://..." className="mt-1 h-8 text-sm" dir="ltr" />
              </div>
            </>
          )}

          {block.type === 'features' && (
            <>
              <div>
                <Label className="text-xs text-muted-foreground">כותרת הסקשן</Label>
                <Input value={block.title || ''} onChange={e => update('title', e.target.value)} placeholder="למה לבחור בנו?" className="mt-1 h-8 text-sm" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">כרטיסי יתרונות</Label>
                {(block.items || []).map((item, i) => (
                  <FeatureItemEditor
                    key={i}
                    item={item}
                    onChange={(updated) => updateFeatureItem(i, updated)}
                    onDelete={() => deleteFeatureItem(i)}
                    uploading={uploadingIdx === i}
                    onUpload={(e) => handleFeatureImageUpload(e, i)}
                  />
                ))}
                <button
                  onClick={addFeatureItem}
                  className="w-full flex items-center justify-center gap-1.5 py-2 border border-dashed border-border rounded-lg text-xs text-muted-foreground hover:border-primary hover:text-primary transition-all"
                >
                  <Plus className="w-3.5 h-3.5" /> הוסף כרטיס
                </button>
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
    const defaults = type === 'features'
      ? { items: [{ icon: 'check', title: 'יתרון 1', desc: 'תיאור קצר', align: 'right' }, { icon: 'star', title: 'יתרון 2', desc: 'תיאור קצר', align: 'right' }] }
      : {};
    onChange([...blocks, { id: String(Date.now()), type, content: '', title: '', ...defaults }]);
  };

  const updateBlock = (id, updated) => {
    onChange(blocks.map(b => b.id === id ? updated : b));
  };

  const deleteBlock = (id) => {
    onChange(blocks.filter(b => b.id !== id));
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const reordered = Array.from(blocks);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);
    onChange(reordered);
  };

  return (
    <div className="space-y-3" dir="rtl">
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="blocks-list">
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={`space-y-2 rounded-xl transition-colors ${snapshot.isDraggingOver ? 'bg-primary/5 ring-2 ring-primary/20' : ''}`}
            >
              {blocks.map((block, i) => (
                <Draggable key={String(block.id)} draggableId={String(block.id)} index={i}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      style={{
                        ...provided.draggableProps.style,
                        opacity: snapshot.isDragging ? 0.85 : 1,
                      }}
                      className={`rounded-xl transition-shadow ${snapshot.isDragging ? 'shadow-glow' : ''}`}
                    >
                      <BlockEditor
                        block={block}
                        onChange={(updated) => updateBlock(block.id, updated)}
                        onDelete={() => deleteBlock(block.id)}
                        dragHandleProps={provided.dragHandleProps}
                      />
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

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
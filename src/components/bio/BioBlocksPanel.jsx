import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp, GripVertical, Link, Type, Video, Users, Image, Mail, Phone, ShoppingBag } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

const BLOCK_TYPES = [
  { type: 'link', label: 'קישור', icon: Link, desc: 'כפתור עם קישור' },
  { type: 'social', label: 'סושיאל', icon: Users, desc: 'אייקוני רשתות חברתיות' },
  { type: 'text', label: 'טקסט', icon: Type, desc: 'פסקת טקסט חופשי' },
  { type: 'video', label: 'וידאו', icon: Video, desc: 'YouTube / Vimeo' },
  { type: 'banner', label: 'באנר', icon: Image, desc: 'תמונה קליקבלית' },
  { type: 'email_form', label: 'טופס מייל', icon: Mail, desc: 'לכידת לידים' },
  { type: 'contact_form', label: 'צור קשר', icon: Phone, desc: 'שם, טלפון, מייל, הודעה' },
  { type: 'product', label: 'מוצר/שירות', icon: ShoppingBag, desc: 'תמונה, מחיר, כפתור הזמנה' },
];

const SOCIAL_PLATFORMS = ['instagram', 'facebook', 'youtube', 'twitter', 'tiktok', 'linkedin'];
const PLATFORM_LABELS = { instagram: 'Instagram', facebook: 'Facebook', youtube: 'YouTube', twitter: 'Twitter / X', tiktok: 'TikTok', linkedin: 'LinkedIn' };

const DEFAULT_BLOCK = {
  link: { type: 'link', id: '', label: 'קישור חדש', url: '', icon: '🔗' },
  text: { type: 'text', id: '', text: '' },
  video: { type: 'video', id: '', url: '', label: '' },
  social: { type: 'social', id: '', links: [] },
  banner: { type: 'banner', id: '', image_url: '', url: '', label: '' },
  email_form: { type: 'email_form', id: '', label: 'הצטרף לניוזלטר שלי', cta_text: 'הירשם' },
  contact_form: { type: 'contact_form', id: '', label: 'צור קשר', cta_text: 'שלח הודעה', show_phone: true, show_message: true },
  product: { type: 'product', id: '', label: 'שם המוצר / שירות', description: 'תיאור קצר', price: '', image_url: '', url: '' },
};

function BlockEditor({ block, onUpdate, onDelete, index, dragHandleProps }) {
  const [open, setOpen] = useState(index === 0);

  const ICONS = { link: Link, text: Type, video: Video, social: Users, banner: Image, email_form: Mail, contact_form: Phone, product: ShoppingBag };
  const Icon = ICONS[block.type] || Link;
  const typeLabel = BLOCK_TYPES.find(t => t.type === block.type)?.label || block.type;

  const update = (key, val) => onUpdate({ ...block, [key]: val });

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      <div className="flex items-center gap-2 px-3 py-2.5">
        <div {...dragHandleProps} className="cursor-grab active:cursor-grabbing touch-none p-0.5 -ml-1">
          <GripVertical className="w-4 h-4 text-muted-foreground/40 hover:text-muted-foreground transition-colors" />
        </div>
        <div className="flex items-center gap-2 flex-1 min-w-0 cursor-pointer" onClick={() => setOpen(v => !v)}>
          <Icon className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          <span className="flex-1 text-xs font-semibold text-foreground truncate">
            {block.label || block.text?.slice(0, 30) || typeLabel}
          </span>
          <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded shrink-0">{typeLabel}</span>
          {open ? <ChevronUp className="w-3.5 h-3.5 text-muted-foreground shrink-0" /> : <ChevronDown className="w-3.5 h-3.5 text-muted-foreground shrink-0" />}
        </div>
        <button onClick={e => { e.stopPropagation(); onDelete(); }} className="text-muted-foreground hover:text-red-500 transition-colors p-0.5 shrink-0">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {open && (
        <div className="px-3 pb-3 pt-1 border-t border-border space-y-2">
          {block.type === 'link' && (
            <>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">כותרת הכפתור</Label>
                <Input value={block.label || ''} onChange={e => update('label', e.target.value)} className="h-8 text-sm" placeholder="לדוגמה: האתר שלי" />
              </div>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">קישור</Label>
                <Input value={block.url || ''} onChange={e => update('url', e.target.value)} className="h-8 text-sm" placeholder="https://..." dir="ltr" />
              </div>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">אימוג׳י (אופציונלי)</Label>
                <Input value={block.icon || ''} onChange={e => update('icon', e.target.value)} className="h-8 text-sm w-20" placeholder="🔗" />
              </div>
            </>
          )}

          {block.type === 'text' && (
            <div>
              <Label className="text-[11px] text-muted-foreground mb-1 block">טקסט</Label>
              <Textarea value={block.text || ''} onChange={e => update('text', e.target.value)} className="text-sm resize-none h-20" dir="rtl" placeholder="כתוב כאן..." />
            </div>
          )}

          {block.type === 'video' && (
            <>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">קישור YouTube</Label>
                <Input value={block.url || ''} onChange={e => update('url', e.target.value)} className="h-8 text-sm" placeholder="https://youtube.com/watch?v=..." dir="ltr" />
              </div>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">כותרת (אופציונלי)</Label>
                <Input value={block.label || ''} onChange={e => update('label', e.target.value)} className="h-8 text-sm" />
              </div>
            </>
          )}

          {block.type === 'social' && (
            <div className="space-y-2">
              {SOCIAL_PLATFORMS.map(platform => (
                <div key={platform} className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground w-20 shrink-0">{PLATFORM_LABELS[platform]}</span>
                  <Input
                    value={(block.links || []).find(l => l.platform === platform)?.url || ''}
                    onChange={e => {
                      const links = [...(block.links || []).filter(l => l.platform !== platform)];
                      if (e.target.value) links.push({ platform, url: e.target.value });
                      update('links', links);
                    }}
                    className="h-7 text-xs flex-1"
                    placeholder={`https://${platform}.com/...`}
                    dir="ltr"
                  />
                </div>
              ))}
            </div>
          )}

          {block.type === 'banner' && (
            <>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">קישור לתמונה (URL)</Label>
                <Input value={block.image_url || ''} onChange={e => update('image_url', e.target.value)} className="h-8 text-sm" placeholder="https://..." dir="ltr" />
              </div>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">קישור בלחיצה (אופציונלי)</Label>
                <Input value={block.url || ''} onChange={e => update('url', e.target.value)} className="h-8 text-sm" placeholder="https://..." dir="ltr" />
              </div>
            </>
          )}

          {block.type === 'email_form' && (
            <>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">כותרת הטופס</Label>
                <Input value={block.label || ''} onChange={e => update('label', e.target.value)} className="h-8 text-sm" />
              </div>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">טקסט כפתור</Label>
                <Input value={block.cta_text || ''} onChange={e => update('cta_text', e.target.value)} className="h-8 text-sm" />
              </div>
            </>
          )}

          {block.type === 'product' && (
            <>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">שם המוצר / שירות</Label>
                <Input value={block.label || ''} onChange={e => update('label', e.target.value)} className="h-8 text-sm" />
              </div>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">תיאור קצר</Label>
                <Input value={block.description || ''} onChange={e => update('description', e.target.value)} className="h-8 text-sm" />
              </div>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">מחיר (אופציונלי)</Label>
                <Input value={block.price || ''} onChange={e => update('price', e.target.value)} className="h-8 text-sm w-28" placeholder="199" dir="ltr" />
              </div>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">קישור לתמונה (URL)</Label>
                <Input value={block.image_url || ''} onChange={e => update('image_url', e.target.value)} className="h-8 text-sm" placeholder="https://..." dir="ltr" />
              </div>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">קישור להזמנה</Label>
                <Input value={block.url || ''} onChange={e => update('url', e.target.value)} className="h-8 text-sm" placeholder="https://..." dir="ltr" />
              </div>
            </>
          )}

          {block.type === 'contact_form' && (
            <>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">כותרת הטופס</Label>
                <Input value={block.label || ''} onChange={e => update('label', e.target.value)} className="h-8 text-sm" />
              </div>
              <div>
                <Label className="text-[11px] text-muted-foreground mb-1 block">טקסט כפתור</Label>
                <Input value={block.cta_text || ''} onChange={e => update('cta_text', e.target.value)} className="h-8 text-sm" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id={`show_phone_${block.id}`} checked={block.show_phone !== false} onChange={e => update('show_phone', e.target.checked)} className="w-3.5 h-3.5" />
                <Label htmlFor={`show_phone_${block.id}`} className="text-[11px] text-muted-foreground cursor-pointer">הצג שדה טלפון</Label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id={`show_message_${block.id}`} checked={block.show_message !== false} onChange={e => update('show_message', e.target.checked)} className="w-3.5 h-3.5" />
                <Label htmlFor={`show_message_${block.id}`} className="text-[11px] text-muted-foreground cursor-pointer">הצג שדה הודעה</Label>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default function BioBlocksPanel({ page, onChange }) {
  const [showAddMenu, setShowAddMenu] = useState(false);

  const addBlock = (type) => {
    const newBlock = { ...DEFAULT_BLOCK[type], id: `block_${Date.now()}` };
    onChange(p => ({ ...p, blocks: [...(p.blocks || []), newBlock] }));
    setShowAddMenu(false);
  };

  const updateBlock = (index, updated) => {
    const blocks = [...(page.blocks || [])];
    blocks[index] = updated;
    onChange(p => ({ ...p, blocks }));
  };

  const deleteBlock = (index) => {
    const blocks = [...(page.blocks || [])];
    blocks.splice(index, 1);
    onChange(p => ({ ...p, blocks }));
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const blocks = [...(page.blocks || [])];
    const [moved] = blocks.splice(result.source.index, 1);
    blocks.splice(result.destination.index, 0, moved);
    onChange(p => ({ ...p, blocks }));
  };

  // Profile fields
  const setField = (key, val) => onChange(p => ({ ...p, [key]: val }));

  return (
    <div className="space-y-4">
      {/* Profile */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-foreground">פרופיל</p>
        <div>
          <Label className="text-[11px] text-muted-foreground mb-1 block">שם תצוגה</Label>
          <Input value={page.display_name || ''} onChange={e => setField('display_name', e.target.value)} className="h-8 text-sm" />
        </div>
        <div>
          <Label className="text-[11px] text-muted-foreground mb-1 block">תיאור קצר</Label>
          <Input value={page.bio || ''} onChange={e => setField('bio', e.target.value)} className="h-8 text-sm" placeholder="קואץ׳ | יזם | מרצה" />
        </div>
        <div>
          <Label className="text-[11px] text-muted-foreground mb-1 block">תמונת פרופיל (URL)</Label>
          <Input value={page.avatar_url || ''} onChange={e => setField('avatar_url', e.target.value)} className="h-8 text-sm" placeholder="https://..." dir="ltr" />
        </div>
      </div>

      <div className="h-px bg-border" />

      {/* Contact form settings */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-foreground">הגדרות טופס צור קשר</p>
        <div>
          <Label className="text-[11px] text-muted-foreground mb-1 block">מייל לקבלת פניות</Label>
          <Input
            value={page.contact_form_recipient_email || ''}
            onChange={e => setField('contact_form_recipient_email', e.target.value)}
            className="h-8 text-sm"
            placeholder="your@email.com (ברירת מחדל: מייל שלך)"
            dir="ltr"
          />
          <p className="text-[10px] text-muted-foreground mt-1">ריק = הפניות יישלחו למייל בעל הדף</p>
        </div>
        <div>
          <Label className="text-[11px] text-muted-foreground mb-1 block">הודעה לממלא הטופס לאחר שליחה</Label>
          <Input
            value={page.contact_form_success_message || ''}
            onChange={e => setField('contact_form_success_message', e.target.value)}
            className="h-8 text-sm"
            placeholder="נחזור אליך בהקדם"
          />
        </div>
      </div>

      <div className="h-px bg-border" />

      {/* Blocks list */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-bold text-foreground">בלוקים ({(page.blocks || []).length})</p>
        </div>

        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="bio-blocks">
            {(provided) => (
              <div className="space-y-2" ref={provided.innerRef} {...provided.droppableProps}>
                {(page.blocks || []).map((block, i) => (
                  <Draggable key={block.id || String(i)} draggableId={block.id || String(i)} index={i}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        style={{
                          ...provided.draggableProps.style,
                          opacity: snapshot.isDragging ? 0.85 : 1,
                        }}
                      >
                        <BlockEditor
                          block={block}
                          index={i}
                          onUpdate={updated => updateBlock(i, updated)}
                          onDelete={() => deleteBlock(i)}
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

        {/* Add block */}
        <div className="relative mt-3">
          <button
            onClick={() => setShowAddMenu(v => !v)}
            className="w-full py-2 border border-dashed border-border rounded-xl text-xs text-muted-foreground hover:text-foreground hover:border-muted-foreground transition-all flex items-center justify-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" /> הוסף בלוק
          </button>
          {showAddMenu && (
            <div className="absolute bottom-full mb-1 right-0 left-0 bg-card border border-border rounded-xl shadow-card-hover overflow-hidden z-10">
              {BLOCK_TYPES.map(t => (
                <button
                  key={t.type}
                  onClick={() => addBlock(t.type)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-sm hover:bg-muted/50 transition-colors text-right"
                >
                  <t.icon className="w-4 h-4 text-muted-foreground shrink-0" />
                  <div className="text-right">
                    <p className="font-semibold text-xs text-foreground">{t.label}</p>
                    <p className="text-[10px] text-muted-foreground">{t.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
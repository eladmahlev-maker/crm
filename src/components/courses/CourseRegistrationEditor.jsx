import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import RegistrationPagePreview from '@/components/courses/RegistrationPagePreview';

const BLOCK_TYPES = [
  { type: 'hero', label: 'Hero' },
  { type: 'no_excuses', label: 'No Excuses' },
  { type: 'video', label: 'Video' },
  { type: 'pain', label: 'Problems' },
  { type: 'social_proof', label: 'Stats' },
  { type: 'result', label: 'Results' },
  { type: 'vs', label: 'VS' },
  { type: 'features', label: 'Features' },
  { type: 'bonuses', label: 'Bonuses' },
  { type: 'instructor', label: 'Instructor' },
  { type: 'testimonials', label: 'Testimonials' },
  { type: 'pricing', label: 'Pricing' },
  { type: 'faq', label: 'FAQ' },
];

function BlockEditor({ block, index, onUpdate, onDelete, dragHandleProps }) {
  const [open, setOpen] = useState(index === 0);

  const typeLabel = BLOCK_TYPES.find(t => t.type === block.type)?.label || block.type;

  const update = (key, val) => onUpdate({ ...block, [key]: val });

  const renderFields = () => {
    switch (block.type) {
      case 'hero':
        return (
          <>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">Eyebrow</Label>
              <Input value={block.eyebrow || ''} onChange={e => update('eyebrow', e.target.value)} className="h-8 text-sm" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">Headline</Label>
              <Input value={block.headline || ''} onChange={e => update('headline', e.target.value)} className="h-8 text-sm" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">Subheadline</Label>
              <Textarea value={block.subheadline || ''} onChange={e => update('subheadline', e.target.value)} className="text-sm resize-none h-16" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">CTA Text</Label>
              <Input value={block.cta_text || ''} onChange={e => update('cta_text', e.target.value)} className="h-8 text-sm" />
            </div>
          </>
        );
      case 'no_excuses':
        return (
          <>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">Title</Label>
              <Input value={block.title || ''} onChange={e => update('title', e.target.value)} className="h-8 text-sm" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">Items (one per line)</Label>
              <Textarea
                value={(block.items || []).map(i => i.text).join('\n')}
                onChange={e => update('items', e.target.value.split('\n').map(text => ({ text: text.trim() })))}
                className="text-sm resize-none h-20"
              />
            </div>
          </>
        );
      case 'video':
        return (
          <>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">YouTube ID</Label>
              <Input value={block.youtube_id || ''} onChange={e => update('youtube_id', e.target.value)} className="h-8 text-sm" placeholder="dQw4w9WgXcQ" dir="ltr" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">Title</Label>
              <Input value={block.title || ''} onChange={e => update('title', e.target.value)} className="h-8 text-sm" />
            </div>
          </>
        );
      case 'pricing':
        return (
          <>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">Title</Label>
              <Input value={block.title || ''} onChange={e => update('title', e.target.value)} className="h-8 text-sm" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">CTA Text</Label>
              <Input value={block.cta_text || ''} onChange={e => update('cta_text', e.target.value)} className="h-8 text-sm" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">Guarantee</Label>
              <Input value={block.guarantee || ''} onChange={e => update('guarantee', e.target.value)} className="h-8 text-sm" />
            </div>
          </>
        );
      case 'testimonials':
        return (
          <>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">Title</Label>
              <Input value={block.title || ''} onChange={e => update('title', e.target.value)} className="h-8 text-sm" />
            </div>
          </>
        );
      case 'faq':
        return (
          <>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">Title</Label>
              <Input value={block.title || ''} onChange={e => update('title', e.target.value)} className="h-8 text-sm" />
            </div>
          </>
        );
      default:
        return (
          <div>
            <Label className="text-xs text-muted-foreground mb-1 block">Title</Label>
            <Input value={block.title || ''} onChange={e => update('title', e.target.value)} className="h-8 text-sm" />
          </div>
        );
    }
  };

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      <div className="flex items-center gap-2 px-3 py-2.5 bg-muted/30">
        <div {...dragHandleProps} className="cursor-grab active:cursor-grabbing touch-none p-0.5 -ml-1">
          <GripVertical className="w-4 h-4 text-muted-foreground/40 hover:text-muted-foreground transition-colors" />
        </div>
        <div className="flex-1 min-w-0 cursor-pointer" onClick={() => setOpen(!open)}>
          <span className="flex-1 text-xs font-semibold text-foreground">
            {block.headline || block.title || typeLabel}
          </span>
        </div>
        <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded shrink-0">{typeLabel}</span>
        {open ? <ChevronUp className="w-3.5 h-3.5 text-muted-foreground shrink-0" /> : <ChevronDown className="w-3.5 h-3.5 text-muted-foreground shrink-0" />}
        <button onClick={() => onDelete()} className="text-muted-foreground hover:text-red-500 transition-colors p-0.5 shrink-0">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {open && (
        <div className="px-3 pb-3 pt-1 border-t border-border space-y-2">
          {renderFields()}
        </div>
      )}
    </div>
  );
}

export default function CourseRegistrationEditor({ blocks, design, onBlocksChange, onDesignChange, course, onRegenerate }) {
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [savedAnswers, setSavedAnswers] = useState(null);

  const addBlock = (type) => {
    const newBlock = { type, id: `block_${Date.now()}`, title: '', headline: '', subheadline: '', cta_text: '' };
    onBlocksChange([...blocks, newBlock]);
    setShowAddMenu(false);
  };

  const updateBlock = (index, updated) => {
    const newBlocks = [...blocks];
    newBlocks[index] = updated;
    onBlocksChange(newBlocks);
  };

  const deleteBlock = (index) => {
    onBlocksChange(blocks.filter((_, i) => i !== index));
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const newBlocks = [...blocks];
    const [moved] = newBlocks.splice(result.source.index, 1);
    newBlocks.splice(result.destination.index, 0, moved);
    onBlocksChange(newBlocks);
  };

  return (
    <div className="grid grid-cols-3 gap-4 h-full" dir="rtl">
      {/* Left: Editor */}
      <div className="col-span-2 border border-border rounded-2xl overflow-hidden flex flex-col bg-card">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/30 shrink-0">
          <h3 className="font-semibold text-sm text-foreground">עריכת בלוקים</h3>
          <Button size="sm" variant="outline" onClick={() => onRegenerate?.()} className="gap-1.5 text-xs h-8">
            צור מחדש עם AI
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="registration-blocks">
              {(provided) => (
                <div ref={provided.innerRef} {...provided.droppableProps} className="space-y-2">
                  {blocks.map((block, i) => (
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
              onClick={() => setShowAddMenu(!showAddMenu)}
              className="w-full py-2 border border-dashed border-border rounded-xl text-xs text-muted-foreground hover:text-foreground hover:border-muted-foreground transition-all flex items-center justify-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> הוסף בלוק
            </button>
            {showAddMenu && (
              <div className="absolute bottom-full mb-1 right-0 left-0 bg-card border border-border rounded-xl shadow-card-hover overflow-hidden z-10 max-h-80 overflow-y-auto">
                {BLOCK_TYPES.map(t => (
                  <button
                    key={t.type}
                    onClick={() => addBlock(t.type)}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-sm hover:bg-muted/50 transition-colors text-right"
                  >
                    <div className="text-right">
                      <p className="font-semibold text-xs text-foreground">{t.label}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right: Preview */}
      <div className="col-span-1 overflow-y-auto">
        <RegistrationPagePreview blocks={blocks} design={design} course={course} />
      </div>
    </div>
  );
}
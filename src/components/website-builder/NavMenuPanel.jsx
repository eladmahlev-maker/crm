import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Plus, GripVertical, ExternalLink, FileText, Trash2, Eye, EyeOff, Edit2, Check, X, Link } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// A nav link item can be either a Page (type:'page') or an external link (type:'link')
// We store external links in website.nav_links = [{id, label, href, type:'link'}]
// Pages already have show_in_nav & order fields

export default function NavMenuPanel({ websiteId, pages, setPages, onSelectPage, activePageId }) {
  const [addMode, setAddMode] = useState(null); // null | 'page' | 'link'
  const [newPageTitle, setNewPageTitle] = useState('');
  const [newLinkLabel, setNewLinkLabel] = useState('');
  const [newLinkHref, setNewLinkHref] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [saving, setSaving] = useState(false);

  // Build unified nav items list sorted by order
  const navItems = [...pages].sort((a, b) => (a.order || 0) - (b.order || 0));

  const addPage = async () => {
    if (!newPageTitle.trim()) return;
    setSaving(true);
    const newPage = await base44.entities.Page.create({
      website_id: websiteId,
      title: newPageTitle.trim(),
      slug: newPageTitle.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '') + '-' + Date.now(),
      blocks: [],
      order: pages.length,
      is_published: false,
      show_in_nav: true,
    });
    setPages(prev => [...prev, newPage]);
    setNewPageTitle('');
    setAddMode(null);
    setSaving(false);
    onSelectPage(newPage);
  };

  const addExternalLink = async () => {
    if (!newLinkLabel.trim() || !newLinkHref.trim()) return;
    setSaving(true);
    // Store external links as special pages with page_type='custom' and a special slug
    const href = newLinkHref.startsWith('http') ? newLinkHref : 'https://' + newLinkHref;
    const newLink = await base44.entities.Page.create({
      website_id: websiteId,
      title: newLinkLabel.trim(),
      slug: href,
      page_type: 'custom',
      blocks: [],
      order: pages.length,
      is_published: true,
      show_in_nav: true,
      headline: '__external_link__', // marker
    });
    setPages(prev => [...prev, newLink]);
    setNewLinkLabel('');
    setNewLinkHref('');
    setAddMode(null);
    setSaving(false);
  };

  const toggleNav = async (page) => {
    const updated = await base44.entities.Page.update(page.id, { show_in_nav: !page.show_in_nav });
    setPages(prev => prev.map(p => p.id === page.id ? { ...p, show_in_nav: !p.show_in_nav } : p));
  };

  const deletePage = async (page) => {
    if (!confirm(`למחוק את "${page.title}"?`)) return;
    await base44.entities.Page.delete(page.id);
    setPages(prev => prev.filter(p => p.id !== page.id));
  };

  const startEdit = (page) => {
    setEditingId(page.id);
    setEditTitle(page.title);
  };

  const saveEdit = async (page) => {
    if (!editTitle.trim()) return;
    await base44.entities.Page.update(page.id, { title: editTitle.trim() });
    setPages(prev => prev.map(p => p.id === page.id ? { ...p, title: editTitle.trim() } : p));
    setEditingId(null);
  };

  const handleDragEnd = async (result) => {
    if (!result.destination) return;
    const reordered = Array.from(navItems);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);
    // Update order in state immediately
    const withOrder = reordered.map((p, i) => ({ ...p, order: i }));
    setPages(prev => prev.map(p => {
      const updated = withOrder.find(w => w.id === p.id);
      return updated ? { ...p, order: updated.order } : p;
    }));
    // Persist
    await Promise.all(withOrder.map(p => base44.entities.Page.update(p.id, { order: p.order })));
  };

  const isExternalLink = (page) => page.headline === '__external_link__';

  return (
    <div className="flex flex-col h-full" dir="rtl">
      {/* Add buttons */}
      <div className="p-3 space-y-1.5 shrink-0 border-b border-gray-800">
        <Button
          onClick={() => setAddMode(addMode === 'page' ? null : 'page')}
          size="sm" variant="outline"
          className="w-full gap-1.5 text-xs h-8 border-dashed border-gray-700 text-gray-400 hover:text-white hover:border-gray-500"
        >
          <FileText className="w-3.5 h-3.5" />
          עמוד חדש
        </Button>
        <Button
          onClick={() => setAddMode(addMode === 'link' ? null : 'link')}
          size="sm" variant="outline"
          className="w-full gap-1.5 text-xs h-8 border-dashed border-gray-700 text-gray-400 hover:text-white hover:border-gray-500"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          קישור חיצוני
        </Button>

        {/* Add page form */}
        {addMode === 'page' && (
          <div className="bg-gray-800/60 rounded-xl p-2.5 space-y-2 border border-gray-700">
            <Input
              value={newPageTitle}
              onChange={e => setNewPageTitle(e.target.value)}
              placeholder="שם העמוד"
              className="h-7 text-xs bg-gray-900 border-gray-700 text-white placeholder:text-gray-600"
              onKeyDown={e => e.key === 'Enter' && addPage()}
              autoFocus
            />
            <div className="flex gap-1.5">
              <Button onClick={addPage} disabled={saving || !newPageTitle.trim()} size="sm" className="flex-1 h-7 text-xs" style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
                {saving ? '...' : 'הוסף'}
              </Button>
              <Button onClick={() => { setAddMode(null); setNewPageTitle(''); }} variant="outline" size="sm" className="h-7 text-xs border-gray-700 text-gray-400">
                <X className="w-3 h-3" />
              </Button>
            </div>
          </div>
        )}

        {/* Add external link form */}
        {addMode === 'link' && (
          <div className="bg-gray-800/60 rounded-xl p-2.5 space-y-2 border border-gray-700">
            <Input
              value={newLinkLabel}
              onChange={e => setNewLinkLabel(e.target.value)}
              placeholder="תווית (לדוגמה: בלוג)"
              className="h-7 text-xs bg-gray-900 border-gray-700 text-white placeholder:text-gray-600"
              autoFocus
            />
            <Input
              value={newLinkHref}
              onChange={e => setNewLinkHref(e.target.value)}
              placeholder="כתובת URL"
              className="h-7 text-xs bg-gray-900 border-gray-700 text-white placeholder:text-gray-600"
              dir="ltr"
              onKeyDown={e => e.key === 'Enter' && addExternalLink()}
            />
            <div className="flex gap-1.5">
              <Button onClick={addExternalLink} disabled={saving || !newLinkLabel.trim() || !newLinkHref.trim()} size="sm" className="flex-1 h-7 text-xs" style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
                {saving ? '...' : 'הוסף'}
              </Button>
              <Button onClick={() => { setAddMode(null); setNewLinkLabel(''); setNewLinkHref(''); }} variant="outline" size="sm" className="h-7 text-xs border-gray-700 text-gray-400">
                <X className="w-3 h-3" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Drag & Drop list */}
      <div className="flex-1 overflow-y-auto p-2">
        <p className="text-[10px] text-gray-600 font-semibold px-1 mb-1.5 flex items-center gap-1">
          <GripVertical className="w-3 h-3" /> גרור לשינוי סדר
        </p>
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="nav-pages">
            {(provided) => (
              <div ref={provided.innerRef} {...provided.droppableProps} className="space-y-1">
                {navItems.map((page, index) => {
                  const isExt = isExternalLink(page);
                  const isActive = page.id === activePageId;
                  const isEditing = editingId === page.id;
                  return (
                    <Draggable key={page.id} draggableId={page.id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`group rounded-xl border transition-all ${
                            snapshot.isDragging
                              ? 'border-indigo-500/60 bg-gray-700/80 shadow-xl'
                              : isActive
                              ? 'bg-primary/15 border-primary/30'
                              : 'bg-gray-800/40 border-gray-700/50 hover:bg-gray-800'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 px-2 py-2">
                            {/* Drag handle */}
                            <span {...provided.dragHandleProps} className="text-gray-600 hover:text-gray-400 cursor-grab active:cursor-grabbing flex-shrink-0">
                              <GripVertical className="w-3.5 h-3.5" />
                            </span>

                            {/* Icon */}
                            {isExt
                              ? <Link className="w-3 h-3 text-indigo-400 flex-shrink-0" />
                              : <FileText className="w-3 h-3 text-gray-500 flex-shrink-0" />
                            }

                            {/* Title / Edit */}
                            {isEditing ? (
                              <Input
                                value={editTitle}
                                onChange={e => setEditTitle(e.target.value)}
                                className="h-6 text-xs flex-1 bg-gray-900 border-gray-600 text-white px-1.5 min-w-0"
                                autoFocus
                                onKeyDown={e => { if (e.key === 'Enter') saveEdit(page); if (e.key === 'Escape') setEditingId(null); }}
                              />
                            ) : (
                              <button
                                onClick={() => !isExt && onSelectPage(page)}
                                className={`flex-1 text-right text-xs font-medium truncate min-w-0 ${isActive ? 'text-primary' : 'text-gray-300'} ${!isExt ? 'cursor-pointer' : 'cursor-default'}`}
                              >
                                {page.title}
                                {isExt && <span className="text-[10px] text-indigo-400 mr-1">↗</span>}
                              </button>
                            )}

                            {/* Actions */}
                            <div className={`flex gap-0.5 flex-shrink-0 transition-opacity ${isEditing ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                              {isEditing ? (
                                <>
                                  <button onClick={() => saveEdit(page)} className="p-1 text-emerald-400 hover:text-emerald-300"><Check className="w-3 h-3" /></button>
                                  <button onClick={() => setEditingId(null)} className="p-1 text-gray-500 hover:text-gray-300"><X className="w-3 h-3" /></button>
                                </>
                              ) : (
                                <>
                                  <button onClick={() => startEdit(page)} className="p-1 text-gray-500 hover:text-blue-400 transition-colors" title="שנה שם">
                                    <Edit2 className="w-3 h-3" />
                                  </button>
                                  <button onClick={() => toggleNav(page)} className="p-1 text-gray-500 hover:text-yellow-400 transition-colors" title={page.show_in_nav ? 'הסתר מניווט' : 'הצג בניווט'}>
                                    {page.show_in_nav ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                                  </button>
                                  <button onClick={() => deletePage(page)} className="p-1 text-gray-500 hover:text-red-400 transition-colors" title="מחק">
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </>
                              )}
                            </div>
                          </div>

                          {/* Show slug for pages */}
                          {!isExt && !isEditing && (
                            <div className="px-7 pb-1.5">
                              <span className="text-[10px] text-gray-600">/{page.slug}</span>
                              {!page.show_in_nav && <span className="text-[10px] text-yellow-600 mr-2">מוסתר</span>}
                            </div>
                          )}
                          {isExt && !isEditing && (
                            <div className="px-7 pb-1.5">
                              <span className="text-[10px] text-gray-600 truncate block" dir="ltr">{page.slug}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </Draggable>
                  );
                })}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>

        {navItems.length === 0 && (
          <div className="text-center py-8 text-gray-600 text-xs">אין עמודים עדיין</div>
        )}
      </div>
    </div>
  );
}
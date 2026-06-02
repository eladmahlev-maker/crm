import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Plus, Eye, Save, Settings, Layout, Globe, ChevronLeft, FileText, Smartphone, Monitor, Tablet, BookOpen, Search, BarChart2, MessageCircle, ShoppingCart, Code, Map, MapPin, Bot, Rocket, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import BlockRenderer from '@/components/website-builder/BlockRenderer';
import BlockLibraryPanel from '@/components/website-builder/BlockLibraryPanel';
import { BlockToolbar, BlockContentEditor } from '@/components/website-builder/BlockEditorOverlay';
import DesignPanel from '@/components/landing-builder/DesignPanel';
import BlogManagerPanel from '@/components/website-builder/BlogManagerPanel';
import NavMenuPanel from '@/components/website-builder/NavMenuPanel';
import SEOPanel from '@/components/website-builder/SEOPanel';
import AnalyticsPanel from '@/components/website-builder/AnalyticsPanel';
import LeadSettingsPanel from '@/components/website-builder/LeadSettingsPanel';
import SchemaGeneratorPanel from '@/components/website-builder/SchemaGeneratorPanel';
import SitemapPanel from '@/components/website-builder/SitemapPanel';
import CityPagesPanel from '@/components/website-builder/CityPagesPanel';
import LLMsTxtPanel from '@/components/website-builder/LLMsTxtPanel';
import { ensureFontLoaded, buildTypographySpacingCss } from '@/lib/typography';

const DEFAULT_DESIGN = {
  bgColor: '#050818', bgColor2: '#1e1b4b', accentColor: '#6366f1',
  textColor: '#ffffff', lightBg: '#f8fafc', darkText: '#0f172a',
  fontFamily: 'Heebo', headingSize: '6xl', fontWeight: 'black',
  borderRadius: '2xl', btnStyle: 'gradient',
  textScale: 'md', headingWeight: 900, bodyWeight: 400,
};

export default function WebsiteBuilder() {
  const urlParams = new URLSearchParams(window.location.search);
  const websiteId = urlParams.get('id');

  const [website, setWebsite] = useState(null);
  const [pages, setPages] = useState([]);
  const [activePage, setActivePage] = useState(null);
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [selectedBlockId, setSelectedBlockId] = useState(null);
  const [editingBlock, setEditingBlock] = useState(null);
  const [viewMode, setViewMode] = useState('desktop'); // desktop | tablet | mobile
  const [leftPanel, setLeftPanel] = useState('blocks'); // blocks | pages | blog | seo | analytics | leads | schema | sitemap | cities | llms | settings
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, [websiteId]);

  const loadData = async () => {
    if (!websiteId) { setLoading(false); return; }
    const [sites, pagesData] = await Promise.all([
      base44.entities.Website.filter({ id: websiteId }),
      base44.entities.Page.filter({ website_id: websiteId }, 'order', 50),
    ]);
    const site = sites[0];
    setWebsite(site);
    setPages(pagesData);
    if (pagesData.length > 0) {
      setActivePage(pagesData[0]);
      setBlocks(pagesData[0].blocks || []);
    }
    setLoading(false);
  };

  const selectPage = (page) => {
    setActivePage(page);
    setBlocks(page.blocks || []);
    setSelectedBlockId(null);
  };

  const saveCurrentPage = async () => {
    if (!activePage) return;
    setSaving(true);
    await base44.entities.Page.update(activePage.id, { blocks });
    setActivePage(p => ({ ...p, blocks }));
    toast({ title: 'הדף נשמר בהצלחה' });
    setSaving(false);
  };

  const togglePublish = async () => {
    if (!website) return;
    setPublishing(true);
    const newStatus = !website.is_published;
    // Save current page blocks first
    if (activePage) {
      await base44.entities.Page.update(activePage.id, { blocks, is_published: newStatus });
      setActivePage(p => ({ ...p, blocks, is_published: newStatus }));
    }
    // Publish/unpublish all pages of the website
    const allPages = await base44.entities.Page.filter({ website_id: websiteId });
    await Promise.all(allPages.map(p => base44.entities.Page.update(p.id, { is_published: newStatus })));
    // Update website
    await base44.entities.Website.update(websiteId, { is_published: newStatus });
    setWebsite(w => ({ ...w, is_published: newStatus }));
    toast({
      title: newStatus ? '🎉 האתר פורסם בהצלחה!' : 'האתר הוסר מהפרסום',
      description: newStatus ? 'האתר זמין כעת בדומיין שלך' : 'האתר חזר למצב טיוטה',
    });
    setPublishing(false);
  };

  const addBlock = (blockData) => {
    if (blockData.type === 'navbar') {
      setBlocks(prev => [blockData, ...prev]);
    } else {
      setBlocks(prev => [...prev, blockData]);
    }
  };

  const updateBlock = (id, updated) => {
    setBlocks(prev => prev.map(b => b.id === id ? updated : b));
  };

  const deleteBlock = (id) => {
    setBlocks(prev => prev.filter(b => b.id !== id));
    if (selectedBlockId === id) setSelectedBlockId(null);
  };

  const moveBlock = (id, dir) => {
    setBlocks(prev => {
      const idx = prev.findIndex(b => b.id === id);
      if (idx === -1) return prev;
      const next = [...prev];
      const swap = idx + dir;
      if (swap < 0 || swap >= next.length) return prev;
      [next[idx], next[swap]] = [next[swap], next[idx]];
      return next;
    });
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const reordered = Array.from(blocks);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);
    setBlocks(reordered);
  };

  const design = website?.global_design || DEFAULT_DESIGN;

  // Load all fonts referenced by the design + per-block overrides
  useEffect(() => {
    if (design.fontFamily) ensureFontLoaded(design.fontFamily);
    blocks.forEach(b => {
      if (b?.typography?.font) ensureFontLoaded(b.typography.font);
    });
  }, [design.fontFamily, blocks]);

  const updateDesign = async (newDesign) => {
    setWebsite(w => ({ ...w, global_design: newDesign }));
    await base44.entities.Website.update(websiteId, { global_design: newDesign });
  };

  const viewWidths = { desktop: '100%', tablet: '768px', mobile: '390px' };

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-950">
        <div className="text-center">
          <div className="w-10 h-10 border-3 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm text-gray-400">טוען בונה האתר...</p>
        </div>
      </div>
    );
  }

  if (!websiteId || !website) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-950 text-white">
        <div className="text-center">
          <Globe className="w-16 h-16 mx-auto mb-4 text-gray-600" />
          <p className="text-xl font-bold mb-2">לא נמצא אתר</p>
          <p className="text-gray-400 mb-4">חזור לדף הניהול ובחר אתר לעריכה</p>
          <Button onClick={() => window.location.href = '/websites'}>חזור</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex flex-col bg-gray-950" dir="rtl">
      {/* Top Bar */}
      <div className="h-12 bg-gray-900 border-b border-gray-800 flex items-center px-4 gap-3 shrink-0 z-30">
        <button onClick={() => window.location.href = '/websites'} className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-xs font-medium">
          <ChevronLeft className="w-3.5 h-3.5 rtl-flip" />
          {website.name}
        </button>
        <div className="w-px h-5 bg-gray-700" />
        <span className="text-xs text-gray-500 font-medium">{activePage?.title}</span>

        <div className="flex-1" />

        {/* Viewport controls */}
        <div className="flex items-center gap-0.5 bg-gray-800 rounded-lg p-1">
          {[
            { id: 'desktop', icon: Monitor },
            { id: 'tablet', icon: Tablet },
            { id: 'mobile', icon: Smartphone },
          ].map(({ id, icon: Icon }) => (
            <button key={id} onClick={() => setViewMode(id)} className={`p-1.5 rounded-md transition-colors ${viewMode === id ? 'bg-gray-600 text-white' : 'text-gray-400 hover:text-gray-200'}`}>
              <Icon className="w-3.5 h-3.5" />
            </button>
          ))}
        </div>

        <Button size="sm" variant="ghost" onClick={() => window.open(`/website-preview?id=${websiteId}&page=${activePage?.id}`, '_blank')} className="gap-1.5 text-gray-300 hover:text-white h-7 text-xs">
          <Eye className="w-3.5 h-3.5" />
          תצוגה מקדימה
        </Button>
        <Button size="sm" onClick={saveCurrentPage} disabled={saving} variant="ghost" className="gap-1.5 h-7 text-xs px-3 text-gray-300 hover:text-white">
          <Save className="w-3.5 h-3.5" />
          {saving ? 'שומר...' : 'שמור'}
        </Button>
        {website?.is_published ? (
          <Button size="sm" onClick={togglePublish} disabled={publishing} className="gap-1.5 h-7 text-xs px-3 bg-green-600 hover:bg-green-700 text-white">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {publishing ? 'מעדכן...' : 'מפורסם'}
          </Button>
        ) : (
          <Button size="sm" onClick={togglePublish} disabled={publishing} className="gap-1.5 h-7 text-xs px-3" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            <Rocket className="w-3.5 h-3.5" />
            {publishing ? 'מפרסם...' : 'פרסם אתר'}
          </Button>
        )}
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel */}
        <div className="w-64 bg-gray-900 border-l border-gray-800 flex flex-col shrink-0 overflow-hidden">
          {/* Panel tabs - 2-row grid */}
          <div className="grid grid-cols-6 border-b border-gray-800 shrink-0">
            {[
              { id: 'blocks', label: 'בלוקים', icon: Layout },
              { id: 'pages', label: 'עמודים', icon: FileText },
              { id: 'blog', label: 'בלוג', icon: BookOpen },
              { id: 'seo', label: 'SEO', icon: Search },
              { id: 'analytics', label: 'סטטיסטיקה', icon: BarChart2 },
              { id: 'leads', label: 'לידים', icon: MessageCircle },
              { id: 'schema', label: 'Schema', icon: Code },
              { id: 'sitemap', label: 'Sitemap', icon: Map },
              { id: 'cities', label: 'ערים', icon: MapPin },
              { id: 'llms', label: 'LLMs', icon: Bot },
              { id: 'settings', label: 'עיצוב', icon: Settings },
            ].map(({ id, label, icon: PanelIcon }) => (
              <button
                key={id}
                onClick={() => setLeftPanel(id)}
                title={label}
                className={`flex flex-col items-center gap-0.5 py-2 px-1 text-[9px] font-semibold transition-colors border-b border-gray-800/50 ${leftPanel === id ? 'text-primary bg-primary/10' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
              >
                <PanelIcon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate w-full text-center">{label}</span>
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-hidden">
            {leftPanel === 'blocks' && (
              <BlockLibraryPanel onAddBlock={addBlock} />
            )}

            {leftPanel === 'pages' && (
              <NavMenuPanel
                websiteId={websiteId}
                pages={pages}
                setPages={setPages}
                onSelectPage={selectPage}
                activePageId={activePage?.id}
              />
            )}

            {leftPanel === 'blog' && (
              <BlogManagerPanel websiteId={websiteId} />
            )}

            {leftPanel === 'seo' && activePage && (
              <SEOPanel
                activePage={activePage}
                website={website}
                onSaved={(data) => setActivePage(p => ({ ...p, ...data }))}
              />
            )}

            {leftPanel === 'analytics' && (
              <AnalyticsPanel websiteId={websiteId} pages={pages} />
            )}

            {leftPanel === 'leads' && (
              <LeadSettingsPanel
                websiteId={websiteId}
                website={website}
                onSaved={(data) => setWebsite(w => ({ ...w, lead_settings: data }))}
              />
            )}

            {leftPanel === 'schema' && (
              <SchemaGeneratorPanel website={website} pages={pages} />
            )}

            {leftPanel === 'sitemap' && (
              <SitemapPanel website={website} pages={pages} />
            )}

            {leftPanel === 'cities' && (
              <CityPagesPanel
                websiteId={websiteId}
                website={website}
                pages={pages}
                setPages={setPages}
                onSelectPage={selectPage}
              />
            )}

            {leftPanel === 'llms' && (
              <LLMsTxtPanel website={website} pages={pages} />
            )}

            {leftPanel === 'settings' && (
              <div className="overflow-y-auto h-full p-3">
                <DesignPanel
                  design={design}
                  onChange={updateDesign}
                />
              </div>
            )}
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 bg-gray-950 overflow-auto flex justify-center p-4">
          <div
            style={{ width: viewWidths[viewMode], transition: 'width 0.3s ease', minHeight: '100%' }}
            className="bg-white shadow-2xl wb-canvas-root"
          >
            {(() => {
              const css = buildTypographySpacingCss('.wb-canvas-root', design.letterSpacing, design.lineHeight);
              return css ? <style>{css}</style> : null;
            })()}
            {blocks.length === 0 && (
              <div className="h-96 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200">
                <Layout className="w-12 h-12 mb-3 opacity-30" />
                <p className="font-medium text-gray-600">הדף ריק</p>
                <p className="text-sm mt-1">בחר בלוק מהפאנל הימני להוספה</p>
              </div>
            )}

            <DragDropContext onDragEnd={handleDragEnd}>
              <Droppable droppableId="canvas">
                {(provided) => (
                  <div ref={provided.innerRef} {...provided.droppableProps}>
                    {blocks.map((block, index) => {
                      const isHiddenOnCurrent = (block.hide_on || []).includes(viewMode);
                      const nextBlock = blocks[index + 1];
                      const isMergedNavbar = block.type === 'navbar' && block.merge_with_hero && nextBlock;
                      return (
                      <Draggable key={block.id} draggableId={block.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            style={{ ...provided.draggableProps.style, position: 'relative' }}
                            className={`group outline-none ${selectedBlockId === block.id ? 'ring-2 ring-primary ring-inset' : 'hover:ring-1 hover:ring-primary/40 hover:ring-inset'}`}
                            onClick={() => setSelectedBlockId(block.id)}
                          >
                            {/* Block toolbar on hover/select */}
                            <div className={`transition-opacity ${selectedBlockId === block.id || snapshot.isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                              <BlockToolbar
                                onMoveUp={() => moveBlock(block.id, -1)}
                                onMoveDown={() => moveBlock(block.id, 1)}
                                onDelete={() => deleteBlock(block.id)}
                                onEdit={() => setEditingBlock(block)}
                                dragHandleProps={provided.dragHandleProps}
                              />
                            </div>
                            {/* Hidden-on-device overlay */}
                            {isHiddenOnCurrent && (
                              <div className="absolute inset-0 z-10 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center pointer-events-none">
                                <div className="bg-gray-800 text-gray-300 text-xs font-semibold px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-1.5">
                                  <span>👁</span> מוסתר ב-{viewMode === 'desktop' ? 'דסקטופ' : viewMode === 'tablet' ? 'טאבלט' : 'מובייל'}
                                </div>
                              </div>
                            )}
                            <div style={{
                              ...(block.type === 'navbar' ? { outline: '2px dashed rgba(99,102,241,0.6)', outlineOffset: '-2px' } : {}),
                              ...(isMergedNavbar ? { background: 'linear-gradient(135deg, #050818, #1e1b4b)' } : {}),
                            }}>
                              <BlockRenderer block={block} design={design} isEditing={true} />
                            </div>
                            {isMergedNavbar && (
                              <div className="absolute top-2 right-2 z-30 bg-indigo-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg pointer-events-none">
                                ממוזג עם הירו ↓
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
          </div>
        </div>
      </div>

      {/* Block content editor drawer */}
      {editingBlock && (
        <BlockContentEditor
          block={editingBlock}
          onChange={(updated) => { updateBlock(editingBlock.id, updated); setEditingBlock(null); }}
          onClose={() => setEditingBlock(null)}
        />
      )}
    </div>
  );
}
import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Eye, Edit, Globe, Trash2, Palette, Layout, Wand2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PageHeader from '@/components/shared/PageHeader';
import { useToast } from '@/components/ui/use-toast';
import DeleteConfirmDialog from '@/components/shared/DeleteConfirmDialog';
import DesignPanel from '@/components/landing-builder/DesignPanel';
import BlocksPanel from '@/components/landing-builder/BlocksPanel';
import AILandingWizard from '@/components/landing-builder/AILandingWizard';
import MailingListSelector from '@/components/shared/MailingListSelector';

const TEMPLATES = [
  { id: 'vsl', name: 'VSL — וידאו + טופס', desc: 'נגן וידאו מרכזי עם טופס ליד', icon: '🎥' },
  { id: 'hero', name: 'Hero Image', desc: 'תמונה גדולה עם כותרת וטופס צדדי', icon: '🖼️' },
  { id: 'testimonial', name: 'המלצות', desc: 'וידאו המלצה + ציטוט + טופס', icon: '⭐' },
  { id: 'minimal', name: 'מינימלי', desc: 'עיצוב נקי עם CTA בולט', icon: '✨' },
  { id: 'splitscreen', name: 'מסך מפוצל', desc: 'תמונה מצד אחד, טופס מצד שני', icon: '📐' },
  { id: 'countdown', name: 'ספירה לאחור', desc: 'עם טיימר ותחושת דחיפות', icon: '⏰' },
  { id: 'grid', name: 'גריד תכונות', desc: 'רשת יתרונות + טופס תחתון', icon: '🔲' },
  { id: 'social', name: 'הוכחה חברתית', desc: 'מספרים, לוגואים, ו-CTA', icon: '🏆' },
  { id: 'quiz', name: 'שאלון', desc: 'שאלות מובילות לטופס', icon: '❓' },
  { id: 'long', name: 'Long Form', desc: 'דף ארוך עם כל הסיפור', icon: '📄' },
];

const DEFAULT_DESIGN = {
  bgColor: '#1e1b4b',
  bgColor2: '#312e81',
  accentColor: '#6366f1',
  textColor: '#ffffff',
  fontFamily: 'Heebo',
  headingSize: '4xl',
  fontWeight: 'black',
  textAlign: 'center',
  borderRadius: 'xl',
  btnStyle: 'solid',
  customCss: '',
};

const DEFAULT_FORM = {
  name: '',
  slug: '',
  template: 'vsl',
  headline: '',
  subheadline: '',
  cta_text: 'השאר פרטים',
  is_published: false,
  design: DEFAULT_DESIGN,
  blocks: [],
  mailing_list_ids: [],
};

const slugify = (s) => (s || '').toString().trim().toLowerCase()
  .replace(/[\u0590-\u05FF]/g, c => c) // keep Hebrew
  .replace(/\s+/g, '-')
  .replace(/[^\w\u0590-\u05FF-]/g, '');

export default function LandingPages() {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [showAIWizard, setShowAIWizard] = useState(false);
  const [aiSuccess, setAiSuccess] = useState(null);
  const [selectedPage, setSelectedPage] = useState(null);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { toast } = useToast();

  const loadPages = async () => {
    const data = await base44.entities.LandingPage.list('-created_date', 50);
    setPages(data);
    setLoading(false);
  };

  useEffect(() => { loadPages(); }, []);

  const selectTemplate = (template) => {
    setForm(f => ({ ...f, template: template.id }));
    setShowTemplates(false);
  };

  const savePage = async () => {
    if (!form.name.trim()) return;
    const payload = { ...form, slug: slugify(form.slug || form.name) };
    if (selectedPage) {
      await base44.entities.LandingPage.update(selectedPage.id, payload);
      toast({ title: 'דף עודכן בהצלחה' });
    } else {
      await base44.entities.LandingPage.create(payload);
      toast({ title: 'דף נחיתה נוצר!' });
    }
    setShowDialog(false);
    loadPages();
  };

  const togglePublish = async (page) => {
    await base44.entities.LandingPage.update(page.id, { is_published: !page.is_published });
    toast({ title: page.is_published ? 'דף הורד מהאוויר' : 'דף פורסם!' });
    loadPages();
  };

  const deletePage = async (page) => {
    await base44.entities.LandingPage.delete(page.id);
    toast({ title: 'דף נמחק' });
    loadPages();
  };

  const confirmDelete = (page) => setDeleteTarget(page);

  const openNew = (templateId = 'vsl') => {
    setSelectedPage(null);
    setForm({ ...DEFAULT_FORM, template: templateId, design: { ...DEFAULT_DESIGN } });
    setShowDialog(true);
  };

  const openEdit = (page) => {
    setSelectedPage(page);
    setForm({
      name: page.name || '',
      slug: page.slug || '',
      template: page.template || 'vsl',
      headline: page.headline || '',
      subheadline: page.subheadline || '',
      cta_text: page.cta_text || 'השאר פרטים',
      is_published: page.is_published || false,
      design: page.design || { ...DEFAULT_DESIGN },
      blocks: page.blocks || [],
      mailing_list_ids: page.mailing_list_ids || [],
    });
    setShowDialog(true);
  };

  const getTemplate = (id) => TEMPLATES.find(t => t.id === id) || TEMPLATES[0];

  const handleAIComplete = (page) => {
    setShowAIWizard(false);
    setAiSuccess(page);
    loadPages();
  };

  return (
    <div dir="rtl">
      <PageHeader
        title="דפי נחיתה"
        subtitle="בנה ופרסם דפי נחיתה ממירים"
        actions={
          <div className="flex gap-2">
            <Button onClick={() => setShowAIWizard(true)} className="gap-2 text-white" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
              <Sparkles className="w-4 h-4" />
              צור עם AI
            </Button>
            <Button onClick={() => openNew()} variant="outline" className="gap-2">
              <Plus className="w-4 h-4" />
              דף חדש
            </Button>
          </div>
        }
      />

      {/* Templates showcase */}
      <div className="bg-card rounded-2xl border border-border shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-6 mb-6">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">תבניות מוכנות</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {TEMPLATES.map(t => (
            <button
              key={t.id}
              onClick={() => openNew(t.id)}
              className="p-3.5 rounded-2xl border border-border/60 hover:border-primary/50 hover:bg-primary/5 hover:-translate-y-0.5 transition-all duration-300 text-center group shadow-sm hover:shadow-md"
            >
              <div className="text-2xl mb-1.5">{t.icon}</div>
              <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">{t.name}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5 leading-tight">{t.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Pages list */}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[1,2,3].map(i => <div key={i} className="h-40 bg-card rounded-2xl animate-pulse border border-border" />)}
        </div>
      ) : pages.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <Globe className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p className="font-medium">אין דפי נחיתה עדיין</p>
          <p className="text-sm mt-1">בחר תבנית למעלה כדי להתחיל</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {pages.map(page => {
            const template = getTemplate(page.template);
            const design = page.design || {};
            const accent = design.accentColor || '#6366f1';
            return (
              <div key={page.id} className="bg-card rounded-3xl border border-border/60 shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden hover:-translate-y-1 hover:shadow-[0_30px_60px_rgba(0,0,0,0.1)] transition-all duration-300 group">
                {/* Gradient preview */}
                <div
                  className="h-32 flex items-center justify-center text-4xl relative overflow-hidden"
                  style={{ background: design.bgColor2
                    ? `linear-gradient(135deg, ${design.bgColor || '#050818'}, ${design.bgColor2})`
                    : design.bgColor || 'linear-gradient(135deg, #050818, #1e1b4b)'
                  }}
                >
                  <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(circle at 30% 50%, ${accent}33 0%, transparent 60%)` }} />
                  <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                  <span className="relative z-10 drop-shadow-lg">{template.icon}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2.5">
                    <div className="min-w-0 flex-1 ml-3">
                      <h3 className="font-bold text-foreground tracking-tight truncate">{page.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{template.name}</p>
                    </div>
                    <Badge className={page.is_published
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0'
                      : 'bg-slate-50 text-slate-500 border border-slate-200 shrink-0'
                    }>
                      {page.is_published ? '● פעיל' : '○ טיוטה'}
                    </Badge>
                  </div>
                  {page.headline && <p className="text-sm text-muted-foreground truncate mb-3 leading-relaxed">{page.headline}</p>}
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4 bg-muted/40 rounded-xl px-3 py-2">
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{page.views || 0} צפיות</span>
                    <span className="text-border">|</span>
                    <span>{page.conversions || 0} המרות</span>
                    {page.blocks?.length > 0 && (
                      <>
                        <span className="text-border">|</span>
                        <span>{page.blocks.length} בלוקים</span>
                      </>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => window.open(`/landing-page-preview?id=${page.id}`, '_blank')} className="gap-1.5 rounded-xl border-border/60 hover:border-primary/40 transition-all">
                      <Eye className="w-3.5 h-3.5" />
                      תצוגה
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => openEdit(page)} className="gap-1.5 rounded-xl border-border/60 hover:border-primary/40 transition-all">
                      <Edit className="w-3.5 h-3.5" />
                      ערוך
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => togglePublish(page)}
                      className={page.is_published
                        ? 'bg-amber-500 hover:bg-amber-600 text-white gap-1.5 rounded-xl transition-all'
                        : 'gradient-primary text-white gap-1.5 rounded-xl transition-all'
                      }
                    >
                      <Globe className="w-3.5 h-3.5" />
                      {page.is_published ? 'הורד' : 'פרסם'}
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => confirmDelete(page)} className="text-muted-foreground hover:text-red-500 hover:bg-red-50 mr-auto rounded-xl transition-all">
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <DeleteConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deletePage(deleteTarget)}
        itemName={deleteTarget?.name || ''}
        itemType="דף הנחיתה"
      />

      {/* Main editor dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0 overflow-hidden" dir="rtl">
          <DialogHeader className="px-6 py-4 border-b border-border shrink-0">
            <DialogTitle className="text-lg">{selectedPage ? 'עריכת דף נחיתה' : 'דף נחיתה חדש'}</DialogTitle>
          </DialogHeader>

          <div className="flex flex-1 overflow-hidden">
            {/* Left panel — content */}
            <div className="w-80 border-l border-border flex flex-col overflow-hidden shrink-0">
              <Tabs defaultValue="content" className="flex flex-col flex-1 overflow-hidden">
                <TabsList className="mx-4 mt-3 mb-2 shrink-0 grid grid-cols-3 h-8">
                  <TabsTrigger value="content" className="text-xs gap-1"><Wand2 className="w-3 h-3" />תוכן</TabsTrigger>
                  <TabsTrigger value="design" className="text-xs gap-1"><Palette className="w-3 h-3" />עיצוב</TabsTrigger>
                  <TabsTrigger value="blocks" className="text-xs gap-1"><Layout className="w-3 h-3" />בלוקים</TabsTrigger>
                </TabsList>

                <TabsContent value="content" className="flex-1 overflow-y-auto px-4 pb-4 mt-0 space-y-3">
                  <div>
                    <Label className="text-xs text-muted-foreground">שם הדף *</Label>
                    <Input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="שם לזיהוי פנימי" className="mt-1 h-8 text-sm" />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">נתיב URL (slug)</Label>
                    <Input
                      value={form.slug}
                      onChange={e => setForm({...form, slug: e.target.value})}
                      placeholder={slugify(form.name) || 'my-page'}
                      className="mt-1 h-8 text-sm"
                      dir="ltr"
                    />
                    <p className="text-[10px] text-muted-foreground mt-1">
                      הדף יהיה זמין בכתובת: <span className="font-mono">/{form.slug || slugify(form.name) || 'my-page'}</span>
                    </p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">תבנית</Label>
                    <div className="mt-1 p-2.5 bg-muted rounded-xl flex items-center justify-between cursor-pointer hover:bg-muted/80 text-sm" onClick={() => setShowTemplates(true)}>
                      <span>{getTemplate(form.template).icon} {getTemplate(form.template).name}</span>
                      <span className="text-xs text-muted-foreground">שנה</span>
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">כותרת ראשית</Label>
                    <Input value={form.headline} onChange={e => setForm({...form, headline: e.target.value})} placeholder="הכותרת שתופיע בדף" className="mt-1 h-8 text-sm" />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">כותרת משנה</Label>
                    <Textarea value={form.subheadline} onChange={e => setForm({...form, subheadline: e.target.value})} placeholder="תיאור קצר..." className="mt-1 text-sm" rows={3} />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">טקסט כפתור CTA</Label>
                    <Input value={form.cta_text} onChange={e => setForm({...form, cta_text: e.target.value})} className="mt-1 h-8 text-sm" />
                  </div>

                  <div className="pt-3 border-t border-border">
                    <MailingListSelector
                      value={form.mailing_list_ids || []}
                      onChange={(ids) => setForm(f => ({ ...f, mailing_list_ids: ids }))}
                      label="שיוך לידים מהטופס לרשימות"
                      helpText="כל מי שישאיר פרטים בטופס ישוייך אוטומטית לרשימות שתבחר"
                    />
                  </div>
                </TabsContent>

                <TabsContent value="design" className="flex-1 overflow-y-auto px-4 pb-4 mt-0">
                  <DesignPanel
                    design={form.design || DEFAULT_DESIGN}
                    onChange={design => setForm(f => ({ ...f, design }))}
                  />
                </TabsContent>

                <TabsContent value="blocks" className="flex-1 overflow-y-auto px-4 pb-4 mt-0">
                  <BlocksPanel
                    blocks={form.blocks || []}
                    onChange={blocks => setForm(f => ({ ...f, blocks }))}
                  />
                </TabsContent>
              </Tabs>
            </div>

            {/* Right — live preview */}
            <div className="flex-1 overflow-hidden flex flex-col">
              <div className="bg-muted/50 text-xs text-muted-foreground px-4 py-2 border-b border-border flex items-center gap-2 shrink-0">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                תצוגה מקדימה חיה
              </div>
              <div className="flex-1 overflow-auto">
                <LivePreview form={form} />
              </div>
            </div>
          </div>

          <div className="border-t border-border px-6 py-3 flex gap-3 shrink-0 bg-card">
            <Button onClick={savePage} className="gradient-primary text-white px-8">שמור דף</Button>
            <Button variant="outline" onClick={() => setShowDialog(false)}>ביטול</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* AI Wizard */}
      {showAIWizard && (
        <AILandingWizard
          onComplete={handleAIComplete}
          onClose={() => setShowAIWizard(false)}
        />
      )}

      {/* AI Success modal */}
      {aiSuccess && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" dir="rtl">
          <div className="bg-card rounded-3xl shadow-2xl w-full max-w-md p-8 text-center animate-scale-in">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">הדף מוכן! 🎉</h3>
            <p className="text-muted-foreground mb-2 font-medium">{aiSuccess.name}</p>
            {aiSuccess.headline && (
              <p className="text-sm text-muted-foreground bg-muted rounded-xl px-4 py-2 mb-6 leading-relaxed">"{aiSuccess.headline}"</p>
            )}
            <div className="flex gap-3">
              <Button
                className="flex-1 gap-2"
                onClick={() => { window.open(`/landing-page-preview?id=${aiSuccess.id}`, '_blank'); setAiSuccess(null); }}
              >
                <Eye className="w-4 h-4" />
                צפה בדף
              </Button>
              <Button
                variant="outline"
                className="flex-1 gap-2"
                onClick={() => { openEdit(aiSuccess); setAiSuccess(null); }}
              >
                <Edit className="w-4 h-4" />
                ערוך
              </Button>
            </div>
            <button onClick={() => setAiSuccess(null)} className="mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors">
              סגור
            </button>
          </div>
        </div>
      )}

      {/* Template picker */}
      <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
        <DialogContent className="max-w-2xl" dir="rtl">
          <DialogHeader><DialogTitle>בחר תבנית</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
            {TEMPLATES.map(t => (
              <button
                key={t.id}
                onClick={() => selectTemplate(t)}
                className={`p-4 rounded-xl border-2 text-right transition-all ${form.template === t.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}`}
              >
                <div className="text-3xl mb-2">{t.icon}</div>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{t.desc}</p>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Inline live preview component
function LivePreview({ form }) {
  const design = form.design || {};
  const bg = design.bgColor2
    ? `linear-gradient(135deg, ${design.bgColor || '#1e1b4b'}, ${design.bgColor2})`
    : design.bgColor || '#1e1b4b';
  const accent = design.accentColor || '#6366f1';
  const textColor = design.textColor || '#ffffff';
  const font = design.fontFamily || 'Heebo';
  const headingSizeMap = { '2xl': '1.5rem', '3xl': '1.875rem', '4xl': '2.25rem', '5xl': '3rem', '6xl': '3.75rem' };
  const headingSize = headingSizeMap[design.headingSize || '4xl'];
  const fontWeightMap = { normal: 400, semibold: 600, bold: 700, black: 900 };
  const fontWeight = fontWeightMap[design.fontWeight || 'black'];
  const align = design.textAlign || 'center';

  const btnStyle = design.btnStyle || 'solid';
  const radius = design.borderRadius || 'xl';
  const radiusMap = { none: '0', md: '8px', xl: '12px', '2xl': '16px', '3xl': '24px' };
  const btnRadius = radiusMap[radius] || '12px';

  const btnCss = btnStyle === 'outline'
    ? { background: 'transparent', border: `2px solid ${accent}`, color: accent }
    : btnStyle === 'gradient'
    ? { background: `linear-gradient(135deg, ${accent}, ${design.bgColor || '#1e1b4b'})`, border: 'none', color: '#fff' }
    : { background: accent, border: 'none', color: '#fff' };

  const iconMap = { check: '✅', star: '⭐', arrow: '➡️', fire: '🔥', diamond: '💎' };

  return (
    <div
      className="min-h-full lp-wrapper"
      style={{ background: bg, fontFamily: `'${font}', sans-serif`, color: textColor, direction: 'rtl' }}
    >
      {design.customCss && <style>{design.customCss}</style>}

      <div className="p-8 max-w-2xl mx-auto" style={{ textAlign: align }}>
        {design.logoUrl && (
          <div style={{ marginBottom: '1.5rem', textAlign: design.logoAlign || 'center' }}>
            <img src={design.logoUrl} alt="לוגו" style={{ height: '60px', maxWidth: '200px', objectFit: 'contain', display: 'inline-block' }} />
          </div>
        )}
        {form.headline && (
          <h1 style={{ fontSize: headingSize, fontWeight, color: textColor, marginBottom: '1rem', lineHeight: 1.2 }}>
            {form.headline}
          </h1>
        )}
        {form.subheadline && (
          <p style={{ color: textColor + 'cc', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            {form.subheadline}
          </p>
        )}

        {/* Blocks */}
        {(form.blocks || []).map((block) => (
          <div key={block.id} style={{ marginBottom: '1.5rem', textAlign: 'right' }}>
            {block.type === 'text' && (
              <div>
                {block.title && <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: accent, marginBottom: '0.5rem' }}>{block.title}</h3>}
                <p style={{ color: textColor + 'cc', lineHeight: 1.7 }}>{block.content}</p>
              </div>
            )}
            {block.type === 'bullet' && (
              <div>
                {block.title && <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>{block.title}</h3>}
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {(block.items || '').split('\n').filter(Boolean).map((item, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontSize: '1rem' }}>
                      <span>{iconMap[block.icon || 'check']}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {block.type === 'testimonial' && (
              <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: btnRadius, padding: '1.25rem', borderRight: `4px solid ${accent}` }}>
                <p style={{ fontSize: '1rem', fontStyle: 'italic', marginBottom: '0.75rem', color: textColor }}>"{block.content}"</p>
                <p style={{ fontSize: '0.875rem', fontWeight: 700, color: accent }}>{block.author}</p>
                {block.role && <p style={{ fontSize: '0.75rem', color: textColor + '99' }}>{block.role}</p>}
                <div style={{ marginTop: '0.5rem' }}>{'⭐'.repeat(block.stars || 5)}</div>
              </div>
            )}
            {block.type === 'image' && block.src && (
              <div>
                <img src={block.src} alt={block.caption || ''} style={{ width: '100%', borderRadius: btnRadius, maxHeight: '300px', objectFit: 'cover' }} />
                {block.caption && <p style={{ fontSize: '0.8rem', color: textColor + '99', marginTop: '0.5rem' }}>{block.caption}</p>}
              </div>
            )}
            {block.type === 'video' && block.src && (
              <div style={{ borderRadius: btnRadius, overflow: 'hidden', aspectRatio: '16/9' }}>
                <iframe src={block.src} width="100%" height="100%" frameBorder="0" allowFullScreen style={{ display: 'block' }} />
              </div>
            )}
            {block.type === 'code' && block.content && (
              <div dangerouslySetInnerHTML={{ __html: block.content }} />
            )}
          </div>
        ))}

        {/* Lead form preview */}
        <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', borderRadius: btnRadius, padding: '1.5rem', marginTop: '1rem' }}>
          <p style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '1rem' }}>השאר פרטים ונחזור אליך</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {['שם מלא *', 'טלפון *', 'אימייל (אופציונלי)'].map(ph => (
              <div key={ph} style={{ background: 'rgba(255,255,255,0.85)', borderRadius: '8px', padding: '0.75rem 1rem', fontSize: '0.875rem', color: '#6b7280' }}>{ph}</div>
            ))}
            <button style={{ ...btnCss, borderRadius: btnRadius, padding: '0.875rem', fontSize: '1rem', fontWeight: 700, cursor: 'default', fontFamily: `'${font}', sans-serif` }}>
              {form.cta_text || 'השאר פרטים'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
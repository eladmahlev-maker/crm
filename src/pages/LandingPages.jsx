import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Eye, Edit, Globe, Copy, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import PageHeader from '@/components/shared/PageHeader';
import { useToast } from '@/components/ui/use-toast';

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

export default function LandingPages() {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [selectedPage, setSelectedPage] = useState(null);
  const [form, setForm] = useState({ name: '', template: 'vsl', headline: '', subheadline: '', cta_text: 'השאר פרטים', is_published: false });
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
    if (selectedPage) {
      await base44.entities.LandingPage.update(selectedPage.id, form);
      toast({ title: 'דף עודכן' });
    } else {
      await base44.entities.LandingPage.create(form);
      toast({ title: 'דף נחיתה נוצר' });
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

  const openNew = () => {
    setSelectedPage(null);
    setForm({ name: '', template: 'vsl', headline: '', subheadline: '', cta_text: 'השאר פרטים', is_published: false });
    setShowDialog(true);
  };

  const openEdit = (page) => {
    setSelectedPage(page);
    setForm({ name: page.name, template: page.template || 'vsl', headline: page.headline || '', subheadline: page.subheadline || '', cta_text: page.cta_text || 'השאר פרטים', is_published: page.is_published || false });
    setShowDialog(true);
  };

  const getTemplate = (id) => TEMPLATES.find(t => t.id === id) || TEMPLATES[0];

  return (
    <div dir="rtl">
      <PageHeader
        title="דפי נחיתה"
        subtitle="בנה ופרסם דפי נחיתה ממירים"
        actions={
          <Button onClick={openNew} className="gap-2 gradient-primary text-white">
            <Plus className="w-4 h-4" />
            דף חדש
          </Button>
        }
      />

      {/* Templates showcase */}
      <div className="bg-card rounded-2xl border border-border shadow-sm p-5 mb-6">
        <h3 className="font-bold text-foreground mb-4">תבניות מוכנות</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {TEMPLATES.map(t => (
            <button
              key={t.id}
              onClick={() => { setShowTemplates(false); setSelectedPage(null); setForm({ name: '', template: t.id, headline: '', subheadline: '', cta_text: 'השאר פרטים', is_published: false }); setShowDialog(true); }}
              className="p-3 rounded-xl border-2 border-border hover:border-primary hover:bg-primary/5 transition-all text-center group"
            >
              <div className="text-2xl mb-1">{t.icon}</div>
              <p className="text-xs font-semibold text-foreground group-hover:text-primary">{t.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5 leading-tight">{t.desc}</p>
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {pages.map(page => {
            const template = getTemplate(page.template);
            return (
              <div key={page.id} className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden hover:shadow-md transition-all">
                <div className="h-28 bg-gradient-to-br from-primary/10 to-purple-500/10 flex items-center justify-center text-4xl">
                  {template.icon}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-foreground">{page.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{template.name}</p>
                    </div>
                    <Badge className={page.is_published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}>
                      {page.is_published ? 'פעיל' : 'טיוטה'}
                    </Badge>
                  </div>
                  {page.headline && <p className="text-sm text-muted-foreground truncate mb-3">{page.headline}</p>}
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                    <Eye className="w-3.5 h-3.5" />
                    <span>{page.views || 0} צפיות</span>
                    <span>•</span>
                    <span>{page.conversions || 0} המרות</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => window.open(`/landing-page-preview?id=${page.id}`, '_blank')} className="gap-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      תצוגה
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => openEdit(page)} className="gap-1.5">
                      <Edit className="w-3.5 h-3.5" />
                      ערוך
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => togglePublish(page)}
                      className={page.is_published ? 'bg-yellow-500 hover:bg-yellow-600 text-white gap-1.5' : 'gradient-primary text-white gap-1.5'}
                    >
                      <Globe className="w-3.5 h-3.5" />
                      {page.is_published ? 'הורד' : 'פרסם'}
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => deletePage(page)} className="text-red-500 hover:text-red-600 hover:bg-red-50 mr-auto">
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-lg" dir="rtl">
          <DialogHeader>
            <DialogTitle>{selectedPage ? 'עריכת דף נחיתה' : 'דף נחיתה חדש'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <Label>שם הדף *</Label>
              <Input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="שם לזיהוי פנימי" className="mt-1" />
            </div>
            <div>
              <Label>תבנית</Label>
              <div className="mt-1 p-3 bg-muted rounded-xl flex items-center justify-between cursor-pointer hover:bg-muted/80" onClick={() => setShowTemplates(true)}>
                <span className="text-sm">{getTemplate(form.template).icon} {getTemplate(form.template).name}</span>
                <span className="text-xs text-muted-foreground">שנה תבנית</span>
              </div>
            </div>
            <div>
              <Label>כותרת ראשית</Label>
              <Input value={form.headline} onChange={e => setForm({...form, headline: e.target.value})} placeholder="הכותרת שתופיע בדף" className="mt-1" />
            </div>
            <div>
              <Label>כותרת משנה</Label>
              <Textarea value={form.subheadline} onChange={e => setForm({...form, subheadline: e.target.value})} placeholder="תיאור קצר..." className="mt-1" rows={2} />
            </div>
            <div>
              <Label>טקסט כפתור CTA</Label>
              <Input value={form.cta_text} onChange={e => setForm({...form, cta_text: e.target.value})} className="mt-1" />
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={savePage} className="flex-1 gradient-primary text-white">שמור</Button>
              <Button variant="outline" onClick={() => setShowDialog(false)}>ביטול</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Template picker overlay */}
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
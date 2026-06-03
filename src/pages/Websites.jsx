import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Globe, Edit, Eye, Trash2, Layout, Sparkles, FileText, BookOpen, Link } from 'lucide-react';
import DomainManager from '@/components/shared/DomainManager';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import PageHeader from '@/components/shared/PageHeader';
import DeleteConfirmDialog from '@/components/shared/DeleteConfirmDialog';

const SITE_TYPES = [
  { id: 'landing', label: 'דף נחיתה', icon: '🎯', desc: 'דף אחד ממיר עם טופס ליד' },
  { id: 'website', label: 'אתר תדמית', icon: '🌐', desc: 'מספר עמודים עם ניווט מלא' },
  { id: 'blog', label: 'בלוג', icon: '📝', desc: 'אתר תוכן עם מאמרים ופוסטים' },
];

const DEFAULT_DESIGN = {
  bgColor: '#050818', bgColor2: '#1e1b4b', accentColor: '#6366f1',
  textColor: '#ffffff', lightBg: '#f8fafc', darkText: '#0f172a',
  fontFamily: 'Heebo', headingSize: '6xl', fontWeight: 'black',
  borderRadius: '2xl', btnStyle: 'gradient',
};

export default function Websites() {
  const [websites, setWebsites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ name: '', type: 'website', domain: '' });
  const [domainFor, setDomainFor] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { toast } = useToast();

  const load = async () => {
    const data = await base44.entities.Website.list('-created_date', 50);
    setWebsites(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const createWebsite = async () => {
    if (!form.name.trim()) return;
    setCreating(true);
    const site = await base44.entities.Website.create({
      name: form.name,
      type: form.type,
      domain: form.domain,
      global_design: DEFAULT_DESIGN,
      is_published: false,
      views: 0,
    });

    // Create default pages based on type
    const defaultPages = form.type === 'landing'
      ? [{ title: 'דף ראשי', slug: '', page_type: 'home', order: 0 }]
      : form.type === 'blog'
      ? [
          { title: 'ראשי', slug: '', page_type: 'home', order: 0 },
          { title: 'בלוג', slug: 'blog', page_type: 'blog_index', order: 1 },
          { title: 'צור קשר', slug: 'contact', page_type: 'contact', order: 2 },
        ]
      : [
          { title: 'ראשי', slug: '', page_type: 'home', order: 0 },
          { title: 'אודות', slug: 'about', page_type: 'about', order: 1 },
          { title: 'שירותים', slug: 'services', page_type: 'custom', order: 2 },
          { title: 'צור קשר', slug: 'contact', page_type: 'contact', order: 3 },
        ];

    await Promise.all(defaultPages.map(p =>
      base44.entities.Page.create({ ...p, website_id: site.id, blocks: [], is_published: false, show_in_nav: true })
    ));

    toast({ title: `האתר "${form.name}" נוצר בהצלחה!` });
    setCreating(false);
    setShowCreate(false);
    setForm({ name: '', type: 'website', domain: '' });
    window.location.href = `/website-builder?id=${site.id}`;
  };

  const deleteWebsite = async (site) => {
    await base44.entities.Website.delete(site.id);
    toast({ title: 'האתר נמחק' });
    load();
  };

  const confirmDelete = (site) => setDeleteTarget(site);

  const typeLabels = { landing: 'דף נחיתה', website: 'אתר תדמית', blog: 'בלוג' };
  const typeIcons = { landing: '🎯', website: '🌐', blog: '📝' };

  return (
    <div dir="rtl">
      <PageHeader
        title="האתרים שלי"
        subtitle="בנה ונהל אתרים ודפי נחיתה מקצועיים"
        actions={
          <div className="flex gap-2">
            <Button onClick={() => window.location.href = '/wireframe-wizard'} variant="outline" className="gap-2 border-violet-300 text-violet-700 hover:bg-violet-50">
              <Sparkles className="w-4 h-4" />
              וויזרד AI
            </Button>
            <Button onClick={() => setShowCreate(true)} className="gap-2" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}>
              <Plus className="w-4 h-4" />
              אתר חדש
            </Button>
          </div>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'סה"כ אתרים', value: websites.length, icon: Globe, color: 'text-primary' },
          { label: 'פורסמו', value: websites.filter(w => w.is_published).length, icon: Eye, color: 'text-emerald-600' },
          { label: 'צפיות', value: websites.reduce((s, w) => s + (w.views || 0), 0).toLocaleString(), icon: Layout, color: 'text-violet-600' },
        ].map((s, i) => (
          <div key={i} className="bg-card rounded-2xl border border-border shadow-card p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center`}>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <div>
              <div className="text-xl font-bold text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Sites grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map(i => <div key={i} className="h-52 bg-card rounded-2xl animate-pulse border border-border" />)}
        </div>
      ) : websites.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground bg-card rounded-3xl border border-border">
          <Globe className="w-14 h-14 mx-auto mb-4 opacity-20" />
          <p className="font-semibold text-lg text-foreground">עדיין אין אתרים</p>
          <p className="text-sm mt-1 mb-6">צור את האתר הראשון שלך עכשיו</p>
          <Button onClick={() => setShowCreate(true)} className="gap-2" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}>
            <Plus className="w-4 h-4" /> צור אתר חדש
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {websites.map(site => {
            const d = site.global_design || DEFAULT_DESIGN;
            return (
              <div key={site.id} className="bg-card rounded-3xl border border-border/60 shadow-card overflow-hidden hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300 group">
                {/* Preview */}
                <div className="h-36 relative overflow-hidden" style={{ background: d.bgColor2 ? `linear-gradient(135deg, ${d.bgColor}, ${d.bgColor2})` : d.bgColor || '#050818' }}>
                  <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(circle at 30% 50%, ${d.accentColor || '#6366f1'}30 0%, transparent 60%)` }} />
                  <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
                  <div className="absolute inset-0 flex items-center justify-center text-5xl">
                    {typeIcons[site.type] || '🌐'}
                  </div>
                  <Badge className={`absolute top-3 right-3 text-xs ${site.is_published ? 'bg-emerald-500/90 text-white' : 'bg-black/40 text-white/70'}`}>
                    {site.is_published ? '● פעיל' : '○ טיוטה'}
                  </Badge>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-foreground tracking-tight">{site.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{typeLabels[site.type] || 'אתר'}</p>
                    </div>
                    <div className="text-xl">{typeIcons[site.type]}</div>
                  </div>
                  <div className="flex gap-2 mt-3 flex-wrap">
                    <Button size="sm" onClick={() => window.location.href = `/website-builder?id=${site.id}`} className="gap-1.5 flex-1 text-xs h-8" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}>
                      <Edit className="w-3.5 h-3.5" />
                      ערוך
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => window.open(`/website-preview?id=${site.id}`, '_blank')} className="gap-1.5 text-xs h-8">
                      <Eye className="w-3.5 h-3.5" />
                      תצוגה
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setDomainFor(site)} className="gap-1.5 text-xs h-8" title="חיבור דומיין">
                      <Link className="w-3.5 h-3.5" />
                      דומיין
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => confirmDelete(site)} className="text-muted-foreground hover:text-red-500 h-8 w-8 p-0">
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
        onConfirm={() => deleteWebsite(deleteTarget)}
        itemName={deleteTarget?.name || ''}
        itemType="האתר"
      />

      {/* Domain Dialog */}
      <Dialog open={!!domainFor} onOpenChange={() => setDomainFor(null)}>
        <DialogContent className="max-w-lg" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold">חיבור דומיין — {domainFor?.name}</DialogTitle>
          </DialogHeader>
          {domainFor && (
            <DomainManager
              entityName="Website"
              entityId={domainFor.id}
              currentDomain={domainFor.custom_domain}
              onSaved={(d) => {
                setWebsites(ws => ws.map(w => w.id === domainFor.id ? { ...w, custom_domain: d } : w));
                setDomainFor(prev => ({ ...prev, custom_domain: d }));
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Create Dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="max-w-lg" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">יצירת אתר חדש</DialogTitle>
          </DialogHeader>
          <div className="space-y-5 mt-2">
            <div>
              <Label className="text-sm font-semibold mb-2 block">סוג האתר</Label>
              <div className="grid grid-cols-3 gap-3">
                {SITE_TYPES.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setForm(f => ({ ...f, type: t.id }))}
                    className={`p-3 rounded-2xl border-2 text-center transition-all ${form.type === t.id ? 'border-primary bg-primary/8 shadow-glow-sm' : 'border-border hover:border-primary/40'}`}
                  >
                    <div className="text-2xl mb-1">{t.icon}</div>
                    <div className="text-xs font-bold text-foreground">{t.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5 leading-tight">{t.desc}</div>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Label className="text-sm font-semibold mb-1.5 block">שם האתר *</Label>
              <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="לדוגמה: האתר שלי" />
            </div>
            <div>
              <Label className="text-sm font-semibold mb-1.5 block">דומיין (אופציונלי)</Label>
              <Input value={form.domain} onChange={e => setForm(f => ({ ...f, domain: e.target.value }))} placeholder="mysite.com" dir="ltr" />
            </div>
            <div className="flex gap-3 pt-1">
              <Button onClick={createWebsite} disabled={creating || !form.name.trim()} className="flex-1 gap-2" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}>
                {creating ? 'יוצר...' : <><Sparkles className="w-4 h-4" /> צור אתר</>}
              </Button>
              <Button variant="outline" onClick={() => setShowCreate(false)}>ביטול</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
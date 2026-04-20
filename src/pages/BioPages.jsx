import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Edit, Eye, Trash2, Link, Globe, Users, MousePointer, Sparkles, Copy, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/components/ui/use-toast';
import DeleteConfirmDialog from '@/components/shared/DeleteConfirmDialog';
import { BIO_TEMPLATES } from '@/components/bio/BioTemplates';

const PLATFORM_DOMAIN = 'wiserpage.com';

export default function BioPages() {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ display_name: '', username: '', bio: '' });
  const [selectedTemplate, setSelectedTemplate] = useState('blank');
  const [copiedId, setCopiedId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { toast } = useToast();

  const load = async () => {
    const data = await base44.entities.BioPage.list('-created_date', 50);
    setPages(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const createPage = async () => {
    if (!form.display_name.trim() || !form.username.trim()) return;
    setCreating(true);
    const slug = form.username.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const tmpl = BIO_TEMPLATES.find(t => t.id === selectedTemplate) || BIO_TEMPLATES[0];
    const page = await base44.entities.BioPage.create({
      display_name: form.display_name,
      username: slug,
      bio: form.bio,
      blocks: tmpl.blocks,
      design: tmpl.design,
      is_published: false,
      use_platform_domain: true,
      views: 0,
      total_clicks: 0,
    });
    setCreating(false);
    setShowCreate(false);
    setForm({ display_name: '', username: '', bio: '' });
    toast({ title: 'הדף נוצר! עובר לעריכה...' });
    window.location.href = `/bio-builder?id=${page.id}`;
  };

  const deletePage = async (page) => {
    await base44.entities.BioPage.delete(page.id);
    toast({ title: 'הדף נמחק' });
    load();
  };

  const copyLink = (page) => {
    const url = page.custom_domain
      ? `https://${page.custom_domain}`
      : `https://${PLATFORM_DOMAIN}/${page.username}`;
    navigator.clipboard.writeText(url);
    setCopiedId(page.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getUrl = (page) =>
    page.custom_domain
      ? `https://${page.custom_domain}`
      : `${PLATFORM_DOMAIN}/${page.username}`;

  const totalViews = pages.reduce((s, p) => s + (p.views || 0), 0);
  const totalClicks = pages.reduce((s, p) => s + (p.total_clicks || 0), 0);

  return (
    <div className="p-6 max-w-6xl mx-auto" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">דפי ביו</h1>
          <p className="text-muted-foreground text-sm mt-1">צור דף ביו מרהיב עם כל הקישורים שלך במקום אחד</p>
        </div>
        <Button onClick={() => setShowCreate(true)} className="gap-2" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
          <Plus className="w-4 h-4" /> דף ביו חדש
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'דפים פעילים', value: pages.filter(p => p.is_published).length, icon: Globe, color: 'text-green-500' },
          { label: 'סה"כ צפיות', value: totalViews.toLocaleString(), icon: Users, color: 'text-indigo-500' },
          { label: 'סה"כ קליקים', value: totalClicks.toLocaleString(), icon: MousePointer, color: 'text-purple-500' },
        ].map(s => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-5 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-muted flex items-center justify-center ${s.color}`}>
              <s.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Pages grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map(i => <div key={i} className="h-56 bg-card rounded-2xl animate-pulse border border-border" />)}
        </div>
      ) : pages.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-border rounded-2xl">
          <div className="text-6xl mb-4">🔗</div>
          <p className="text-lg font-semibold text-foreground mb-1">אין דפי ביו עדיין</p>
          <p className="text-sm text-muted-foreground mb-6">צור את הדף הראשון שלך תוך דקות</p>
          <Button onClick={() => setShowCreate(true)} style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }} className="gap-2">
            <Plus className="w-4 h-4" /> צור דף ביו
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pages.map(page => {
            const d = page.design || {};
            return (
              <div key={page.id} className="bg-card border border-border rounded-2xl overflow-hidden group hover:shadow-card-hover transition-all">
                {/* Preview header */}
                <div className="h-32 relative flex flex-col items-center justify-center gap-2 p-4" style={{ background: d.bgGradient || d.bgColor || '#0f172a' }}>
                  {page.avatar_url ? (
                    <img src={page.avatar_url} alt="" className="w-14 h-14 rounded-full object-cover border-2 border-white/20" />
                  ) : (
                    <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold text-white border-2 border-white/20"
                      style={{ background: d.accentColor || '#6366f1' }}>
                      {page.display_name?.[0]?.toUpperCase() || '?'}
                    </div>
                  )}
                  <p className="text-white font-bold text-sm">{page.display_name}</p>
                  <span className={`absolute top-3 left-3 px-2 py-0.5 rounded-full text-[10px] font-semibold ${page.is_published ? 'bg-green-500/20 text-green-300 border border-green-500/30' : 'bg-white/10 text-white/50 border border-white/20'}`}>
                    {page.is_published ? '● פעיל' : '○ טיוטה'}
                  </span>
                </div>

                <div className="p-4">
                  {/* URL */}
                  <div className="flex items-center gap-2 mb-3 bg-muted/50 rounded-xl px-3 py-1.5">
                    <Globe className="w-3 h-3 text-muted-foreground shrink-0" />
                    <span className="text-xs text-muted-foreground truncate flex-1 font-mono">{getUrl(page)}</span>
                    <button onClick={() => copyLink(page)} className="text-muted-foreground hover:text-primary transition-colors">
                      {copiedId === page.id ? <CheckCircle className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Stats */}
                  <div className="flex gap-3 text-xs text-muted-foreground mb-4">
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" />{page.views || 0} צפיות</span>
                    <span className="flex items-center gap-1"><MousePointer className="w-3 h-3" />{page.total_clicks || 0} קליקים</span>
                    <span className="flex items-center gap-1"><Link className="w-3 h-3" />{(page.blocks || []).length} בלוקים</span>
                  </div>

                  <div className="flex gap-1.5">
                    <Button size="sm" onClick={() => window.location.href = `/bio-builder?id=${page.id}`} className="flex-1 h-7 text-xs gap-1" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                      <Edit className="w-3 h-3" /> ערוך
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => window.open(`/bio/${page.username}`, '_blank')} className="h-7 text-xs px-2">
                      <Eye className="w-3.5 h-3.5" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setDeleteTarget(page)} className="h-7 text-xs px-2 text-red-500 hover:text-red-400">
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
        itemName={deleteTarget?.display_name || ''}
        itemType="דף הביו"
      />

      {/* Create Dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">דף ביו חדש</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            {/* Template picker */}
            <div>
              <Label className="text-sm font-semibold mb-2 block">בחר תבנית</Label>
              <div className="grid grid-cols-3 gap-2">
                {BIO_TEMPLATES.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTemplate(t.id)}
                    className={`p-3 rounded-2xl border-2 text-center transition-all hover:-translate-y-0.5 ${selectedTemplate === t.id ? 'border-primary bg-primary/8 shadow-glow-sm' : 'border-border hover:border-primary/40'}`}
                  >
                    <div className="text-2xl mb-1">{t.emoji}</div>
                    <div className="text-xs font-bold text-foreground leading-tight">{t.name}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5 leading-tight">{t.desc}</div>
                    {/* Mini color preview */}
                    <div className="mt-2 h-2 rounded-full mx-auto w-8" style={{ background: BIO_TEMPLATES.find(x=>x.id===t.id)?.design?.accentColor || '#6366f1' }} />
                  </button>
                ))}
              </div>
            </div>

            <div className="h-px bg-border" />

            <div>
              <Label className="text-sm font-semibold mb-1.5 block">שם תצוגה *</Label>
              <Input
                value={form.display_name}
                onChange={e => {
                  const name = e.target.value;
                  const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
                  setForm(f => ({ ...f, display_name: name, username: slug }));
                }}
                placeholder="לדוגמה: אלעד כהן | קואץ׳ עסקי"
              />
            </div>
            <div>
              <Label className="text-sm font-semibold mb-1.5 block">שם משתמש (URL)</Label>
              <div className="flex items-center gap-0 border border-border rounded-xl overflow-hidden">
                <span className="bg-muted px-3 py-2 text-sm text-muted-foreground border-l border-border shrink-0">{PLATFORM_DOMAIN}/</span>
                <Input
                  value={form.username}
                  onChange={e => setForm(f => ({ ...f, username: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') }))}
                  placeholder="elad"
                  className="border-0 rounded-none focus-visible:ring-0"
                  dir="ltr"
                />
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">ניתן לשנות לדומיין מותאם אישית בהמשך</p>
            </div>
            <div>
              <Label className="text-sm font-semibold mb-1.5 block">תיאור קצר</Label>
              <Input value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} placeholder="קואץ׳ עסקי | יזם | מרצה" />
            </div>
            <div className="flex gap-3 pt-1">
              <Button onClick={createPage} disabled={creating || !form.display_name.trim() || !form.username.trim()} className="flex-1 gap-2" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                {creating ? 'יוצר...' : <><Sparkles className="w-4 h-4" /> צור דף</>}
              </Button>
              <Button variant="outline" onClick={() => setShowCreate(false)}>ביטול</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
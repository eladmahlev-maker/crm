import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { ChevronLeft, Save, Eye, EyeOff, Plus, Sparkles, Globe, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import BioBlocksPanel from '@/components/bio/BioBlocksPanel';
import BioDesignPanel from '@/components/bio/BioDesignPanel';
import BioPreview from '@/components/bio/BioPreview';
import BioDomainPanel from '@/components/bio/BioDomainPanel';
import AIBioWizard from '@/components/bio/AIBioWizard';

const TABS = [
  { id: 'blocks', label: 'בלוקים', icon: Plus },
  { id: 'design', label: 'עיצוב', icon: Palette },
  { id: 'domain', label: 'דומיין', icon: Globe },
];

export default function BioBuilder() {
  const [page, setPage] = useState(null);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('blocks');
  const [showAI, setShowAI] = useState(false);
  const { toast } = useToast();

  const urlParams = new URLSearchParams(window.location.search);
  const pageId = urlParams.get('id');

  useEffect(() => {
    if (!pageId) return;
    base44.entities.BioPage.filter({ id: pageId }).then(data => {
      if (data[0]) setPage(data[0]);
    });
  }, [pageId]);

  const save = async () => {
    if (!page) return;
    setSaving(true);
    await base44.entities.BioPage.update(page.id, page);
    setSaving(false);
    toast({ title: 'הדף נשמר!' });
  };

  const togglePublish = async () => {
    const updated = { ...page, is_published: !page.is_published };
    setPage(updated);
    await base44.entities.BioPage.update(page.id, { is_published: updated.is_published });
    toast({ title: updated.is_published ? 'הדף פורסם!' : 'הדף הוחזר לטיוטה' });
  };

  if (!page) {
    return <div className="flex items-center justify-center h-screen text-muted-foreground">טוען...</div>;
  }

  return (
    <div className="h-screen flex flex-col" dir="rtl">
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-card shrink-0 gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => window.location.href = '/bio-pages'}
            className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            <ChevronLeft className="w-4 h-4 rtl-flip" />
            דפי ביו
          </button>
          <div className="w-px h-5 bg-border" />
          <span className="font-bold text-foreground text-sm truncate max-w-[180px]">{page.display_name}</span>
        </div>

        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => setShowAI(v => !v)} className="gap-1.5 text-xs h-8">
            <Sparkles className="w-3.5 h-3.5 text-purple-500" />
            AI
          </Button>
          <Button size="sm" variant="outline" onClick={() => window.open(`/bio/${page.username}`, '_blank')} className="gap-1.5 text-xs h-8">
            <Eye className="w-3.5 h-3.5" />
            תצוגה
          </Button>
          <Button size="sm" variant="outline" onClick={togglePublish} className={`gap-1.5 text-xs h-8 ${page.is_published ? 'text-green-600 border-green-300' : ''}`}>
            {page.is_published ? <><Eye className="w-3.5 h-3.5" /> פורסם</> : <><EyeOff className="w-3.5 h-3.5" /> טיוטה</>}
          </Button>
          <Button size="sm" onClick={save} disabled={saving} style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }} className="gap-1.5 text-xs h-8">
            <Save className="w-3.5 h-3.5" />
            {saving ? 'שומר...' : 'שמור'}
          </Button>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left panel */}
        <div className="w-80 border-l border-border bg-card flex flex-col shrink-0 overflow-hidden">
          {/* Panel tabs */}
          <div className="flex border-b border-border">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium border-b-2 transition-colors ${activeTab === t.id ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
              >
                <t.icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {showAI && (
              <div className="mb-4">
                <AIBioWizard page={page} onGenerated={(blocks, design, profile) => {
                  setPage(p => ({ ...p, blocks, design: design || p.design, ...profile }));
                  setShowAI(false);
                }} />
              </div>
            )}
            {activeTab === 'blocks' && <BioBlocksPanel page={page} onChange={setPage} />}
            {activeTab === 'design' && <BioDesignPanel page={page} onChange={setPage} />}
            {activeTab === 'domain' && <BioDomainPanel page={page} onChange={setPage} />}
          </div>
        </div>

        {/* Preview */}
        <div className="flex-1 bg-muted/30 overflow-y-auto flex items-start justify-center p-8">
          <div className="w-[390px] rounded-[2.5rem] border-[8px] border-foreground/10 overflow-hidden shadow-2xl bg-white">
            <BioPreview page={page} />
          </div>
        </div>
      </div>
    </div>
  );
}
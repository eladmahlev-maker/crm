import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { ArrowLeft, ArrowRight, Sparkles, Wand2, X } from 'lucide-react';
import WireframeSidebar from '@/components/wireframe-wizard/WireframeSidebar.jsx';
import WireframePreview from '@/components/wireframe-wizard/WireframePreview.jsx';
import WireframeSectionEditor from '@/components/wireframe-wizard/WireframeSectionEditor.jsx';
import WireframeDesignStep from '@/components/wireframe-wizard/WireframeDesignStep.jsx';
import { getSectionDef } from '@/components/wireframe-wizard/sectionCatalog.jsx';
import { buildBlocksFromSections } from '@/components/wireframe-wizard/wireframeToBlocks.jsx';

// Steps:
// 1. business — collect business info
// 2. wireframe — add/edit sections (preview on left, sidebar on right)
// 3. design — pick style + palette + reference
// 4. building — loading screen
export default function WireframeWizard() {
  const { toast } = useToast();
  const [step, setStep] = useState('business');
  const [businessInfo, setBusinessInfo] = useState({
    businessName: '',
    businessDescription: '',
    audience: '',
  });
  const [sections, setSections] = useState([]);
  const [editingSection, setEditingSection] = useState(null);
  const [generating, setGenerating] = useState(false);

  const exitWizard = () => {
    if (confirm('האם לצאת מהוויזרד? כל ההתקדמות תאבד.')) {
      window.location.href = '/websites';
    }
  };

  // === Step 1: business info ===
  const goToWireframe = () => {
    if (!businessInfo.businessName.trim()) {
      toast({ title: 'חסר שם העסק', variant: 'destructive' });
      return;
    }
    setStep('wireframe');
  };

  // === Step 2: wireframe building ===
  const addSection = (sectionId) => {
    const def = getSectionDef(sectionId);
    if (!def) return;
    // Pre-fill empty section then open editor
    const newSection = { id: sectionId, data: {} };
    setEditingSection({ ...newSection, _isNew: true, _index: sections.length });
  };

  const saveSection = (updated) => {
    if (updated._isNew) {
      setSections(s => [...s, { id: updated.id, data: updated.data }]);
    } else {
      setSections(s => s.map((sec, i) => i === updated._index ? { id: updated.id, data: updated.data } : sec));
    }
    setEditingSection(null);
  };

  const editSection = (section) => {
    const idx = sections.indexOf(section);
    setEditingSection({ ...section, _index: idx });
  };

  const removeSection = (idx) => {
    setSections(s => s.filter((_, i) => i !== idx));
  };

  const moveSection = (idx, dir) => {
    setSections(s => {
      const next = [...s];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return s;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  // === Step 3: design ===
  const generateWebsite = async ({ style, palette, referenceUrl, designNotes }) => {
    setGenerating(true);
    try {
      const blocks = buildBlocksFromSections(sections, businessInfo);

      // Use AI to determine the design tokens based on style+palette+ref
      const designPrompt = `אתה מעצב אתרים מקצועי. בחר design tokens לאתר.
סגנון מבוקש: ${style}
פלטה: ${palette}
${referenceUrl ? `אתר רפרנס: ${referenceUrl}` : ''}
${designNotes ? `הערות נוספות: ${designNotes}` : ''}
שם העסק: ${businessInfo.businessName}
תיאור: ${businessInfo.businessDescription}

החזר JSON עם:
- bgColor: צבע רקע ראשי (hex)
- bgColor2: צבע רקע משני לגרדיאנטים (hex)
- accentColor: צבע הדגשה ראשי (hex)
- textColor: צבע טקסט על רקע כהה (hex, בד"כ לבן)
- lightBg: צבע רקע בהיר לסקשנים (hex)
- darkText: צבע טקסט כהה (hex)
- fontFamily: שם פונט (Heebo / Inter / Assistant / Rubik / Poppins)
- borderRadius: 'md' / 'lg' / 'xl' / '2xl' / '3xl'
- btnStyle: 'gradient' / 'solid' / 'outline' / 'glow'`;

      let design;
      try {
        design = await base44.integrations.Core.InvokeLLM({
          prompt: designPrompt,
          response_json_schema: {
            type: 'object',
            properties: {
              bgColor: { type: 'string' },
              bgColor2: { type: 'string' },
              accentColor: { type: 'string' },
              textColor: { type: 'string' },
              lightBg: { type: 'string' },
              darkText: { type: 'string' },
              fontFamily: { type: 'string' },
              borderRadius: { type: 'string' },
              btnStyle: { type: 'string' },
            },
          },
        });
      } catch (e) {
        // Fallback design
        design = {
          bgColor: '#050818', bgColor2: '#1e1b4b', accentColor: '#6366f1',
          textColor: '#ffffff', lightBg: '#f8fafc', darkText: '#0f172a',
          fontFamily: 'Heebo', borderRadius: '2xl', btnStyle: 'gradient',
        };
      }

      // Create website
      const site = await base44.entities.Website.create({
        name: businessInfo.businessName,
        type: 'website',
        global_design: design,
        is_published: false,
        views: 0,
      });

      // Create single page with all blocks
      await base44.entities.Page.create({
        website_id: site.id,
        title: 'ראשי',
        slug: '',
        page_type: 'home',
        order: 0,
        blocks,
        is_published: false,
        show_in_nav: true,
      });

      toast({ title: '🎉 האתר נוצר בהצלחה!' });
      window.location.href = `/website-builder?id=${site.id}`;
    } catch (e) {
      toast({ title: 'שגיאה ביצירת האתר', description: e.message, variant: 'destructive' });
      setGenerating(false);
    }
  };

  // ─── RENDER ───
  return (
    <div className="fixed inset-0 bg-background flex flex-col z-50" dir="rtl">
      {/* Top bar */}
      <div className="px-6 py-3 border-b border-border bg-card flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            <Wand2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-bold text-foreground">וויזרד בניית אתרים</div>
            <div className="text-xs text-muted-foreground">
              {step === 'business' && 'שלב 1 מתוך 3 — פרטי העסק'}
              {step === 'wireframe' && 'שלב 2 מתוך 3 — שלד האתר'}
              {step === 'design' && 'שלב 3 מתוך 3 — עיצוב'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Progress dots */}
          <div className="flex items-center gap-1.5 ml-4">
            {['business', 'wireframe', 'design'].map((s, i) => {
              const stepOrder = ['business', 'wireframe', 'design'];
              const currentIdx = stepOrder.indexOf(step);
              const isActive = i === currentIdx;
              const isDone = i < currentIdx;
              return (
                <div
                  key={s}
                  className={`h-1.5 rounded-full transition-all ${isActive ? 'w-8 bg-primary' : isDone ? 'w-4 bg-primary/60' : 'w-4 bg-muted'}`}
                />
              );
            })}
          </div>
          <Button variant="ghost" size="sm" onClick={exitWizard}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 overflow-hidden">
        {step === 'business' && (
          <div className="flex items-center justify-center h-full p-6">
            <div className="max-w-xl w-full">
              <div className="text-center mb-8">
                <div className="inline-block p-4 rounded-2xl mb-4" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-2">בוא נכיר את העסק שלך</h1>
                <p className="text-muted-foreground">פרטים בסיסיים שיעזרו ל-AI לכתוב תוכן ולעצב נכון</p>
              </div>

              <div className="bg-card border border-border rounded-3xl p-6 shadow-card space-y-4">
                <div>
                  <Label className="text-sm font-bold mb-1.5 block">שם העסק *</Label>
                  <Input
                    value={businessInfo.businessName}
                    onChange={e => setBusinessInfo(b => ({ ...b, businessName: e.target.value }))}
                    placeholder="לדוגמה: סטודיו עיצוב גרפי"
                  />
                </div>
                <div>
                  <Label className="text-sm font-bold mb-1.5 block">תיאור קצר של העסק</Label>
                  <Textarea
                    value={businessInfo.businessDescription}
                    onChange={e => setBusinessInfo(b => ({ ...b, businessDescription: e.target.value }))}
                    placeholder="במה אתה עוסק? מה אתה מציע? במה אתה מיוחד?"
                    rows={3}
                    className="resize-none"
                  />
                </div>
                <div>
                  <Label className="text-sm font-bold mb-1.5 block">קהל יעד</Label>
                  <Input
                    value={businessInfo.audience}
                    onChange={e => setBusinessInfo(b => ({ ...b, audience: e.target.value }))}
                    placeholder="לדוגמה: עסקים קטנים, נשים בנות 30-50"
                  />
                </div>

                <Button
                  onClick={goToWireframe}
                  className="w-full gap-2 h-11"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}
                >
                  המשך לבניית השלד
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {step === 'wireframe' && (
          <div className="flex h-full">
            {/* Preview canvas */}
            <div className="flex-1 overflow-y-auto bg-muted/30">
              <div className="max-w-5xl mx-auto py-6">
                <WireframePreview
                  sections={sections}
                  activeId={editingSection?.id}
                  onEdit={editSection}
                  onRemove={removeSection}
                  onMoveUp={(i) => moveSection(i, -1)}
                  onMoveDown={(i) => moveSection(i, 1)}
                />
              </div>
            </div>

            {/* Sidebar */}
            <WireframeSidebar
              sections={sections}
              businessInfo={businessInfo}
              onAddSection={addSection}
              onStartDesign={() => setStep('design')}
            />

            {/* Section editor overlay */}
            {editingSection && (
              <div className="fixed inset-0 bg-black/40 z-40 flex justify-end" onClick={() => setEditingSection(null)}>
                <div className="w-[480px] bg-card h-full shadow-2xl animate-slide-in" onClick={e => e.stopPropagation()}>
                  <WireframeSectionEditor
                    section={editingSection}
                    businessInfo={businessInfo}
                    onSave={saveSection}
                    onCancel={() => setEditingSection(null)}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {step === 'design' && (
          <WireframeDesignStep
            businessInfo={businessInfo}
            sections={sections}
            onBack={() => setStep('wireframe')}
            onGenerate={generateWebsite}
            loading={generating}
          />
        )}
      </div>
    </div>
  );
}
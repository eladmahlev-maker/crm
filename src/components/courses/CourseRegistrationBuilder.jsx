import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Sparkles, Layout, Eye, Save, RotateCcw, ExternalLink, Edit2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import AIRegistrationWizard from '@/components/courses/AIRegistrationWizard';
import RegistrationPagePreview from '@/components/courses/RegistrationPagePreview';
import CourseRegistrationEditor from '@/components/courses/CourseRegistrationEditor';

export default function CourseRegistrationBuilder({ course, onSaved }) {
  const [blocks, setBlocks] = useState(course.registration_page_blocks || []);
  const [design, setDesign] = useState(course.registration_page_design || {
    bgColor: '#050818',
    accentColor: '#6366f1',
    bgColor2: '#1e1b4b',
    textColor: '#ffffff',
    fontFamily: 'Heebo',
  });
  const [mode, setMode] = useState('wizard'); // wizard | editor | preview
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const [savedAnswers, setSavedAnswers] = useState(null);

  const handleGenerated = (generatedBlocks, generatedDesign, answers) => {
    setBlocks(generatedBlocks);
    if (generatedDesign) setDesign(generatedDesign);
    if (answers) setSavedAnswers(answers);
    setMode('editor');
  };

  const handleRegenerate = () => {
    setMode('wizard');
    setTimeout(() => {
      const wizardElement = document.querySelector('[data-wizard-regenerate]');
      if (wizardElement) {
        wizardElement.scrollIntoView({ behavior: 'smooth' });
      }
    }, 0);
  };

  const save = async () => {
    setSaving(true);
    await base44.entities.Course.update(course.id, {
      registration_page_blocks: blocks,
      registration_page_design: design,
    });
    setSaving(false);
    toast({ title: 'דף ההרשמה נשמר בהצלחה!' });
    if (onSaved) onSaved();
  };

  const hasBlocks = blocks.length > 0;

  return (
    <div className="space-y-4" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-foreground">דף הרשמה לקורס</h3>
          <p className="text-xs text-muted-foreground mt-0.5">צור דף נחיתה ייעודי לרישום לקורס שלך</p>
        </div>
        <div className="flex gap-2">
          {hasBlocks && (
            <>
              {mode === 'preview' && (
                <Button size="sm" variant="outline" onClick={() => setMode('editor')} className="gap-1.5 text-xs h-8">
                  <Edit2 className="w-3.5 h-3.5" /> ערוך
                </Button>
              )}
              {mode === 'editor' && (
                <Button size="sm" variant="outline" onClick={() => setMode('preview')} className="gap-1.5 text-xs h-8">
                  <Eye className="w-3.5 h-3.5" /> תצוגה
                </Button>
              )}
              {mode !== 'wizard' && (
                <Button size="sm" variant="outline" onClick={() => setMode('wizard')} className="gap-1.5 text-xs h-8">
                  <Sparkles className="w-3.5 h-3.5" /> AI
                </Button>
              )}
              <Button size="sm" variant="outline" onClick={() => window.open(`/course-registration-preview?id=${course.id}`, '_blank')} className="gap-1.5 text-xs h-8" title="פתח בחלון חדש">
                <ExternalLink className="w-3.5 h-3.5" />
                פתח בחלון
              </Button>
              <Button size="sm" onClick={save} disabled={saving} style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }} className="gap-1.5 text-xs h-8">
                <Save className="w-3.5 h-3.5" />
                {saving ? 'שומר...' : 'שמור דף'}
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Content */}
      {mode === 'wizard' || !hasBlocks ? (
        <div data-wizard-regenerate>
          <AIRegistrationWizard course={course} onGenerated={handleGenerated} savedAnswers={savedAnswers} />
        </div>
      ) : mode === 'editor' ? (
        <CourseRegistrationEditor blocks={blocks} design={design} onBlocksChange={setBlocks} onDesignChange={setDesign} course={course} onRegenerate={() => setMode('wizard')} />
      ) : (
        <RegistrationPagePreview blocks={blocks} design={design} course={course} />
      )}
    </div>
  );
}
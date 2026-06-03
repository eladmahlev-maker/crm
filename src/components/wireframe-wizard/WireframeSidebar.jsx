import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Sparkles, Plus, Loader2, ArrowLeft, ArrowRight } from 'lucide-react';
import { SECTION_TYPES, getSectionDef, getNextRecommended } from './sectionCatalog.jsx';

export default function WireframeSidebar({ sections, businessInfo, onAddSection, onStartDesign }) {
  const addedIds = sections.map(s => s.id);
  const recommendedId = getNextRecommended(addedIds);
  const recommended = recommendedId ? getSectionDef(recommendedId) : null;
  const [aiThinking, setAiThinking] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState(null);

  const availableSections = SECTION_TYPES.filter(s => !addedIds.includes(s.id));

  const askAiForNext = async () => {
    setAiThinking(true);
    const prompt = `אני בונה אתר ל${businessInfo.businessName || 'עסק'}. תיאור: ${businessInfo.businessDescription || ''}.
כבר יש לי את הסקשנים הבאים: ${addedIds.map(id => getSectionDef(id)?.label).filter(Boolean).join(', ') || 'אין עדיין'}.
סקשנים זמינים להוספה: ${availableSections.map(s => `${s.id} (${s.label})`).join(', ')}.

איזה סקשן הכי כדאי להוסיף הבא ולמה? החזר JSON עם המפתחות section_id ו-reason (סיבה קצרה של משפט).`;

    try {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt,
        response_json_schema: {
          type: 'object',
          properties: {
            section_id: { type: 'string' },
            reason: { type: 'string' },
          },
        },
      });
      setAiRecommendation(result);
    } catch (e) {
      // fallback to default recommendation
    }
    setAiThinking(false);
  };

  return (
    <div className="w-80 bg-card border-l border-border flex flex-col h-full">
      <div className="p-5 border-b border-border">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">שלב 2</div>
        <h2 className="text-lg font-bold text-foreground">בנה את שלד האתר</h2>
        <p className="text-xs text-muted-foreground mt-1">{sections.length} סקשנים בשלד</p>
      </div>

      {/* AI Recommendation */}
      {recommended && (
        <div className="m-4 p-4 rounded-2xl bg-gradient-to-br from-violet-50 to-indigo-50 border border-violet-200">
          <div className="flex items-center gap-2 text-xs font-semibold text-violet-700 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            המלצה מ-AI לסקשן הבא
          </div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">{recommended.icon}</span>
            <span className="font-bold text-foreground text-sm">{recommended.label}</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
            {aiRecommendation?.reason || recommended.description}
          </p>
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={() => onAddSection(recommended.id)}
              className="flex-1 h-8 text-xs gap-1.5"
              style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}
            >
              <Plus className="w-3 h-3" /> הוסף סקשן
            </Button>
            <Button size="sm" variant="ghost" onClick={askAiForNext} disabled={aiThinking} className="h-8 text-xs gap-1 text-violet-700">
              {aiThinking ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
            </Button>
          </div>
        </div>
      )}

      {/* All sections list */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="text-xs font-semibold text-muted-foreground mb-2 px-1">או בחר סקשן אחר:</div>
        <div className="space-y-1.5">
          {availableSections.filter(s => s.id !== recommendedId).map(section => (
            <button
              key={section.id}
              onClick={() => onAddSection(section.id)}
              className="w-full p-2.5 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 transition-all text-right flex items-center gap-2.5"
            >
              <span className="text-xl">{section.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-foreground">{section.label}</div>
                <div className="text-xs text-muted-foreground truncate">{section.description}</div>
              </div>
              <Plus className="w-4 h-4 text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>

      {/* Continue to design */}
      <div className="p-4 border-t border-border bg-muted/30">
        <Button
          onClick={onStartDesign}
          disabled={sections.length === 0}
          className="w-full gap-2"
          style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}
        >
          המשך לעיצוב
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <p className="text-xs text-muted-foreground text-center mt-2">
          {sections.length === 0 ? 'הוסף לפחות סקשן אחד' : `${sections.length} סקשנים מוכנים`}
        </p>
      </div>
    </div>
  );
}
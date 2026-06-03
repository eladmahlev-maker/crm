import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Sparkles, Check, X, Loader2 } from 'lucide-react';
import { getSectionDef } from './sectionCatalog.jsx';

export default function WireframeSectionEditor({ section, businessInfo, onSave, onCancel }) {
  const def = getSectionDef(section.id);
  const [data, setData] = useState(section.data || {});
  const [aiLoading, setAiLoading] = useState(null);

  const generateForField = async (field) => {
    setAiLoading(field.key);
    const businessContext = `העסק: ${businessInfo.businessName || 'עסק'}. תיאור: ${businessInfo.businessDescription || 'לא צוין'}. קהל יעד: ${businessInfo.audience || 'כללי'}.`;
    const prompt = `אתה כותב תוכן מקצועי לאתר אינטרנט בעברית.
${businessContext}
משימה: ${field.aiPrompt}
החזר רק את התוכן המבוקש, ללא הסברים ובלי גרשיים.
אם זה רשימה של פריטים — החזר כל פריט בשורה נפרדת בפורמט שצוין.`;

    try {
      const response = await base44.integrations.Core.InvokeLLM({ prompt });
      setData(d => ({ ...d, [field.key]: (response || '').trim() }));
    } catch (e) {
      // silent fail
    }
    setAiLoading(null);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-border bg-card flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-lg font-bold text-foreground">
            <span className="text-2xl">{def.icon}</span>
            {def.label}
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">{def.description}</p>
        </div>
        <button onClick={onCancel} className="text-muted-foreground hover:text-foreground p-2 rounded-lg hover:bg-muted">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-5">
        {def.fields.map(field => (
          <div key={field.key}>
            <div className="flex items-center justify-between mb-1.5">
              <Label className="text-sm font-semibold">
                {field.label}
                {field.optional && <span className="text-xs text-muted-foreground font-normal mr-1">(אופציונלי)</span>}
              </Label>
              {field.aiPrompt && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => generateForField(field)}
                  disabled={aiLoading === field.key}
                  className="h-7 text-xs gap-1.5 text-violet-600 hover:bg-violet-50"
                >
                  {aiLoading === field.key ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                  כתוב עבורי
                </Button>
              )}
            </div>
            {field.type === 'textarea' ? (
              <Textarea
                value={data[field.key] || ''}
                onChange={e => setData(d => ({ ...d, [field.key]: e.target.value }))}
                placeholder={field.placeholder}
                rows={field.rows || 3}
                className="resize-none"
              />
            ) : (
              <Input
                value={data[field.key] || ''}
                onChange={e => setData(d => ({ ...d, [field.key]: e.target.value }))}
                placeholder={field.placeholder}
              />
            )}
          </div>
        ))}
      </div>

      <div className="px-6 py-4 border-t border-border bg-card flex gap-3">
        <Button onClick={() => onSave({ ...section, data })} className="flex-1 gap-2" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}>
          <Check className="w-4 h-4" />
          שמור והמשך
        </Button>
        <Button variant="outline" onClick={onCancel}>ביטול</Button>
      </div>
    </div>
  );
}
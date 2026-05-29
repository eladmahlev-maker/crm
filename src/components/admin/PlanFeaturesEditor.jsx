import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Infinity as InfinityIcon, Globe, FileText, GraduationCap, Link2, Mail, Zap, Users, Sparkles, ClipboardList, BarChart3 } from 'lucide-react';

export const FEATURE_FIELDS = [
  { key: 'websites', label: 'אתרים (כולל בלוג)', icon: Globe },
  { key: 'landing_pages', label: 'דפי נחיתה', icon: FileText },
  { key: 'courses', label: 'קורסים', icon: GraduationCap },
  { key: 'bio_pages', label: 'דפי ביו', icon: Link2 },
  { key: 'forms', label: 'טפסים', icon: ClipboardList },
  { key: 'surveys', label: 'סקרים', icon: BarChart3 },
  { key: 'mailing_per_month', label: 'דיוור בחודש', icon: Mail },
  { key: 'automations', label: 'אוטומציות', icon: Zap },
  { key: 'crm_leads', label: 'לידים ב-CRM', icon: Users },
  { key: 'ai_credits', label: 'נקודות AI', icon: Sparkles },
];

export default function PlanFeaturesEditor({ features = {}, onChange }) {
  const updateFeature = (key, value) => {
    onChange({ ...features, [key]: value });
  };

  const handleInputChange = (key, rawValue) => {
    if (rawValue === '' || rawValue === '-') {
      updateFeature(key, 0);
      return;
    }
    const num = Number(rawValue);
    if (Number.isNaN(num)) {
      updateFeature(key, 0);
      return;
    }
    updateFeature(key, num);
  };

  return (
    <div>
      <div className="mb-3">
        <Label className="text-xs font-bold">מגבלות פיצ'רים</Label>
        <p className="text-[11px] text-muted-foreground mt-0.5">הזן מספר, או לחץ ∞ ללא הגבלה</p>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {FEATURE_FIELDS.map(f => {
          const rawValue = features[f.key];
          const numericValue = Number.isFinite(rawValue) ? rawValue : 0;
          const isUnlimited = numericValue === -1;
          const displayValue = isUnlimited ? 0 : numericValue;
          return (
            <div key={f.key} className="border border-border rounded-xl p-2.5 bg-muted/20">
              <Label className="text-[11px] font-semibold flex items-center gap-1.5 mb-1.5 text-muted-foreground">
                <f.icon className="w-3 h-3" />
                {f.label}
              </Label>
              <div className="flex items-center gap-1.5">
                <Input
                  type="number"
                  min="0"
                  value={displayValue}
                  onChange={e => handleInputChange(f.key, e.target.value)}
                  onFocus={e => e.target.select()}
                  className="h-8 text-sm"
                />
                <Button
                  type="button"
                  size="icon"
                  variant={isUnlimited ? 'default' : 'outline'}
                  onClick={() => updateFeature(f.key, isUnlimited ? 0 : -1)}
                  className="h-8 w-8 shrink-0"
                  title={isUnlimited ? 'בטל ללא הגבלה' : 'ללא הגבלה'}
                >
                  <InfinityIcon className="w-3.5 h-3.5" />
                </Button>
              </div>
              {isUnlimited && (
                <p className="text-[10px] text-primary font-semibold mt-1">∞ ללא הגבלה</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
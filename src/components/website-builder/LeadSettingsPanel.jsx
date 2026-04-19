import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { MessageCircle, Target, Code } from 'lucide-react';

export default function LeadSettingsPanel({ websiteId, website, onSaved }) {
  const [settings, setSettings] = useState({
    whatsapp_number: '',
    whatsapp_message: 'שלום, הגעתי מהאתר ואשמח לקבל פרטים נוספים',
    facebook_pixel: '',
    google_ads_id: '',
    google_analytics_id: '',
    custom_head_code: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (website?.lead_settings) {
      setSettings(s => ({ ...s, ...website.lead_settings }));
    }
  }, [website]);

  const save = async () => {
    setSaving(true);
    await base44.entities.Website.update(websiteId, { lead_settings: settings });
    onSaved && onSaved(settings);
    setSaving(false);
  };

  const Field = ({ label, field, placeholder, dir = 'rtl', type = 'text' }) => (
    <div>
      <Label className="text-xs text-gray-400 mb-1 block">{label}</Label>
      <Input
        type={type}
        value={settings[field] || ''}
        onChange={e => setSettings(s => ({ ...s, [field]: e.target.value }))}
        placeholder={placeholder}
        className="h-8 text-xs"
        dir={dir}
      />
    </div>
  );

  return (
    <div className="flex flex-col h-full overflow-y-auto p-3 space-y-4" dir="rtl">

      {/* WhatsApp */}
      <div className="space-y-3">
        <p className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
          <MessageCircle className="w-3 h-3 text-green-400" /> וואטסאפ
        </p>
        <Field label="מספר טלפון (עם קידומת מדינה)" field="whatsapp_number" placeholder="+972501234567" dir="ltr" />
        <div>
          <Label className="text-xs text-gray-400 mb-1 block">הודעת ברירת מחדל</Label>
          <textarea
            value={settings.whatsapp_message || ''}
            onChange={e => setSettings(s => ({ ...s, whatsapp_message: e.target.value }))}
            placeholder="הודעה שתישלח אוטומטית..."
            className="w-full h-16 text-xs bg-background border border-input rounded-xl px-3 py-2 resize-none"
          />
        </div>
        {settings.whatsapp_number && (
          <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-2.5 text-xs text-green-400">
            ✓ כפתור WhatsApp יופיע באתר בפינה השמאלית התחתונה
          </div>
        )}
      </div>

      <div className="border-t border-gray-800 pt-3 space-y-3">
        <p className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
          <Target className="w-3 h-3 text-blue-400" /> פיקסלים ומעקב
        </p>
        <Field label="Facebook Pixel ID" field="facebook_pixel" placeholder="123456789012345" dir="ltr" />
        <Field label="Google Ads Conversion ID" field="google_ads_id" placeholder="AW-XXXXXXXXXX" dir="ltr" />
        <Field label="Google Analytics 4 ID" field="google_analytics_id" placeholder="G-XXXXXXXXXX" dir="ltr" />
      </div>

      <div className="border-t border-gray-800 pt-3 space-y-3">
        <p className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
          <Code className="w-3 h-3 text-purple-400" /> קוד מותאם אישית (Head)
        </p>
        <textarea
          value={settings.custom_head_code || ''}
          onChange={e => setSettings(s => ({ ...s, custom_head_code: e.target.value }))}
          placeholder="<script>...</script>"
          className="w-full h-24 text-xs bg-background border border-input rounded-xl px-3 py-2 resize-none font-mono"
          dir="ltr"
        />
        <p className="text-[10px] text-gray-600">קוד זה יוכנס ל-head של כל דפי האתר</p>
      </div>

      <Button onClick={save} disabled={saving} size="sm" className="w-full h-8 text-xs" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
        {saving ? 'שומר...' : 'שמור הגדרות'}
      </Button>
    </div>
  );
}
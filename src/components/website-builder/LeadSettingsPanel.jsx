import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { MessageCircle, Target, Code, Zap } from 'lucide-react';

export default function LeadSettingsPanel({ websiteId, website, onSaved }) {
  const [settings, setSettings] = useState({
    whatsapp_number: '',
    whatsapp_message: 'שלום, הגעתי מהאתר ואשמח לקבל פרטים נוספים',
    facebook_pixel: '',
    tiktok_pixel: '',
    google_ads_id: '',
    google_analytics_id: '',
    hotjar_id: '',
    custom_head_code: '',
    popup_enabled: false,
    popup_delay: 5,
    popup_title: 'רוצה לשמוע עוד?',
    popup_subtitle: 'השאר פרטים ונחזור אליך בהקדם',
    popup_cta: 'שלח פרטים',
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
        <Field label="TikTok Pixel ID" field="tiktok_pixel" placeholder="CXXXXXXXXXXXXXXXXX" dir="ltr" />
        <Field label="Google Ads Conversion ID" field="google_ads_id" placeholder="AW-XXXXXXXXXX" dir="ltr" />
        <Field label="Google Analytics 4 ID" field="google_analytics_id" placeholder="G-XXXXXXXXXX" dir="ltr" />
        <Field label="Hotjar Site ID" field="hotjar_id" placeholder="1234567" dir="ltr" />
      </div>

      <div className="border-t border-gray-800 pt-3 space-y-3">
        <p className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
          <Zap className="w-3 h-3 text-yellow-400" /> פופאפ לכידת לידים
        </p>
        <div className="flex items-center justify-between">
          <Label className="text-xs text-gray-400">הפעל פופאפ</Label>
          <button
            onClick={() => setSettings(s => ({ ...s, popup_enabled: !s.popup_enabled }))}
            className={`w-10 h-5 rounded-full transition-colors relative ${settings.popup_enabled ? 'bg-indigo-500' : 'bg-gray-700'}`}
          >
            <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${settings.popup_enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </button>
        </div>
        {settings.popup_enabled && (
          <>
            <div>
              <Label className="text-xs text-gray-400 mb-1 block">הצג אחרי (שניות)</Label>
              <Input
                type="number"
                value={settings.popup_delay || 5}
                onChange={e => setSettings(s => ({ ...s, popup_delay: Number(e.target.value) }))}
                className="h-8 text-xs"
                min="1" max="60"
              />
            </div>
            <Field label="כותרת הפופאפ" field="popup_title" placeholder="רוצה לשמוע עוד?" />
            <Field label="תת-כותרת" field="popup_subtitle" placeholder="השאר פרטים ונחזור אליך" />
            <Field label="טקסט כפתור" field="popup_cta" placeholder="שלח פרטים" />
          </>
        )}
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
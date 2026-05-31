import { useState, useEffect } from 'react';
import { MessageCircle, Loader2, ExternalLink, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';

export default function StepWhatsApp({ onNext, onBack, onSkip }) {
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [saving, setSaving] = useState(false);
  const [profileId, setProfileId] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    base44.entities.BusinessProfile.list().then(profiles => {
      if (profiles?.[0]) {
        setProfileId(profiles[0].id);
        setBusinessName(profiles[0].business_name || '');
        setWhatsappNumber(profiles[0].owner_phone || '');
      }
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    if (profileId && whatsappNumber) {
      await base44.entities.BusinessProfile.update(profileId, {
        owner_phone: whatsappNumber.trim(),
      });
    }
    setSaving(false);
    toast({ title: 'מספר הוואטסאפ נשמר!' });
    onNext();
  };

  const buildWhatsAppLink = () => {
    const cleanNum = whatsappNumber.replace(/\D/g, '');
    if (!cleanNum) return '';
    const internationalNum = cleanNum.startsWith('0') ? `972${cleanNum.slice(1)}` : cleanNum;
    return `https://wa.me/${internationalNum}`;
  };

  const waLink = buildWhatsAppLink();

  return (
    <div className="max-w-2xl mx-auto py-4">
      <div className="text-center mb-8">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center bg-emerald-100">
          <MessageCircle className="w-7 h-7 text-emerald-600" />
        </div>
        <h2 className="text-2xl md:text-3xl font-black text-foreground mb-2">חיבור וואטסאפ</h2>
        <p className="text-muted-foreground">לחצני "צור קשר בוואטסאפ" ברחבי המערכת</p>
      </div>

      <div className="bg-card border border-border rounded-3xl p-5 md:p-7 mb-4 space-y-4">
        <div>
          <Label className="text-sm font-semibold mb-1.5 block">מספר וואטסאפ עסקי</Label>
          <div className="relative">
            <Phone className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={whatsappNumber}
              onChange={e => setWhatsappNumber(e.target.value)}
              placeholder="050-0000000"
              dir="ltr"
              className="pr-10"
            />
          </div>
          <p className="text-xs text-muted-foreground mt-1.5">
            המספר ישמש לכפתורי "וואטסאפ" בדפי נחיתה, אתרים ודפי ביו
          </p>
        </div>

        {waLink && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
            <p className="text-xs font-semibold text-emerald-900 mb-1.5">🔗 קישור וואטסאפ שייווצר:</p>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-emerald-700 hover:underline font-mono break-all"
              dir="ltr"
            >
              {waLink}
            </a>
          </div>
        )}
      </div>

      {/* Advanced - WhatsApp Business API */}
      <details className="bg-card border border-border rounded-2xl mb-6 overflow-hidden">
        <summary className="cursor-pointer p-4 text-sm font-semibold text-foreground hover:bg-muted/30 transition-colors">
          ⚙️ מתקדם: WhatsApp Business API (אופציונלי)
        </summary>
        <div className="p-4 pt-0 border-t border-border space-y-3">
          <p className="text-xs text-muted-foreground">
            לשליחת הודעות אוטומטיות, אישורי הזמנות ותזכורות — תזדקק לחשבון WhatsApp Business API.
            ניתן להגדיר זאת מאוחר יותר דרך הגדרות המערכת.
          </p>
          <a
            href="https://business.whatsapp.com/products/business-platform"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
          >
            <ExternalLink className="w-3 h-3" />
            מידע נוסף על WhatsApp Business Platform
          </a>
        </div>
      </details>

      <div className="flex gap-3 justify-between items-center">
        <Button variant="outline" onClick={onBack}>← חזרה</Button>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={onSkip} className="text-muted-foreground">
            דלג כרגע
          </Button>
          <Button
            onClick={handleSave}
            disabled={saving}
            className="gap-2 px-6"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'שמור והמשך'}
          </Button>
        </div>
      </div>
    </div>
  );
}
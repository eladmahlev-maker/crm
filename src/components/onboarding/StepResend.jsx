import { useState, useEffect } from 'react';
import { Mail, Loader2, ExternalLink, CheckCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';

const PLATFORM_CNAME = 'proxy.base44.app';

export default function StepResend({ onNext, onBack, onSkip }) {
  const [testEmail, setTestEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [testSent, setTestSent] = useState(false);
  const [primaryDomain, setPrimaryDomain] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    (async () => {
      const me = await base44.auth.me();
      setTestEmail(me?.email || '');
      const profiles = await base44.entities.BusinessProfile.list();
      if (profiles?.[0]?.primary_domain) {
        setPrimaryDomain(profiles[0].primary_domain);
      }
    })();
  }, []);

  const sendTest = async () => {
    if (!testEmail) {
      toast({ title: 'נא להזין כתובת מייל', variant: 'destructive' });
      return;
    }
    setSending(true);
    try {
      await base44.functions.invoke('sendQuickEmail', {
        to: testEmail,
        subject: 'בדיקת חיבור Resend ✅',
        body: 'אם קיבלת את המייל הזה, אינטגרציית Resend מוגדרת ועובדת מצוין!\n\nאפשר להמשיך באשף האונבורדינג.',
      });
      setTestSent(true);
      toast({ title: 'מייל הבדיקה נשלח!', description: `נשלח אל ${testEmail}` });
    } catch (error) {
      toast({
        title: 'שליחה נכשלה',
        description: 'בדוק שמפתח ה-API של Resend מוגדר נכון בהגדרות',
        variant: 'destructive'
      });
    }
    setSending(false);
  };

  const subdomainExample = primaryDomain ? `send.${primaryDomain}` : 'send.yourdomain.com';

  return (
    <div className="max-w-3xl mx-auto py-4">
      <div className="text-center mb-8">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center bg-purple-100">
          <Mail className="w-7 h-7 text-purple-600" />
        </div>
        <h2 className="text-2xl md:text-3xl font-black text-foreground mb-2">אינטגרציית Resend</h2>
        <p className="text-muted-foreground">חיבור מערכת שליחת מיילים מקצועית</p>
      </div>

      {/* Status */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-4 flex items-start gap-3">
        <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-bold text-emerald-900">Resend מחובר ומוגדר ✅</p>
          <p className="text-xs text-emerald-700 mt-0.5">
            מפתח ה-API ופרטי השולח כבר מוגדרים במערכת
          </p>
        </div>
      </div>

      {/* Subdomain recommendation */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-4">
        <p className="text-sm font-bold text-amber-900 mb-2">💡 מומלץ: השתמש בתת-דומיין</p>
        <p className="text-xs text-amber-800 mb-3">
          כדי לא להפריע לשירותי המייל הקיימים שלך (כמו Gmail / Google Workspace), הגדר את Resend לעבוד על תת-דומיין נפרד:
        </p>
        <div className="bg-white rounded-xl p-3 font-mono text-xs" dir="ltr">
          <strong>{subdomainExample}</strong>
        </div>
        <a
          href="https://resend.com/domains"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-amber-700 hover:underline mt-3"
        >
          <ExternalLink className="w-3 h-3" />
          פתח את ניהול הדומיינים ב-Resend
        </a>
      </div>

      {/* Test send */}
      <div className="bg-card border border-border rounded-3xl p-5 md:p-7 mb-6">
        <Label className="text-sm font-semibold mb-1.5 block">שלח מייל בדיקה</Label>
        <div className="flex gap-2">
          <Input
            type="email"
            value={testEmail}
            onChange={e => setTestEmail(e.target.value)}
            placeholder="your@email.com"
            dir="ltr"
            className="flex-1"
          />
          <Button
            onClick={sendTest}
            disabled={sending || !testEmail}
            className="gap-1.5 shrink-0"
            variant={testSent ? 'outline' : 'default'}
            style={!testSent ? { background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' } : {}}
          >
            {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : testSent ? <CheckCircle className="w-4 h-4" /> : <Send className="w-4 h-4" />}
            {testSent ? 'נשלח' : 'שלח'}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          ודא שהמייל מגיע — בדוק גם בתיקיית הספאם
        </p>
      </div>

      <div className="flex gap-3 justify-between items-center">
        <Button variant="outline" onClick={onBack}>← חזרה</Button>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={onSkip} className="text-muted-foreground">
            דלג כרגע
          </Button>
          <Button
            onClick={onNext}
            className="gap-2 px-6"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}
          >
            המשך
          </Button>
        </div>
      </div>
    </div>
  );
}
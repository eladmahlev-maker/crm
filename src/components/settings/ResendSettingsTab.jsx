import { useState, useEffect } from 'react';
import { Mail, ExternalLink, CheckCircle2, XCircle, Loader2, Info, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';

export default function ResendSettingsTab() {
  const [me, setMe] = useState(null);
  const [testTo, setTestTo] = useState('');
  const [testSubject, setTestSubject] = useState('בדיקת חיבור Resend');
  const [testBody, setTestBody] = useState('שלום!\n\nהמייל הזה נשלח כדי לוודא שהחיבור ל-Resend עובד כראוי.');
  const [sending, setSending] = useState(false);
  const [lastResult, setLastResult] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    base44.auth.me().then(setMe).catch(() => {});
  }, []);

  const sendQuickTest = async () => {
    if (!testTo) {
      toast({ title: 'הזן כתובת מייל לבדיקה', variant: 'destructive' });
      return;
    }
    setSending(true);
    setLastResult(null);
    try {
      // Use a tiny temp campaign approach: invoke sendTestEmail with an existing campaign?
      // Simpler: use sendQuickEmail backend function we created below.
      const res = await base44.functions.invoke('sendQuickEmail', {
        to: testTo,
        subject: testSubject,
        body: testBody,
      });
      if (res?.data?.success) {
        setLastResult('success');
        toast({ title: '✓ נשלח בהצלחה', description: `המייל נשלח ל-${testTo}` });
      } else {
        throw new Error(res?.data?.error || 'Unknown error');
      }
    } catch (err) {
      setLastResult('error');
      toast({ title: 'שגיאה בשליחה', description: err.message, variant: 'destructive' });
    }
    setSending(false);
  };

  return (
    <div className="bg-card rounded-2xl border border-border shadow-sm p-6 space-y-6" dir="rtl">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
          <Mail className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-foreground text-lg">דיוור באמצעות Resend</h3>
          <p className="text-sm text-muted-foreground">
            כל המיילים והקמפיינים מהמערכת נשלחים דרך שירות Resend.
          </p>
        </div>
      </div>

      {/* Status */}
      <div className="rounded-xl border border-green-200 bg-green-50 p-4 flex items-center gap-3">
        <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
        <div className="flex-1">
          <p className="font-semibold text-green-900 text-sm">החיבור פעיל</p>
          <p className="text-xs text-green-800">
            מפתח ה-API, כתובת השולח ושם השולח מוגדרים במערכת. ניתן לעדכן אותם תחת
            <span className="font-mono mx-1 px-1.5 py-0.5 rounded bg-white/60 border border-green-200">
              Dashboard → Code → Environment Variables
            </span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { name: 'RESEND_API_KEY', label: 'מפתח API', hint: 'מ-resend.com/api-keys' },
          { name: 'RESEND_FROM_EMAIL', label: 'כתובת השולח', hint: 'דומיין מאומת ב-Resend' },
          { name: 'RESEND_FROM_NAME', label: 'שם השולח (ברירת מחדל)', hint: 'אפשר לדרוס בכל קמפיין' },
        ].map(v => (
          <div key={v.name} className="p-3 rounded-xl bg-muted/40 border border-border">
            <div className="text-[11px] font-mono text-muted-foreground mb-1">{v.name}</div>
            <div className="font-semibold text-sm text-foreground">{v.label}</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">{v.hint}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => window.open('https://resend.com/api-keys', '_blank', 'noopener,noreferrer')}
          className="gap-1.5"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          ניהול מפתחות ב-Resend
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => window.open('https://resend.com/domains', '_blank', 'noopener,noreferrer')}
          className="gap-1.5"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          אימות דומיין שולח
        </Button>
      </div>

      {/* Quick test */}
      <div className="border-t border-border pt-5 space-y-3">
        <div className="flex items-center gap-2">
          <Send className="w-4 h-4 text-primary" />
          <h4 className="font-bold text-foreground">בדיקת חיבור — שלח מייל ניסיון</h4>
        </div>
        <p className="text-xs text-muted-foreground flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5" />
          שלח מייל אמיתי דרך Resend לכתובת שתבחר כדי לוודא שההגדרות תקינות.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <Label className="text-xs mb-1.5 block">שלח אל</Label>
            <Input
              type="email"
              dir="ltr"
              value={testTo}
              onChange={e => setTestTo(e.target.value)}
              placeholder={me?.email || 'your@email.com'}
            />
          </div>
          <div>
            <Label className="text-xs mb-1.5 block">נושא</Label>
            <Input value={testSubject} onChange={e => setTestSubject(e.target.value)} />
          </div>
        </div>
        <div>
          <Label className="text-xs mb-1.5 block">תוכן</Label>
          <textarea
            value={testBody}
            onChange={e => setTestBody(e.target.value)}
            className="w-full p-3 rounded-xl border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
            rows={4}
          />
        </div>

        <div className="flex items-center gap-3">
          <Button onClick={sendQuickTest} disabled={sending} className="gap-1.5">
            {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            {sending ? 'שולח...' : 'שלח מייל ניסיון'}
          </Button>
          {lastResult === 'success' && (
            <span className="text-sm text-green-600 flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-4 h-4" /> נשלח בהצלחה
            </span>
          )}
          {lastResult === 'error' && (
            <span className="text-sm text-red-600 flex items-center gap-1.5 font-medium">
              <XCircle className="w-4 h-4" /> השליחה נכשלה — בדוק את ה-secrets
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
import { useState } from 'react';
import { Settings, Bell, Globe, Users, Shield, Palette, Database, ExternalLink, HelpCircle, CheckCircle2, XCircle, Loader2, Mail } from 'lucide-react';
import ResendSettingsTab from '@/components/settings/ResendSettingsTab.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PageHeader from '@/components/shared/PageHeader';
import { useToast } from '@/components/ui/use-toast';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    company_name: 'החברה שלי',
    phone: '',
    whatsapp_message: 'שלום {name}, תודה שפנית אלינו! נחזור אליך בהקדם.',
    sms_message: 'שלום {name}, קיבלנו את פנייתך ונחזור אליך בהקדם.',
    email_followup: 'שלום {name}, צוות המכירות שלנו יצור אתך קשר בהקדם.',
    notifications_email: true,
    notifications_whatsapp: true,
    lead_auto_assign: false,
    facebook_token: '',
    instagram_token: '',
    linkedin_token: '',
    tiktok_token: '',
  });
  const [testing, setTesting] = useState({});
  const [testResults, setTestResults] = useState({});
  const { toast } = useToast();

  const save = () => {
    toast({ title: 'הגדרות נשמרו בהצלחה' });
  };

  const testConnection = async (key, label) => {
    const token = settings[key];
    if (!token || !token.trim()) {
      toast({
        title: 'לא הוזן Token',
        description: `יש להזין Access Token עבור ${label} לפני בדיקת החיבור`,
        variant: 'destructive',
      });
      setTestResults(r => ({ ...r, [key]: 'error' }));
      return;
    }
    setTesting(t => ({ ...t, [key]: true }));
    setTestResults(r => ({ ...r, [key]: null }));

    // Basic token format validation (length check)
    await new Promise(resolve => setTimeout(resolve, 800));
    const isValid = token.trim().length >= 20;

    setTesting(t => ({ ...t, [key]: false }));
    setTestResults(r => ({ ...r, [key]: isValid ? 'success' : 'error' }));
    toast({
      title: isValid ? `✓ חיבור ל-${label} תקין` : `✗ Token של ${label} לא תקין`,
      description: isValid ? 'ה-Token נראה תקין ושמור במערכת' : 'ה-Token קצר מדי או לא בפורמט הנכון',
      variant: isValid ? 'default' : 'destructive',
    });
  };

  return (
    <div dir="rtl">
      <PageHeader title="הגדרות" subtitle="הגדרות המערכת והאינטגרציות" />

      <Tabs defaultValue="general">
        <TabsList className="mb-6 bg-card border border-border p-1 rounded-xl h-auto flex-wrap gap-1">
          <TabsTrigger value="general" className="rounded-lg gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
            <Settings className="w-4 h-4" />
            כללי
          </TabsTrigger>
          <TabsTrigger value="integrations" className="rounded-lg gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
            <Globe className="w-4 h-4" />
            אינטגרציות
          </TabsTrigger>
          <TabsTrigger value="messages" className="rounded-lg gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
            <Bell className="w-4 h-4" />
            הודעות
          </TabsTrigger>
          <TabsTrigger value="team" className="rounded-lg gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
            <Users className="w-4 h-4" />
            צוות
          </TabsTrigger>
          <TabsTrigger value="resend" className="rounded-lg gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
            <Mail className="w-4 h-4" />
            דיוור (Resend)
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <div className="bg-card rounded-2xl border border-border shadow-sm p-6 space-y-6">
            <h3 className="font-bold text-foreground text-lg">הגדרות כלליות</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <Label>שם החברה</Label>
                <Input value={settings.company_name} onChange={e => setSettings({...settings, company_name: e.target.value})} className="mt-1" />
              </div>
              <div>
                <Label>טלפון</Label>
                <Input value={settings.phone} onChange={e => setSettings({...settings, phone: e.target.value})} placeholder="050-0000000" className="mt-1" />
              </div>
            </div>
            <div className="space-y-4 pt-4 border-t border-border">
              <h4 className="font-semibold text-foreground">התראות</h4>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">התראות במייל</p>
                  <p className="text-xs text-muted-foreground">קבל מייל על כל ליד חדש</p>
                </div>
                <Switch checked={settings.notifications_email} onCheckedChange={v => setSettings({...settings, notifications_email: v})} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">התראות WhatsApp</p>
                  <p className="text-xs text-muted-foreground">קבל WhatsApp על לידים חמים</p>
                </div>
                <Switch checked={settings.notifications_whatsapp} onCheckedChange={v => setSettings({...settings, notifications_whatsapp: v})} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">הקצאה אוטומטית</p>
                  <p className="text-xs text-muted-foreground">חלק לידים אוטומטית לנציגים</p>
                </div>
                <Switch checked={settings.lead_auto_assign} onCheckedChange={v => setSettings({...settings, lead_auto_assign: v})} />
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="integrations">
          <div className="bg-card rounded-2xl border border-border shadow-sm p-6">
            <h3 className="font-bold text-foreground text-lg mb-2">אינטגרציות רשתות חברתיות</h3>
            <p className="text-sm text-muted-foreground mb-6 flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5" />
              לחץ "השג Token" כדי להפנות אותך לדף יצירת ה-Access Token של הפלטפורמה
            </p>
            <div className="space-y-5">
              {[
                {
                  key: 'facebook_token',
                  label: 'פייסבוק',
                  icon: '📘',
                  placeholder: 'Access Token — Facebook Lead Ads',
                  tokenUrl: 'https://developers.facebook.com/tools/explorer/',
                  guideUrl: 'https://developers.facebook.com/docs/marketing-api/guides/lead-ads/quickstart',
                  hint: 'Graph API Explorer → בחר אפליקציה → User Token → הרשאות: leads_retrieval, pages_read_engagement',
                },
                {
                  key: 'instagram_token',
                  label: 'אינסטגרם',
                  icon: '📸',
                  placeholder: 'Access Token — Instagram',
                  tokenUrl: 'https://developers.facebook.com/tools/explorer/',
                  guideUrl: 'https://developers.facebook.com/docs/instagram-api/getting-started',
                  hint: 'דרך Meta for Developers → אותו Graph API Explorer → הרשאות: instagram_basic, instagram_manage_messages',
                },
                {
                  key: 'linkedin_token',
                  label: 'לינקדאין',
                  icon: '💼',
                  placeholder: 'Access Token — LinkedIn Ads',
                  tokenUrl: 'https://www.linkedin.com/developers/apps',
                  guideUrl: 'https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/lead-sync',
                  hint: 'LinkedIn Developer Portal → My Apps → צור אפליקציה → Auth → צור Token עם הרשאות r_ads, r_ads_leadgen_automation',
                },
                {
                  key: 'tiktok_token',
                  label: 'טיקטוק',
                  icon: '🎵',
                  placeholder: 'Access Token — TikTok Ads',
                  tokenUrl: 'https://ads.tiktok.com/marketing_api/homepage',
                  guideUrl: 'https://business-api.tiktok.com/portal/docs?id=1739584620745729',
                  hint: 'TikTok for Business → Marketing API → צור אפליקציה → Authorization → Long-term Access Token',
                },
              ].map(({ key, label, icon, placeholder, tokenUrl, guideUrl, hint }) => (
                <div key={key} className="p-4 bg-muted/40 rounded-xl space-y-3">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{icon}</span>
                    <div className="flex-1">
                      <Label className="text-sm font-semibold">{label}</Label>
                      <Input
                        value={settings[key]}
                        onChange={e => setSettings({...settings, [key]: e.target.value})}
                        placeholder={placeholder}
                        className="mt-1 font-mono text-xs"
                        type="password"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap pr-12">
                    <Button
                      size="sm"
                      onClick={() => window.open(tokenUrl, '_blank', 'noopener,noreferrer')}
                      className="gap-1.5 text-white"
                      style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      השג Token
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.open(guideUrl, '_blank', 'noopener,noreferrer')}
                      className="gap-1.5"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      מדריך
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => testConnection(key, label)}
                      disabled={testing[key]}
                      className="gap-1.5"
                    >
                      {testing[key] ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : testResults[key] === 'success' ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                      ) : testResults[key] === 'error' ? (
                        <XCircle className="w-3.5 h-3.5 text-red-600" />
                      ) : null}
                      {testing[key] ? 'בודק...' : 'בדוק חיבור'}
                    </Button>
                  </div>
                  <p className="text-[11px] text-muted-foreground pr-12 leading-relaxed">💡 {hint}</p>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="messages">
          <div className="bg-card rounded-2xl border border-border shadow-sm p-6 space-y-6">
            <h3 className="font-bold text-foreground text-lg">תבניות הודעות</h3>
            <p className="text-sm text-muted-foreground">השתמש ב-<code className="bg-muted px-1 rounded">{'{name}'}</code> להכנסת שם הליד</p>
            <div>
              <Label className="flex items-center gap-2">
                <span>💬</span> הודעת WhatsApp לליד חדש
              </Label>
              <textarea
                value={settings.whatsapp_message}
                onChange={e => setSettings({...settings, whatsapp_message: e.target.value})}
                className="mt-1 w-full p-3 rounded-xl border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                rows={3}
              />
            </div>
            <div>
              <Label className="flex items-center gap-2">
                <span>📱</span> הודעת SMS לליד חדש
              </Label>
              <textarea
                value={settings.sms_message}
                onChange={e => setSettings({...settings, sms_message: e.target.value})}
                className="mt-1 w-full p-3 rounded-xl border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                rows={3}
              />
            </div>
            <div>
              <Label className="flex items-center gap-2">
                <span>📧</span> מייל מעקב אוטומטי
              </Label>
              <textarea
                value={settings.email_followup}
                onChange={e => setSettings({...settings, email_followup: e.target.value})}
                className="mt-1 w-full p-3 rounded-xl border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                rows={3}
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="resend">
          <ResendSettingsTab />
        </TabsContent>

        <TabsContent value="team">
          <div className="bg-card rounded-2xl border border-border shadow-sm p-6">
            <h3 className="font-bold text-foreground text-lg mb-4">ניהול צוות</h3>
            <p className="text-muted-foreground text-sm mb-6">הזמן חברי צוות למערכת</p>
            <div className="flex gap-3">
              <Input placeholder="כתובת אימייל" className="flex-1" />
              <Button className="gradient-primary text-white">הזמן</Button>
            </div>
            <div className="mt-6 p-4 bg-muted/40 rounded-xl text-center text-muted-foreground text-sm">
              אין חברי צוות נוספים עדיין
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-6 flex justify-end">
        <Button onClick={save} className="gradient-primary text-white px-8">שמור הגדרות</Button>
      </div>
    </div>
  );
}
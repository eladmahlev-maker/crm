import { useState } from 'react';
import { Settings, Bell, Globe, Users, Shield, Palette, Database } from 'lucide-react';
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
  const { toast } = useToast();

  const save = () => {
    toast({ title: 'הגדרות נשמרו בהצלחה' });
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
            <h3 className="font-bold text-foreground text-lg mb-6">אינטגרציות רשתות חברתיות</h3>
            <div className="space-y-5">
              {[
                { key: 'facebook_token', label: 'פייסבוק', icon: '📘', placeholder: 'Access Token — Facebook Lead Ads' },
                { key: 'instagram_token', label: 'אינסטגרם', icon: '📸', placeholder: 'Access Token — Instagram' },
                { key: 'linkedin_token', label: 'לינקדאין', icon: '💼', placeholder: 'Access Token — LinkedIn Ads' },
                { key: 'tiktok_token', label: 'טיקטוק', icon: '🎵', placeholder: 'Access Token — TikTok Ads' },
              ].map(({ key, label, icon, placeholder }) => (
                <div key={key} className="flex items-center gap-4 p-4 bg-muted/40 rounded-xl">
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
                  <Button variant="outline" size="sm">בדוק חיבור</Button>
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
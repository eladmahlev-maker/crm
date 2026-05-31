import { useState, useEffect } from 'react';
import { Globe, Loader2, Info, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';

const PLATFORM_CNAME = 'proxy.base44.app';

export default function StepDomain({ onNext, onBack, onSkip }) {
  const [domain, setDomain] = useState('');
  const [profileId, setProfileId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    (async () => {
      const profiles = await base44.entities.BusinessProfile.list();
      // Try to auto-detect the app's domain from the current browser URL
      const currentHost = typeof window !== 'undefined' ? window.location.hostname : '';
      const isBase44Preview = currentHost.includes('base44.app') || currentHost === 'localhost';
      const autoDetected = !isBase44Preview ? currentHost.replace(/^www\./, '') : '';

      if (profiles?.[0]) {
        setProfileId(profiles[0].id);
        setDomain(profiles[0].primary_domain || autoDetected || '');
      } else if (autoDetected) {
        setDomain(autoDetected);
      }
      setLoading(false);
    })();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    const cleanDomain = domain.trim().replace(/^https?:\/\//, '').replace(/\/$/, '');

    // Save to business profile
    if (profileId) {
      await base44.entities.BusinessProfile.update(profileId, { primary_domain: cleanDomain });
    }

    // Find or create the main website
    const websites = await base44.entities.Website.list();
    let mainWebsite = websites?.[0];

    if (mainWebsite) {
      await base44.entities.Website.update(mainWebsite.id, { custom_domain: cleanDomain });
    } else {
      mainWebsite = await base44.entities.Website.create({
        name: cleanDomain || 'האתר שלי',
        type: 'website',
        custom_domain: cleanDomain,
        is_published: false,
        views: 0,
      });
    }

    if (profileId && mainWebsite) {
      await base44.entities.BusinessProfile.update(profileId, { main_website_id: mainWebsite.id });
    }

    setSaving(false);
    toast({ title: 'הדומיין נשמר!', description: 'זכור להגדיר את רשומת ה-DNS' });
    onNext();
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const cleanDomain = domain.trim().replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div className="max-w-3xl mx-auto py-4">
      <div className="text-center mb-8">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center bg-blue-100">
          <Globe className="w-7 h-7 text-blue-600" />
        </div>
        <h2 className="text-2xl md:text-3xl font-black text-foreground mb-2">חיבור הדומיין הראשי</h2>
        <p className="text-muted-foreground">הדומיין שלך — הלב של המערכת</p>
      </div>

      <div className="bg-card border border-border rounded-3xl p-5 md:p-7 mb-4">
        <Label className="text-sm font-semibold mb-1.5 block">הדומיין הראשי</Label>
        <Input
          value={domain}
          onChange={e => setDomain(e.target.value)}
          placeholder="example.com"
          dir="ltr"
          className="text-base"
        />
        <p className="text-xs text-muted-foreground mt-2">
          ללא https:// וללא www — לדוגמה: <strong>eladmahlev.com</strong>
        </p>
        {domain && (
          <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            זוהה אוטומטית מהאפליקציה שלך
          </p>
        )}
      </div>

      {/* Admin access tip */}
      {cleanDomain && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-4">
          <p className="text-xs font-bold text-emerald-900 mb-1">🔐 גישה לניהול המערכת</p>
          <p className="text-xs text-emerald-800">
            תוכל תמיד להתחבר ולנהל את המערכת דרך:{' '}
            <code className="bg-white px-2 py-0.5 rounded font-mono" dir="ltr">{cleanDomain}/admin</code>
          </p>
        </div>
      )}

      {/* Link structure preview */}
      {cleanDomain && (
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 mb-4">
          <p className="text-xs font-bold text-foreground mb-2">🔗 כך ייראו הקישורים שלך:</p>
          <div className="space-y-1.5 text-xs font-mono" dir="ltr">
            <div className="flex justify-between items-center bg-card rounded-lg px-3 py-1.5 border border-border">
              <span className="text-foreground">{cleanDomain}/</span>
              <span className="text-muted-foreground text-[10px] font-sans">האתר הראשי</span>
            </div>
            <div className="flex justify-between items-center bg-card rounded-lg px-3 py-1.5 border border-border">
              <span className="text-foreground">{cleanDomain}/go360</span>
              <span className="text-muted-foreground text-[10px] font-sans">דף נחיתה</span>
            </div>
            <div className="flex justify-between items-center bg-card rounded-lg px-3 py-1.5 border border-border">
              <span className="text-foreground">{cleanDomain}/courses/[name]</span>
              <span className="text-muted-foreground text-[10px] font-sans">דפי קורסים</span>
            </div>
            <div className="flex justify-between items-center bg-card rounded-lg px-3 py-1.5 border border-border">
              <span className="text-foreground">{cleanDomain}/bio/[user]</span>
              <span className="text-muted-foreground text-[10px] font-sans">דפי ביו</span>
            </div>
          </div>
        </div>
      )}

      {/* DNS Instructions */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6">
        <div className="flex items-start gap-2 mb-3">
          <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-amber-900 mb-1">הגדרת DNS</p>
            <p className="text-xs text-amber-800">
              אצל רשם הדומיינים שלך (GoDaddy, Namecheap וכו'), הוסף רשומת CNAME:
            </p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-3 font-mono text-xs space-y-1" dir="ltr">
          <div>Type: <strong>CNAME</strong></div>
          <div>Name: <strong>www</strong> (או @ לדומיין ראשי)</div>
          <div>Value: <strong>{PLATFORM_CNAME}</strong></div>
        </div>
        <p className="text-xs text-amber-700 mt-2">⏱️ התפשטות לוקחת 15 דקות עד 48 שעות</p>
      </div>

      <div className="flex gap-3 justify-between items-center">
        <Button variant="outline" onClick={onBack}>← חזרה</Button>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={onSkip} className="text-muted-foreground">
            דלג כרגע
          </Button>
          <Button
            onClick={handleSave}
            disabled={saving || !domain.trim()}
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
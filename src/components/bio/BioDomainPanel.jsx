import { useState } from 'react';
import { Globe, Link, CheckCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';
import DomainManager from '@/components/shared/DomainManager';

const PLATFORM_DOMAIN = 'wiserpage.com';

export default function BioDomainPanel({ page, onChange }) {
  const [usePlatform, setUsePlatform] = useState(page.use_platform_domain !== false);
  const [username, setUsername] = useState(page.username || '');
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const saveUsername = async () => {
    const slug = username.toLowerCase().replace(/[^a-z0-9-]/g, '');
    setSaving(true);
    await base44.entities.BioPage.update(page.id, { username: slug, use_platform_domain: true });
    onChange(p => ({ ...p, username: slug, use_platform_domain: true }));
    setSaving(false);
    toast({ title: 'שם המשתמש עודכן!' });
  };

  const switchMode = (platform) => {
    setUsePlatform(platform);
    onChange(p => ({ ...p, use_platform_domain: platform }));
    base44.entities.BioPage.update(page.id, { use_platform_domain: platform });
  };

  return (
    <div className="space-y-5">
      {/* Mode selector */}
      <div>
        <p className="text-xs font-bold text-foreground mb-3">סוג דומיין</p>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => switchMode(true)}
            className={`p-3 rounded-xl border-2 text-center transition-all ${usePlatform ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/40'}`}
          >
            <Globe className={`w-5 h-5 mx-auto mb-1.5 ${usePlatform ? 'text-primary' : 'text-muted-foreground'}`} />
            <p className={`text-xs font-bold ${usePlatform ? 'text-primary' : 'text-foreground'}`}>דומיין המערכת</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">wiserpage.com/שם</p>
          </button>
          <button
            onClick={() => switchMode(false)}
            className={`p-3 rounded-xl border-2 text-center transition-all ${!usePlatform ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/40'}`}
          >
            <Link className={`w-5 h-5 mx-auto mb-1.5 ${!usePlatform ? 'text-primary' : 'text-muted-foreground'}`} />
            <p className={`text-xs font-bold ${!usePlatform ? 'text-primary' : 'text-foreground'}`}>דומיין מותאם</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">mysite.com</p>
          </button>
        </div>
      </div>

      {/* Platform domain */}
      {usePlatform && (
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground block">שם המשתמש שלך</Label>
          <div className="flex items-center gap-0 border border-border rounded-xl overflow-hidden">
            <span className="bg-muted px-3 py-2 text-xs text-muted-foreground border-l border-border shrink-0">{PLATFORM_DOMAIN}/</span>
            <Input
              value={username}
              onChange={e => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
              className="border-0 rounded-none focus-visible:ring-0 text-sm h-9"
              dir="ltr"
              placeholder="elad"
            />
          </div>
          <Button size="sm" onClick={saveUsername} disabled={saving || !username.trim()} style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }} className="w-full h-8 text-xs">
            {saving ? 'שומר...' : 'עדכן שם משתמש'}
          </Button>
          {page.username && (
            <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-3 py-2">
              <CheckCircle className="w-3.5 h-3.5 text-green-600 shrink-0" />
              <p className="text-xs text-green-700 font-medium">{PLATFORM_DOMAIN}/{page.username}</p>
            </div>
          )}
        </div>
      )}

      {/* Custom domain */}
      {!usePlatform && (
        <DomainManager
          entityName="BioPage"
          entityId={page.id}
          currentDomain={page.custom_domain}
          onSaved={(domain) => onChange(p => ({ ...p, custom_domain: domain }))}
        />
      )}
    </div>
  );
}
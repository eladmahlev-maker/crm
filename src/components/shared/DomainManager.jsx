import { useState } from 'react';
import { Globe, Copy, CheckCircle, AlertCircle, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';

// The CNAME target for this platform
const PLATFORM_CNAME = 'proxy.base44.app';

export default function DomainManager({ entityName, entityId, currentDomain, onSaved }) {
  const [domain, setDomain] = useState(currentDomain || '');
  const [saving, setSaving] = useState(false);
  const [showInstructions, setShowInstructions] = useState(!!currentDomain);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const saveDomain = async () => {
    setSaving(true);
    const cleanDomain = domain.trim().replace(/^https?:\/\//, '').replace(/\/$/, '');
    await base44.entities[entityName].update(entityId, { custom_domain: cleanDomain });
    setSaving(false);
    setDomain(cleanDomain);
    setShowInstructions(true);
    toast({ title: 'הדומיין נשמר! עקוב אחר ההנחיות להגדרת ה-DNS.' });
    if (onSaved) onSaved(cleanDomain);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const cleanDomain = domain.trim().replace(/^https?:\/\//, '').replace(/\/$/, '');
  const isSubdomain = cleanDomain.split('.').length > 2;

  return (
    <div className="border border-border rounded-2xl overflow-hidden" dir="rtl">
      <div className="flex items-center gap-3 px-4 py-3 bg-muted/30 border-b border-border">
        <Globe className="w-4 h-4 text-primary" />
        <span className="text-sm font-semibold text-foreground">דומיין מותאם אישית</span>
        {currentDomain && (
          <span className="mr-auto text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold flex items-center gap-1">
            <CheckCircle className="w-3 h-3" /> מוגדר
          </span>
        )}
      </div>

      <div className="p-4 space-y-4">
        <div>
          <Label className="text-xs text-muted-foreground mb-1.5 block">כתובת הדומיין</Label>
          <div className="flex gap-2">
            <Input
              value={domain}
              onChange={e => setDomain(e.target.value)}
              placeholder="mysite.com או course.mysite.com"
              dir="ltr"
              className="flex-1"
            />
            <Button
              onClick={saveDomain}
              disabled={saving || !domain.trim()}
              style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
              className="shrink-0"
            >
              {saving ? 'שומר...' : 'שמור'}
            </Button>
          </div>
          <p className="text-[11px] text-muted-foreground mt-1.5">
            ניתן להשתמש בדומיין ראשי (mysite.com) או תת-דומיין (course.mysite.com)
          </p>
        </div>

        {/* DNS Instructions */}
        {showInstructions && cleanDomain && (
          <div className="border border-primary/20 rounded-xl overflow-hidden bg-primary/5">
            <button
              onClick={() => setShowInstructions(v => !v)}
              className="w-full flex items-center gap-2 px-4 py-3 text-right hover:bg-primary/10 transition-colors"
            >
              <span className="text-sm font-semibold text-primary flex-1">📋 הנחיות הגדרת DNS</span>
              {showInstructions ? <ChevronUp className="w-4 h-4 text-primary" /> : <ChevronDown className="w-4 h-4 text-primary" />}
            </button>

            <div className="px-4 pb-4 space-y-4 border-t border-primary/20">
              <p className="text-xs text-muted-foreground pt-3">
                פתח את לוח הניהול של רשם הדומיינים שלך (GoDaddy, Google Domains, Namecheap וכו׳) ובצע את השלבים הבאים:
              </p>

              {/* Step 1 */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-foreground">שלב 1 — הוסף רשומת CNAME:</p>
                <div className="bg-card border border-border rounded-xl overflow-hidden">
                  <table className="w-full text-xs">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="text-right px-3 py-2 font-semibold text-muted-foreground">סוג</th>
                        <th className="text-right px-3 py-2 font-semibold text-muted-foreground">שם / מארח</th>
                        <th className="text-right px-3 py-2 font-semibold text-muted-foreground">ערך / יעד</th>
                        <th className="text-right px-3 py-2 font-semibold text-muted-foreground">TTL</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-border">
                        <td className="px-3 py-2.5 font-mono font-bold text-indigo-600">CNAME</td>
                        <td className="px-3 py-2.5 font-mono text-foreground">
                          {isSubdomain
                            ? cleanDomain.split('.')[0]
                            : 'www'}
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-foreground">{PLATFORM_CNAME}</span>
                            <button
                              onClick={() => copyToClipboard(PLATFORM_CNAME)}
                              className="text-muted-foreground hover:text-primary transition-colors"
                              title="העתק"
                            >
                              {copied ? <CheckCircle className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </td>
                        <td className="px-3 py-2.5 text-muted-foreground">3600</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Step 2 - root domain */}
              {!isSubdomain && (
                <div className="space-y-2">
                  <p className="text-xs font-bold text-foreground">שלב 2 — הפניית דומיין ראשי (אם רוצים שגם mysite.com יעבוד ללא www):</p>
                  <div className="bg-muted/40 rounded-xl p-3 text-xs text-muted-foreground">
                    <p>אצל רוב רשמי הדומיינים ניתן להגדיר <strong className="text-foreground">"URL Redirect" / "URL Forward"</strong> מהדומיין הראשי ({cleanDomain}) לכתובת www.{cleanDomain}.</p>
                  </div>
                </div>
              )}

              {/* Warning */}
              <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-3">
                <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-amber-700">זמן התפשטות DNS</p>
                  <p className="text-xs text-amber-600 mt-0.5">
                    שינויי DNS לוקחים בין 15 דקות ל-48 שעות להתפשט. אל תיבהל אם הדומיין לא עובד מיד.
                  </p>
                </div>
              </div>

              <a
                href="https://www.namecheap.com/support/knowledgebase/article.aspx/9645/2208/how-do-i-link-my-domain-to-my-website/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-primary hover:underline"
              >
                <ExternalLink className="w-3 h-3" />
                מדריך: כיצד להגדיר CNAME אצל רשמי דומיינים נפוצים
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
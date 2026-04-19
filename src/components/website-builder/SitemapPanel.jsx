import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Map, Copy, Check, RefreshCw } from 'lucide-react';

export default function SitemapPanel({ website, pages }) {
  const [domain, setDomain] = useState(website?.domain ? `https://${website.domain}` : '');
  const [sitemap, setSitemap] = useState('');
  const [copied, setCopied] = useState(false);

  const generate = () => {
    const base = domain.replace(/\/$/, '') || 'https://yoursite.com';
    const today = new Date().toISOString().split('T')[0];

    const urls = [
      { loc: base, priority: '1.0', changefreq: 'weekly' },
      ...(pages || [])
        .filter(p => p.is_published && p.slug && p.headline !== '__external_link__')
        .map(p => ({
          loc: `${base}/${p.slug}`,
          priority: p.page_type === 'home' ? '1.0' : '0.8',
          changefreq: p.page_type === 'blog_post' ? 'monthly' : 'weekly',
          lastmod: p.updated_date ? p.updated_date.split('T')[0] : today,
        })),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod || today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

    setSitemap(xml);
  };

  const copy = () => {
    navigator.clipboard.writeText(sitemap);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const publishedCount = (pages || []).filter(p => p.is_published).length;

  return (
    <div className="flex flex-col h-full overflow-y-auto" dir="rtl">
      <div className="p-3 space-y-3">

        <div className="bg-gray-800/40 border border-gray-700/50 rounded-xl p-3 space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">דפים שיכללו</span>
            <span className="text-indigo-400 font-bold">{publishedCount + 1}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">פורמט</span>
            <span className="text-gray-300">XML Sitemap</span>
          </div>
        </div>

        <div>
          <Label className="text-xs text-gray-400 mb-1 block">דומיין האתר</Label>
          <Input
            value={domain}
            onChange={e => setDomain(e.target.value)}
            placeholder="https://yoursite.com"
            className="h-7 text-xs bg-gray-800 border-gray-700 text-white placeholder:text-gray-600"
            dir="ltr"
          />
        </div>

        <Button onClick={generate} size="sm" className="w-full h-8 text-xs gap-1.5" style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
          <Map className="w-3.5 h-3.5" />
          צור Sitemap
        </Button>

        {sitemap && (
          <div>
            <div className="flex items-center justify-between mb-1">
              <Label className="text-xs text-gray-400">sitemap.xml</Label>
              <div className="flex gap-2">
                <button onClick={generate} className="text-xs text-gray-500 hover:text-gray-300 flex items-center gap-1">
                  <RefreshCw className="w-3 h-3" /> רענן
                </button>
                <button onClick={copy} className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300">
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'הועתק!' : 'העתק'}
                </button>
              </div>
            </div>
            <pre className="bg-gray-950 border border-gray-700 rounded-xl p-3 text-[10px] text-green-400 overflow-x-auto whitespace-pre font-mono max-h-64">
              {sitemap}
            </pre>
            <p className="text-[10px] text-gray-600 mt-2">שמור את הקובץ בשם <span className="text-gray-400">sitemap.xml</span> בתיקיית הבסיס של האתר, ורשום אותו ב-Google Search Console.</p>
          </div>
        )}
      </div>
    </div>
  );
}
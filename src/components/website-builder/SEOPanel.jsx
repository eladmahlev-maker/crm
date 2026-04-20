import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Search, Globe, Share2, Upload, ImageIcon, Tag, Shield, Link } from 'lucide-react';

export default function SEOPanel({ activePage, website, onSaved }) {
  const [data, setData] = useState({
    headline: activePage?.headline || '',
    meta_description: activePage?.meta_description || '',
    og_title: activePage?.og_title || '',
    og_description: activePage?.og_description || '',
    og_image: activePage?.og_image || '',
    keywords: activePage?.keywords || '',
    canonical_url: activePage?.canonical_url || '',
    robots: activePage?.robots || 'index, follow',
    schema_type: activePage?.schema_type || 'WebPage',
  });
  const [saving, setSaving] = useState(false);
  const [faviconUrl, setFaviconUrl] = useState(website?.favicon_url || '');
  const [uploadingFavicon, setUploadingFavicon] = useState(false);

  const uploadFavicon = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingFavicon(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    setFaviconUrl(file_url);
    await base44.entities.Website.update(website.id, { favicon_url: file_url });
    setUploadingFavicon(false);
  };

  const save = async () => {
    setSaving(true);
    await base44.entities.Page.update(activePage.id, data);
    onSaved && onSaved(data);
    setSaving(false);
  };

  const charCount = data.meta_description?.length || 0;
  const titleCount = data.headline?.length || 0;

  return (
    <div className="flex flex-col h-full overflow-y-auto" dir="rtl">
      <div className="p-3 space-y-4">

        {/* Google Preview */}
        <div className="bg-white rounded-xl border border-gray-200 p-3">
          <p className="text-[10px] font-bold text-gray-400 uppercase mb-2 flex items-center gap-1">
            <Search className="w-3 h-3" /> תצוגה מקדימה בגוגל
          </p>
          <div className="text-blue-600 text-sm font-medium truncate">{data.headline || activePage?.title || 'כותרת הדף'}</div>
          <div className="text-green-700 text-xs truncate">{website?.domain || 'yoursite.com'}</div>
          <div className="text-gray-600 text-xs mt-0.5 line-clamp-2">{data.meta_description || 'תיאור הדף יופיע כאן...'}</div>
        </div>

        {/* SEO Title */}
        <div>
          <Label className="text-xs text-gray-400 mb-1 block">כותרת SEO <span className={`${titleCount > 60 ? 'text-red-500' : 'text-gray-400'}`}>({titleCount}/60)</span></Label>
          <Input
            value={data.headline}
            onChange={e => setData(d => ({ ...d, headline: e.target.value }))}
            placeholder={activePage?.title || 'כותרת לגוגל'}
            className="h-8 text-xs"
          />
        </div>

        {/* Meta Description */}
        <div>
          <Label className="text-xs text-gray-400 mb-1 block">תיאור Meta <span className={`${charCount > 160 ? 'text-red-500' : 'text-gray-400'}`}>({charCount}/160)</span></Label>
          <Textarea
            value={data.meta_description}
            onChange={e => setData(d => ({ ...d, meta_description: e.target.value }))}
            placeholder="תיאור קצר לגוגל..."
            className="text-xs resize-none h-16"
          />
        </div>

        <div className="border-t border-gray-100 pt-3">
          <p className="text-[10px] font-bold text-gray-400 uppercase mb-2 flex items-center gap-1">
            <Share2 className="w-3 h-3" /> Open Graph (שיתוף ברשתות)
          </p>
        </div>

        {/* OG Title */}
        <div>
          <Label className="text-xs text-gray-400 mb-1 block">כותרת לשיתוף</Label>
          <Input
            value={data.og_title}
            onChange={e => setData(d => ({ ...d, og_title: e.target.value }))}
            placeholder="כותרת לפייסבוק/וואטסאפ..."
            className="h-8 text-xs"
          />
        </div>

        {/* OG Description */}
        <div>
          <Label className="text-xs text-gray-400 mb-1 block">תיאור לשיתוף</Label>
          <Textarea
            value={data.og_description}
            onChange={e => setData(d => ({ ...d, og_description: e.target.value }))}
            placeholder="תיאור לשיתוף ברשתות..."
            className="text-xs resize-none h-14"
          />
        </div>

        {/* OG Image */}
        <div>
          <Label className="text-xs text-gray-400 mb-1 block">תמונה לשיתוף (URL)</Label>
          <Input
            value={data.og_image}
            onChange={e => setData(d => ({ ...d, og_image: e.target.value }))}
            placeholder="https://..."
            className="h-8 text-xs"
            dir="ltr"
          />
          {data.og_image && (
            <img src={data.og_image} alt="" className="mt-1.5 rounded-lg w-full h-20 object-cover" />
          )}
        </div>

        {/* Keywords */}
        <div className="border-t border-gray-100 pt-3">
          <p className="text-[10px] font-bold text-gray-400 uppercase mb-2 flex items-center gap-1">
            <Tag className="w-3 h-3" /> מילות מפתח וטכני
          </p>
        </div>
        <div>
          <Label className="text-xs text-gray-400 mb-1 block">מילות מפתח (keywords)</Label>
          <Input
            value={data.keywords}
            onChange={e => setData(d => ({ ...d, keywords: e.target.value }))}
            placeholder="שיווק, פרסום, לידים..."
            className="h-8 text-xs"
          />
          <p className="text-[10px] text-gray-400 mt-0.5">הפרד במפסיק</p>
        </div>
        <div>
          <Label className="text-xs text-gray-400 mb-1 block flex items-center gap-1"><Link className="w-3 h-3" /> Canonical URL</Label>
          <Input
            value={data.canonical_url}
            onChange={e => setData(d => ({ ...d, canonical_url: e.target.value }))}
            placeholder="https://yoursite.com/page"
            className="h-8 text-xs"
            dir="ltr"
          />
        </div>
        <div className="flex gap-2">
          <div className="flex-1">
            <Label className="text-xs text-gray-400 mb-1 block flex items-center gap-1"><Shield className="w-3 h-3" /> Robots</Label>
            <select
              value={data.robots}
              onChange={e => setData(d => ({ ...d, robots: e.target.value }))}
              className="w-full h-8 text-xs bg-card border border-input rounded-xl px-2"
            >
              <option value="index, follow">index, follow (ברירת מחדל)</option>
              <option value="noindex, follow">noindex, follow</option>
              <option value="index, nofollow">index, nofollow</option>
              <option value="noindex, nofollow">noindex, nofollow</option>
            </select>
          </div>
          <div className="flex-1">
            <Label className="text-xs text-gray-400 mb-1 block">סוג Schema</Label>
            <select
              value={data.schema_type}
              onChange={e => setData(d => ({ ...d, schema_type: e.target.value }))}
              className="w-full h-8 text-xs bg-card border border-input rounded-xl px-2"
            >
              <option value="WebPage">WebPage</option>
              <option value="LocalBusiness">LocalBusiness</option>
              <option value="Service">Service</option>
              <option value="Product">Product</option>
              <option value="Article">Article</option>
              <option value="FAQPage">FAQPage</option>
            </select>
          </div>
        </div>

        {/* Favicon */}
        <div className="border-t border-gray-100 pt-3">
          <p className="text-[10px] font-bold text-gray-400 uppercase mb-2 flex items-center gap-1">
            <ImageIcon className="w-3 h-3" /> Favicon האתר
          </p>
          <div className="flex items-center gap-2">
            {faviconUrl ? (
              <img src={faviconUrl} alt="favicon" className="w-8 h-8 rounded object-contain border border-gray-200 bg-white p-0.5" />
            ) : (
              <div className="w-8 h-8 rounded border border-dashed border-gray-300 flex items-center justify-center">
                <Globe className="w-4 h-4 text-gray-400" />
              </div>
            )}
            <label className="flex-1">
              <div className={`h-7 text-xs flex items-center justify-center gap-1 rounded-lg border cursor-pointer transition-colors ${uploadingFavicon ? 'border-gray-300 text-gray-400' : 'border-indigo-400/50 text-indigo-400 hover:bg-indigo-50'}`}>
                <Upload className="w-3 h-3" />
                {uploadingFavicon ? 'מעלה...' : 'העלה Favicon (32×32)'}
              </div>
              <input type="file" accept="image/*,.ico" className="hidden" onChange={uploadFavicon} disabled={uploadingFavicon} />
            </label>
          </div>
          {faviconUrl && (
            <Input
              value={faviconUrl}
              onChange={e => setFaviconUrl(e.target.value)}
              className="h-7 text-xs mt-1.5"
              dir="ltr"
              placeholder="URL של ה-Favicon"
            />
          )}
        </div>

        <Button onClick={save} disabled={saving} size="sm" className="w-full h-8 text-xs" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
          {saving ? 'שומר...' : 'שמור הגדרות SEO'}
        </Button>
      </div>
    </div>
  );
}
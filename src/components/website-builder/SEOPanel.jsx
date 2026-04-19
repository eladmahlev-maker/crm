import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Search, Globe, Share2 } from 'lucide-react';

export default function SEOPanel({ activePage, website, onSaved }) {
  const [data, setData] = useState({
    headline: activePage?.headline || '',
    meta_description: activePage?.meta_description || '',
    og_title: activePage?.og_title || '',
    og_description: activePage?.og_description || '',
    og_image: activePage?.og_image || '',
  });
  const [saving, setSaving] = useState(false);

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

        <Button onClick={save} disabled={saving} size="sm" className="w-full h-8 text-xs" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
          {saving ? 'שומר...' : 'שמור הגדרות SEO'}
        </Button>
      </div>
    </div>
  );
}
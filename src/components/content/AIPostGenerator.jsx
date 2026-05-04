import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Wand2, Image as ImageIcon, Copy, Check, Download, Loader2, Sparkles, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';

const PLATFORM_LABELS = {
  facebook: 'פייסבוק',
  instagram: 'אינסטגרם',
  linkedin: 'לינקדאין',
  tiktok: 'טיקטוק',
};

/**
 * AI Post Generator — generates polished post content + optional high-quality image.
 * Provides copy-to-clipboard for the content and download for the image.
 *
 * Props:
 *   topic, setTopic            — controlled topic input
 *   platform                   — current platform (facebook/instagram/...)
 *   title                      — current post title (combined with content for copy)
 *   content                    — current post content (used for "copy ready post")
 *   imageUrl, setImageUrl      — generated image URL
 *   onGenerated({title, content}) — called when AI text is ready
 */
export default function AIPostGenerator({
  topic,
  setTopic,
  platform,
  title,
  content,
  imageUrl,
  setImageUrl,
  onGenerated,
}) {
  const fullText = title ? `${title}\n\n${content || ''}` : (content || '');
  const [generatingText, setGeneratingText] = useState(false);
  const [generatingImage, setGeneratingImage] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const generateText = async () => {
    if (!topic?.trim()) {
      toast({ title: 'הכנס נושא לפני יצירת תוכן', variant: 'destructive' });
      return;
    }
    setGeneratingText(true);
    const res = await base44.integrations.Core.InvokeLLM({
      prompt: `כתוב פוסט מנצח לרשת חברתית בעברית על הנושא: "${topic}".
הפוסט מיועד ל-${PLATFORM_LABELS[platform] || platform}.

דרישות:
- כותרת קצרה ומושכת (hook חזק)
- תוכן מעניין, אישי ומקצועי שגורם לעצירה בגלילה
- שורות קצרות עם רווחים בין פסקאות לקריאות נוחה
- אימוג'ים רלוונטיים בתוך הטקסט
- קריאה לפעולה ברורה בסוף
- 5-8 האשטגים רלוונטיים בעברית או אנגלית בשורה נפרדת בסוף
- הפוסט מותאם לקהל ישראלי

החזר JSON עם: title (כותרת), content (תוכן הפוסט המלא, מוכן להעתקה ופרסום).`,
      response_json_schema: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          content: { type: 'string' },
        },
      },
    });
    onGenerated?.({ title: res.title, content: res.content });
    setGeneratingText(false);
    toast({ title: '✨ תוכן נוצר בהצלחה!' });
  };

  const generateImage = async () => {
    if (!topic?.trim()) {
      toast({ title: 'הכנס נושא לפני יצירת תמונה', variant: 'destructive' });
      return;
    }
    setGeneratingImage(true);
    const prompt = `Professional, eye-catching social media post image for ${PLATFORM_LABELS[platform] || platform}. Topic: "${topic}". High quality, vibrant colors, modern aesthetic, sharp focus, premium look, professional lighting, suitable for marketing. No text overlays, no watermarks. Cinematic, photorealistic, 4K quality.`;
    const res = await base44.integrations.Core.GenerateImage({ prompt });
    setImageUrl(res?.url || '');
    setGeneratingImage(false);
    toast({ title: '🖼️ תמונה נוצרה בהצלחה!' });
  };

  const copyContent = async () => {
    if (!fullText) return;
    await navigator.clipboard.writeText(fullText);
    setCopied(true);
    toast({ title: 'התוכן הועתק! 📋' });
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadImage = async () => {
    if (!imageUrl) return;
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `post-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({ title: 'התמונה הורדה ⬇️' });
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50 rounded-2xl p-4 border border-purple-200/60 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
          <Sparkles className="w-3.5 h-3.5 text-white" />
        </div>
        <p className="text-sm font-bold text-purple-900">יצירת תוכן עם AI</p>
      </div>

      {/* Topic input */}
      <Input
        value={topic}
        onChange={e => setTopic(e.target.value)}
        placeholder="נושא הפוסט (למשל: השקת מוצר חדש, טיפים לעסק, מבצע...)"
        className="bg-white border-purple-200 mb-2.5"
      />

      {/* Action buttons */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <Button
          type="button"
          onClick={generateText}
          disabled={generatingText}
          className="gap-1.5 text-white h-9"
          style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
        >
          {generatingText ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Wand2 className="w-3.5 h-3.5" />}
          {generatingText ? 'יוצר טקסט...' : 'צור טקסט'}
        </Button>
        <Button
          type="button"
          onClick={generateImage}
          disabled={generatingImage}
          variant="outline"
          className="gap-1.5 border-purple-300 bg-white hover:bg-purple-50 h-9"
        >
          {generatingImage ? <Loader2 className="w-3.5 h-3.5 animate-spin text-purple-600" /> : <ImageIcon className="w-3.5 h-3.5 text-purple-600" />}
          <span className="text-purple-700 font-semibold">{generatingImage ? 'יוצר תמונה...' : 'צור תמונה'}</span>
        </Button>
      </div>

      {/* Image preview */}
      {imageUrl && (
        <div className="mb-3 relative group">
          <div className="rounded-xl overflow-hidden border border-purple-200 bg-white shadow-sm">
            <img src={imageUrl} alt="תמונת הפוסט" className="w-full h-48 object-cover" />
          </div>
          <button
            type="button"
            onClick={() => setImageUrl('')}
            className="absolute top-2 left-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-all opacity-0 group-hover:opacity-100"
            title="הסר תמונה"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <Button
            type="button"
            onClick={downloadImage}
            size="sm"
            className="absolute bottom-2 right-2 gap-1.5 bg-white/95 hover:bg-white text-purple-700 border border-purple-200 shadow-md"
          >
            <Download className="w-3.5 h-3.5" />
            הורד תמונה
          </Button>
        </div>
      )}

      {/* Ready-to-publish content preview + copy */}
      {fullText && (
        <div className="bg-white rounded-xl border border-purple-200 overflow-hidden">
          <div className="flex items-center justify-between px-3 py-2 bg-purple-50/60 border-b border-purple-100">
            <span className="text-xs font-semibold text-purple-700">📋 מוכן להעתקה ופרסום</span>
            <Button
              type="button"
              onClick={copyContent}
              size="sm"
              variant="ghost"
              className="h-7 gap-1.5 text-purple-700 hover:bg-purple-100"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'הועתק!' : 'העתק'}
            </Button>
          </div>
          <pre className="p-3 text-sm text-foreground whitespace-pre-wrap font-sans max-h-48 overflow-y-auto leading-relaxed">
            {fullText}
          </pre>
        </div>
      )}
    </div>
  );
}
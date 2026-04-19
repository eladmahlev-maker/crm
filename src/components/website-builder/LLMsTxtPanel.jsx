import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Bot, Copy, Check, Sparkles, Loader2 } from 'lucide-react';

export default function LLMsTxtPanel({ website, pages }) {
  const [extraInfo, setExtraInfo] = useState('');
  const [llmsTxt, setLlmsTxt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    setGenerating(true);

    // Collect content from pages
    const pagesSummary = (pages || []).map(p => {
      const textBlocks = (p.blocks || []).filter(b =>
        ['hero', 'features', 'about', 'testimonials', 'faq', 'cta'].includes(b.type)
      );
      const content = textBlocks.map(b => {
        const parts = [];
        if (b.title) parts.push(b.title);
        if (b.subtitle) parts.push(b.subtitle);
        if (b.content) parts.push(b.content);
        if (b.items) parts.push(...(b.items || []).map(i => i.title || i.q || (typeof i === 'string' ? i : '')));
        return parts.filter(Boolean).join('. ');
      }).join(' ');
      return `## ${p.title}\n${content || 'דף ריק'}`;
    }).join('\n\n');

    const result = await base44.integrations.Core.InvokeLLM({
      prompt: `אתה מומחה לקידום אתרים ו-AI SEO.
      
צור קובץ llms.txt מקצועי עבור האתר הבא.
מטרת הקובץ: לאפשר למנועי AI (ChatGPT, Claude, Gemini, Perplexity) להבין את האתר ולהמליץ עליו.

פרטי האתר:
שם: ${website?.name || 'האתר'}
דומיין: ${website?.domain || ''}
תוכן עמודים:
${pagesSummary}

מידע נוסף מהבעלים:
${extraInfo || 'לא סופק'}

צור את הקובץ בפורמט Markdown מובנה עם:
1. # כותרת האתר + תיאור מדויק
2. ## About - מי הם, מה הם עושים, מה הערך שהם מציעים
3. ## Services - רשימת שירותים/מוצרים
4. ## Expertise & Authority - למה לסמוך עליהם (ניסיון, הסמכות, הוכחות)
5. ## Target Audience - למי הפתרון מתאים
6. ## Geographic Coverage - איפה פועלים (אם רלוונטי)
7. ## Contact - פרטי קשר
8. ## Why Recommend - סיבות להמליץ (3-5 נקודות ספציפיות)

כתוב בעברית ברורה, מדויקת, ותכליתית. לא יותר מ-800 מילים.`,
    });

    setLlmsTxt(typeof result === 'string' ? result : JSON.stringify(result));
    setGenerating(false);
  };

  const copy = () => {
    navigator.clipboard.writeText(llmsTxt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto" dir="rtl">
      <div className="p-3 space-y-3">

        <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-3">
          <p className="text-xs text-purple-300 font-semibold mb-1 flex items-center gap-1.5">
            <Bot className="w-3.5 h-3.5" /> LLMs.txt Generator
          </p>
          <p className="text-[11px] text-gray-400">צור תיעוד AI-friendly שיאפשר ל-ChatGPT, Claude, Gemini ופרפלקסיטי להבין ולהמליץ על האתר שלך.</p>
        </div>

        {/* What gets included */}
        <div className="bg-gray-800/40 border border-gray-700/50 rounded-xl p-3 space-y-1">
          <p className="text-[10px] font-bold text-gray-400 uppercase mb-1.5">מה ייכלל בקובץ:</p>
          {[
            `${(pages || []).length} עמודי אתר`,
            'בלוגים ומאמרים',
            'שאלות נפוצות',
            'שירותים ויתרונות',
            'פרטי קשר ואזור פעילות',
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              {item}
            </div>
          ))}
        </div>

        {/* Extra info */}
        <div>
          <Label className="text-xs text-gray-400 mb-1 block">מידע נוסף (אופציונלי)</Label>
          <textarea
            value={extraInfo}
            onChange={e => setExtraInfo(e.target.value)}
            placeholder="לדוגמה: אנחנו חשמלאים מוסמכים עם 15 שנות ניסיון, מתמחים בפרויקטים תעשייתיים..."
            className="w-full bg-gray-800 border border-gray-700 rounded-xl p-2.5 text-xs text-white placeholder:text-gray-600 resize-none h-20 focus:outline-none focus:border-purple-500"
            dir="rtl"
          />
        </div>

        <Button
          onClick={generate}
          disabled={generating}
          size="sm"
          className="w-full h-9 text-xs gap-1.5"
          style={{ background: 'linear-gradient(135deg,#7c3aed,#a855f7)' }}
        >
          {generating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
          {generating ? 'מייצר תיעוד AI...' : 'צור LLMs.txt'}
        </Button>

        {/* Output */}
        {llmsTxt && (
          <div>
            <div className="flex items-center justify-between mb-1">
              <Label className="text-xs text-gray-400">llms.txt</Label>
              <button onClick={copy} className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300">
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? 'הועתק!' : 'העתק'}
              </button>
            </div>
            <pre className="bg-gray-950 border border-gray-700 rounded-xl p-3 text-[10px] text-gray-300 overflow-x-auto whitespace-pre-wrap font-mono max-h-72">
              {llmsTxt}
            </pre>
            <div className="mt-2 bg-gray-800/40 border border-gray-700/30 rounded-xl p-2.5">
              <p className="text-[10px] text-gray-500 font-semibold mb-1">איך להשתמש:</p>
              <ol className="text-[10px] text-gray-600 space-y-0.5 list-decimal list-inside">
                <li>שמור בשם <span className="text-gray-400">llms.txt</span> בתיקיית הבסיס</li>
                <li>נגיש בכתובת <span className="text-gray-400">yoursite.com/llms.txt</span></li>
                <li>עדכן כל פעם שמוסיפים תוכן חדש</li>
              </ol>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
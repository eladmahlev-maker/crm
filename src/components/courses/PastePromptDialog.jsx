import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { X, Zap } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

export default function PastePromptDialog({ open, onClose, onPromptPasted }) {
  const [prompt, setPrompt] = useState('');
  const [pasting, setPasting] = useState(false);
  const { toast } = useToast();

  const handlePaste = () => {
    if (!prompt.trim()) {
      toast({ title: 'אנא הדבק פרומפט קודם' });
      return;
    }

    if (prompt.length < 100) {
      toast({ title: 'הפרומפט קצר מדי. ודא שהעתקת אותו כמו שצריך' });
      return;
    }

    setPasting(true);
    setTimeout(() => {
      onPromptPasted(prompt);
      setPrompt('');
      setPasting(false);
      onClose();
      toast({ title: 'הפרומפט הדבוק בהצלחה!' });
    }, 500);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" dir="rtl">
      <div className="bg-card rounded-2xl max-w-2xl w-full flex flex-col border border-border">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            <h2 className="font-bold text-foreground text-lg">הדבק פרומפט מותאם</h2>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-900 font-medium mb-2">איך זה עובד:</p>
            <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
              <li>הלכת ל-ChatGPT עם הפרומפט שלנו</li>
              <li>ChatGPT שאל אותך שאלות ויצר לך פרומפט חדש</li>
              <li>העתק את הפרומפט החדש מ-ChatGPT</li>
              <li>הדבק אותו למטה בתיבה</li>
              <li>AI שלנו יבנה את דף הקורס עם הפרומפט המדויק שלך</li>
            </ol>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              הדבק את הפרומפט כאן:
            </label>
            <Textarea
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder="צור דף מכירה ברמת WORLD CLASS עם JSON של בלוקים..."
              className="resize-none h-64 text-sm font-mono"
              dir="ltr"
              autoFocus
            />
            <p className="text-xs text-muted-foreground mt-2">
              העתק את הטקסט המלא מ-ChatGPT - התחל מ"צור דף מכירה..." עד הסוף.
            </p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <p className="text-xs text-green-900">
              ✅ <strong>למה זה טוב:</strong> כשתוכל לכתוב את הפרומפט בעצמך (או עם ChatGPT), AI שלנו יקבל הנחיות הרבה יותר ברורות ויחזיר לך דף מדהים.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-2 p-6 border-t border-border shrink-0">
          <Button
            onClick={handlePaste}
            disabled={pasting || !prompt.trim()}
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
            className="flex-1 gap-2"
          >
            <Zap className="w-4 h-4" />
            {pasting ? 'עוברים לעיצוב...' : 'הדבק ויצור דף'}
          </Button>
          <Button onClick={onClose} variant="outline" className="flex-1">
            ביטול
          </Button>
        </div>
      </div>
    </div>
  );
}
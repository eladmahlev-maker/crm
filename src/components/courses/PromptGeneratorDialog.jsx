import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Copy, X, Sparkles } from 'lucide-react';
import { SYSTEM_PROMPT } from '@/utils/coursePromptGenerator';
import { useToast } from '@/components/ui/use-toast';

export default function PromptGeneratorDialog({ open, onClose }) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(SYSTEM_PROMPT);
    setCopied(true);
    toast({ title: 'הפרומפט הועתק!' });
    setTimeout(() => setCopied(false), 2000);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" dir="rtl">
      <div className="bg-card rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col border border-border">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="font-bold text-foreground text-lg">יוצר פרומפט ל-AI</h2>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-900 font-medium mb-2">איך להשתמש בפרומפט הזה:</p>
            <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
              <li>העתק את הפרומפט למטה</li>
              <li>הוא לתוך <strong>ChatGPT</strong> (https://chatgpt.com/)</li>
              <li>ChatGPT ישאל אותך שאלות - ענה בפירוט</li>
              <li>קבל את הפרומפט המותאם אישית שנוצר</li>
              <li>הדבק אותו בחזרה לוויזרד הקורסים שלנו</li>
            </ol>
          </div>

          <div className="bg-muted rounded-xl p-4 font-mono text-xs whitespace-pre-wrap overflow-hidden max-h-96 overflow-y-auto border border-border">
            {SYSTEM_PROMPT}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="text-xs text-amber-900">
              💡 <strong>טיפ:</strong> החתק את הטקסט המלא למעלה, לא חלק ממנו. ה-ChatGPT צריך את כל ההנחיות כדי לעבוד כראוי.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-2 p-6 border-t border-border shrink-0">
          <Button onClick={handleCopy} style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }} className="flex-1 gap-2">
            <Copy className="w-4 h-4" />
            {copied ? 'הועתק!' : 'העתק פרומפט'}
          </Button>
          <Button onClick={onClose} variant="outline" className="flex-1">
            סגור
          </Button>
        </div>
      </div>
    </div>
  );
}
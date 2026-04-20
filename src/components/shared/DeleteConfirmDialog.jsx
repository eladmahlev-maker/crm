import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AlertTriangle } from 'lucide-react';

/**
 * DeleteConfirmDialog - פופאפ אישור מחיקה עם הקלדת "מחיקה"
 * Props:
 *   open: boolean
 *   onClose: () => void
 *   onConfirm: () => void
 *   itemName: string - שם הפריט הנמחק
 *   itemType: string - סוג הפריט (אתר, דף נחיתה, וכו')
 */
export default function DeleteConfirmDialog({ open, onClose, onConfirm, itemName, itemType = 'פריט' }) {
  const [typed, setTyped] = useState('');
  const isValid = typed === 'מחיקה';

  const handleConfirm = () => {
    if (!isValid) return;
    onConfirm();
    onClose();
    setTyped('');
  };

  const handleClose = () => {
    setTyped('');
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md" dir="rtl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="w-5 h-5" />
            אישור מחיקה
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="text-sm text-red-800 font-semibold mb-1">
              אתה הולך למחוק את {itemType}:
            </p>
            <p className="text-base font-bold text-red-900">"{itemName}"</p>
          </div>

          <p className="text-sm text-muted-foreground">
            פעולה זו אינה ניתנת לביטול. כל הנתונים הקשורים יימחקו לצמיתות.
          </p>

          <div>
            <p className="text-sm font-semibold text-foreground mb-1.5">
              כדי לאשר, הקלד <span className="text-red-600 font-bold">מחיקה</span> בשדה למטה:
            </p>
            <Input
              value={typed}
              onChange={e => setTyped(e.target.value)}
              placeholder="הקלד: מחיקה"
              className="border-red-200 focus-visible:ring-red-400"
              autoFocus
              onKeyDown={e => e.key === 'Enter' && handleConfirm()}
            />
          </div>

          <div className="flex gap-3 pt-1">
            <Button
              onClick={handleConfirm}
              disabled={!isValid}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white disabled:opacity-40"
            >
              המשך — מחק לצמיתות
            </Button>
            <Button variant="outline" onClick={handleClose} className="flex-1">
              ביטול
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
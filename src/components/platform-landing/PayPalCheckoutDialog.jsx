import { useEffect, useRef, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const CURRENCY_MAP = { ILS: 'ILS', USD: 'USD', EUR: 'EUR' };

export default function PayPalCheckoutDialog({ open, onClose, plan }) {
  const containerRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | loading | ready | processing | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [clientId, setClientId] = useState(null);

  // Fetch the public PayPal client ID from backend
  useEffect(() => {
    if (!open) return;
    base44.functions.invoke('paypalConfig', {})
      .then(res => {
        if (res.data?.clientId) setClientId(res.data.clientId);
        else { setStatus('error'); setErrorMsg('PayPal לא מוגדר במערכת'); }
      })
      .catch(() => { setStatus('error'); setErrorMsg('טעינת תצורת PayPal נכשלה'); });
  }, [open]);

  // Load PayPal SDK
  useEffect(() => {
    if (!open || !plan || !clientId) return;
    setStatus('loading');
    setErrorMsg('');

    const currency = CURRENCY_MAP[plan.currency] || 'ILS';
    const scriptId = 'paypal-sdk-script';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = `https://www.paypal.com/sdk/js?client-id=${clientId}&currency=${currency}&intent=capture`;
    script.async = true;
    script.onload = () => setStatus('ready');
    script.onerror = () => { setStatus('error'); setErrorMsg('טעינת PayPal נכשלה'); };
    document.body.appendChild(script);
  }, [open, plan, clientId]);

  // Render PayPal buttons when ready
  useEffect(() => {
    if (status !== 'ready' || !window.paypal || !containerRef.current || !plan) return;

    containerRef.current.innerHTML = '';

    window.paypal.Buttons({
      style: { layout: 'vertical', color: 'gold', shape: 'rect', label: 'paypal' },

      createOrder: async () => {
        setStatus('processing');
        const res = await base44.functions.invoke('paypalCreateOrder', {
          amount: plan.price,
          currency: CURRENCY_MAP[plan.currency] || 'ILS',
          description: `מסלול ${plan.name}`,
        });
        if (res.data?.orderId) return res.data.orderId;
        throw new Error(res.data?.error || 'יצירת הזמנה נכשלה');
      },

      onApprove: async (data) => {
        const res = await base44.functions.invoke('paypalCaptureOrder', { orderId: data.orderID });
        if (res.data?.success) {
          setStatus('success');
        } else {
          setStatus('error');
          setErrorMsg(res.data?.error || 'אישור התשלום נכשל');
        }
      },

      onError: (err) => {
        setStatus('error');
        setErrorMsg(err?.message || 'אירעה שגיאה בתשלום');
      },

      onCancel: () => {
        setStatus('ready');
      },
    }).render(containerRef.current);
  }, [status, plan]);

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-md" dir="rtl">
        <DialogHeader>
          <DialogTitle>תשלום עבור מסלול {plan?.name}</DialogTitle>
          <DialogDescription>
            סכום לתשלום: {plan?.currency === 'USD' ? '$' : plan?.currency === 'EUR' ? '€' : '₪'}{plan?.price} / {plan?.period}
          </DialogDescription>
        </DialogHeader>

        {status === 'success' ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold mb-2">התשלום בוצע בהצלחה!</h3>
            <p className="text-sm text-muted-foreground">תודה על הרכישה. נשלח אליך מייל אישור.</p>
          </div>
        ) : status === 'error' ? (
          <div className="py-6 text-center">
            <p className="text-red-500 mb-3">{errorMsg}</p>
            <button onClick={() => setStatus('ready')} className="text-sm text-primary underline">נסה שוב</button>
          </div>
        ) : (
          <>
            {(status === 'loading' || status === 'idle') && (
              <div className="py-8 flex items-center justify-center gap-2 text-muted-foreground">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>טוען PayPal...</span>
              </div>
            )}
            <div ref={containerRef} className="min-h-[200px]" />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
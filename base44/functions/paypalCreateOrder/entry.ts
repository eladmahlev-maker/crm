import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const PAYPAL_BASE = Deno.env.get('PAYPAL_MODE') === 'live'
  ? 'https://api-m.paypal.com'
  : 'https://api-m.sandbox.paypal.com';

async function getAccessToken() {
  const clientId = Deno.env.get('PAYPAL_CLIENT_ID');
  const clientSecret = Deno.env.get('PAYPAL_CLIENT_SECRET');
  const auth = btoa(`${clientId}:${clientSecret}`);

  const res = await fetch(`${PAYPAL_BASE}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`PayPal auth failed: ${JSON.stringify(data)}`);
  return data.access_token;
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const { amount, currency = 'ILS', description = 'תשלום' } = await req.json();
    if (!amount || amount <= 0) {
      return Response.json({ error: 'סכום לא תקין' }, { status: 400 });
    }

    const token = await getAccessToken();

    const orderRes = await fetch(`${PAYPAL_BASE}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [{
          amount: { currency_code: currency, value: String(amount) },
          description,
        }],
      }),
    });

    const order = await orderRes.json();
    if (!orderRes.ok) {
      return Response.json({ error: 'יצירת הזמנה נכשלה', details: order }, { status: 500 });
    }

    return Response.json({ orderId: order.id, status: order.status });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});
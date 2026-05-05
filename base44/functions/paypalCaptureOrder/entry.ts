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

    const { orderId } = await req.json();
    if (!orderId) return Response.json({ error: 'orderId חסר' }, { status: 400 });

    const token = await getAccessToken();

    const captureRes = await fetch(`${PAYPAL_BASE}/v2/checkout/orders/${orderId}/capture`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    const capture = await captureRes.json();
    if (!captureRes.ok) {
      return Response.json({ error: 'אישור התשלום נכשל', details: capture }, { status: 500 });
    }

    const status = capture.status;
    const amount = capture.purchase_units?.[0]?.payments?.captures?.[0]?.amount;
    const payerEmail = capture.payer?.email_address;

    return Response.json({
      success: status === 'COMPLETED',
      status,
      amount,
      payerEmail,
      captureId: capture.purchase_units?.[0]?.payments?.captures?.[0]?.id,
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});
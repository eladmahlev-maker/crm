import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Verify Token שתשתמש בו כשתגדיר את ה-Webhook בפייסבוק
const VERIFY_TOKEN = 'base44_fb_leads_verify_2026';

async function verifySignature(body, signature, secret) {
  if (!signature || !signature.startsWith('sha256=')) return false;
  const expected = signature.replace('sha256=', '');

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(body));
  const hex = Array.from(new Uint8Array(sig))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');

  return hex === expected;
}

async function fetchLeadDetails(leadgenId, pageAccessToken) {
  const url = `https://graph.facebook.com/v19.0/${leadgenId}?access_token=${pageAccessToken}`;
  const res = await fetch(url);
  if (!res.ok) {
    console.error('Failed to fetch lead details from FB:', await res.text());
    return null;
  }
  return await res.json();
}

function parseFieldData(fieldData) {
  const result = { name: '', email: '', phone: '', extra: {} };
  if (!Array.isArray(fieldData)) return result;

  for (const field of fieldData) {
    const name = (field.name || '').toLowerCase();
    const value = Array.isArray(field.values) ? field.values[0] : field.values;
    if (!value) continue;

    if (name.includes('email')) result.email = value;
    else if (name.includes('phone')) result.phone = value;
    else if (name === 'full_name' || name === 'name' || name.includes('שם')) result.name = value;
    else if (name === 'first_name') result.name = (result.name ? value + ' ' + result.name : value);
    else if (name === 'last_name') result.name = (result.name ? result.name + ' ' + value : value);
    else result.extra[field.name] = value;
  }
  return result;
}

Deno.serve(async (req) => {
  const url = new URL(req.url);

  // ─── GET: Webhook verification (handshake with Facebook) ───
  if (req.method === 'GET') {
    const mode = url.searchParams.get('hub.mode');
    const token = url.searchParams.get('hub.verify_token');
    const challenge = url.searchParams.get('hub.challenge');

    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      return new Response(challenge, { status: 200 });
    }
    return new Response('Forbidden', { status: 403 });
  }

  // ─── POST: New lead notification ───
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  try {
    const rawBody = await req.text();
    const signature = req.headers.get('x-hub-signature-256');
    const appSecret = Deno.env.get('FACEBOOK_APP_SECRET');

    // Verify signature from Facebook
    const valid = await verifySignature(rawBody, signature, appSecret);
    if (!valid) {
      console.error('Invalid Facebook signature');
      return new Response('Invalid signature', { status: 401 });
    }

    const payload = JSON.parse(rawBody);
    console.log('Received FB webhook:', JSON.stringify(payload));

    const base44 = createClientFromRequest(req);

    // Get the page access token (saved in Settings)
    // We try to read from a global config — for now we use FACEBOOK_PAGE_TOKEN secret
    const pageAccessToken = Deno.env.get('FACEBOOK_PAGE_TOKEN');

    const created = [];

    for (const entry of (payload.entry || [])) {
      for (const change of (entry.changes || [])) {
        if (change.field !== 'leadgen') continue;
        const leadgenId = change.value?.leadgen_id;
        const formId = change.value?.form_id;
        const adId = change.value?.ad_id;

        if (!leadgenId) continue;

        let fields = { name: '', email: '', phone: '', extra: {} };
        let isTestLead = false;

        if (pageAccessToken) {
          const details = await fetchLeadDetails(leadgenId, pageAccessToken);
          if (details && details.field_data) {
            fields = parseFieldData(details.field_data);
          } else {
            // Failed to fetch — likely a test event with fake leadgen_id
            isTestLead = true;
          }
        } else {
          isTestLead = true;
        }

        const lead = await base44.asServiceRole.entities.Lead.create({
          name: fields.name || (isTestLead ? `ליד בדיקה מפייסבוק (${new Date().toLocaleString('he-IL')})` : 'ליד מפייסבוק'),
          email: fields.email,
          phone: fields.phone,
          source: 'facebook',
          status: 'new',
          campaign: adId || formId || '',
          notes: isTestLead
            ? `🧪 אירוע בדיקה מפייסבוק.\nLeadgen ID: ${leadgenId}\nForm ID: ${formId || 'N/A'}\nAd ID: ${adId || 'N/A'}\n\nכשליד אמיתי יגיע, הוא יכלול שם, מייל וטלפון.`
            : (Object.keys(fields.extra).length ? 'שדות נוספים: ' + JSON.stringify(fields.extra) : ''),
        });
        created.push(lead.id);
      }
    }

    console.log(`Created ${created.length} leads from Facebook`);
    return Response.json({ success: true, created: created.length });
  } catch (error) {
    console.error('Error processing FB webhook:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});
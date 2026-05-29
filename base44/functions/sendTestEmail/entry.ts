import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
const RESEND_FROM_EMAIL = Deno.env.get('RESEND_FROM_EMAIL');
const RESEND_FROM_NAME_DEFAULT = Deno.env.get('RESEND_FROM_NAME') || 'מערכת הדיוור';

async function sendViaResend({ to, subject, html, fromName }) {
  const from = `${fromName || RESEND_FROM_NAME_DEFAULT} <${RESEND_FROM_EMAIL}>`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from, to, subject, html }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend ${res.status}: ${errText}`);
  }
  return res.json();
}

Deno.serve(async (req) => {
  const base44 = createClientFromRequest(req);
  const user = await base44.auth.me();
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL) {
    return Response.json({ error: 'Resend not configured. Missing RESEND_API_KEY or RESEND_FROM_EMAIL.' }, { status: 500 });
  }

  const { campaign_id, to_email } = await req.json();
  if (!campaign_id || !to_email) return Response.json({ error: 'Missing params' }, { status: 400 });

  const campaigns = await base44.asServiceRole.entities.EmailCampaign.filter({ id: campaign_id });
  const campaign = campaigns[0];
  if (!campaign) return Response.json({ error: 'Campaign not found' }, { status: 404 });

  const rawContent = (campaign.html_content || '')
    .replace(/\{\{name\}\}/g, 'לקוח יקר [ניסיון]')
    .replace(/\{\{email\}\}/g, to_email);

  const htmlParagraphs = rawContent
    .split('\n')
    .map(line => line.trim() === '' ? '<br/>' : `<p style="margin:0 0 12px 0;line-height:1.7;">${line}</p>`)
    .join('');

  const fromName = campaign.from_name || RESEND_FROM_NAME_DEFAULT;
  const isEnglish = /^[\x00-\x7F\s]+$/.test(fromName);
  const headerAlign = isEnglish ? 'center' : 'right';

  const htmlBody = `<!DOCTYPE html>
<html dir="rtl" lang="he">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f4f7;font-family:Arial,Helvetica,sans-serif;direction:rtl;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f7;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08);">
        <!-- Test Banner -->
        <tr><td style="background:#f59e0b;padding:10px 40px;text-align:right;">
          <p style="margin:0;color:#fff;font-size:13px;font-weight:700;">⚗️ זהו מייל ניסיון בלבד — לא נשלח לרשימת התפוצה</p>
        </td></tr>
        <!-- Header -->
        <tr><td style="background:linear-gradient(135deg,#6366f1,#a855f7);padding:32px 40px;text-align:${headerAlign};">
          <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;">${fromName}</h1>
        </td></tr>
        <!-- Body -->
        <tr><td style="padding:36px 40px;color:#1e293b;font-size:15px;text-align:right;line-height:1.7;">
          ${htmlParagraphs}
        </td></tr>
        <!-- Footer -->
        <tr><td style="background:#f8fafc;padding:20px 40px;text-align:center;border-top:1px solid #e2e8f0;">
          <p style="margin:0 0 8px;color:#94a3b8;font-size:12px;">קיבלת מייל זה כי נרשמת לרשימת התפוצה שלנו.</p>
          <p style="margin:0;font-size:11px;color:#cbd5e1;">לא מעוניין לקבל מיילים? <a href="#" style="color:#94a3b8;text-decoration:underline;">הסר אותי מהרשימה [ניסיון]</a></p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  await sendViaResend({
    to: to_email,
    subject: `[ניסיון] ${campaign.subject}`,
    html: htmlBody,
    fromName: campaign.from_name || RESEND_FROM_NAME_DEFAULT,
  });

  return Response.json({ success: true });
});
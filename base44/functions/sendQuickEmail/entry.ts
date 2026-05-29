import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
const RESEND_FROM_EMAIL = Deno.env.get('RESEND_FROM_EMAIL');
const RESEND_FROM_NAME_DEFAULT = Deno.env.get('RESEND_FROM_NAME') || 'מערכת הדיוור';

function buildHtml({ fromName, body }) {
  const isEnglish = /^[\x00-\x7F\s]+$/.test(fromName);
  const headerAlign = isEnglish ? 'center' : 'right';
  const htmlParagraphs = (body || '')
    .split('\n')
    .map(line => line.trim() === '' ? '<br/>' : `<p style="margin:0 0 12px 0;line-height:1.7;">${line}</p>`)
    .join('');
  return `<!DOCTYPE html>
<html dir="rtl" lang="he">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f4f7;font-family:Arial,Helvetica,sans-serif;direction:rtl;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f7;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08);">
        <tr><td style="background:linear-gradient(135deg,#6366f1,#a855f7);padding:28px 40px;text-align:${headerAlign};">
          <h1 style="margin:0;color:#ffffff;font-size:20px;font-weight:700;">${fromName}</h1>
        </td></tr>
        <tr><td style="padding:32px 40px;color:#1e293b;font-size:15px;text-align:right;line-height:1.7;">
          ${htmlParagraphs}
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });

    if (!RESEND_API_KEY || !RESEND_FROM_EMAIL) {
      return Response.json({ error: 'Resend not configured. Missing RESEND_API_KEY or RESEND_FROM_EMAIL.' }, { status: 500 });
    }

    const { to, subject, body, fromName } = await req.json();
    if (!to || !subject) return Response.json({ error: 'Missing to or subject' }, { status: 400 });

    const senderName = fromName || RESEND_FROM_NAME_DEFAULT;
    const from = `${senderName} <${RESEND_FROM_EMAIL}>`;
    const html = buildHtml({ fromName: senderName, body });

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
      return Response.json({ error: `Resend ${res.status}: ${errText}` }, { status: 500 });
    }

    const data = await res.json();
    return Response.json({ success: true, id: data?.id });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json();
    const { form_id, submitted_data, referrer } = body;

    if (!form_id || !submitted_data) {
      return Response.json({ error: 'Missing form_id or submitted_data' }, { status: 400 });
    }

    // Fetch form to validate it exists and is published
    let form;
    try {
      form = await base44.asServiceRole.entities.Form.get(form_id);
    } catch {
      return Response.json({ error: 'Form not found' }, { status: 404 });
    }
    if (!form) return Response.json({ error: 'Form not found' }, { status: 404 });
    if (form.status === 'archived') return Response.json({ error: 'Form not active' }, { status: 403 });

    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || '';
    const userAgent = req.headers.get('user-agent') || '';

    // Save submission
    const submission = await base44.asServiceRole.entities.FormSubmission.create({
      form_id,
      form_name: form.name,
      submitted_data,
      ip_address: ip,
      user_agent: userAgent,
      referrer: referrer || '',
    });

    // Increment submissions count
    await base44.asServiceRole.entities.Form.update(form_id, {
      submissions_count: (form.submissions_count || 0) + 1,
    });

    const settings = form.submission_settings || {};

    // Optional: save as lead if a likely lead-shaped form
    if (settings.save_as_lead) {
      const name = findFieldValue(submitted_data, ['name', 'full_name', 'שם']);
      const email = findFieldValue(submitted_data, ['email', 'אימייל']);
      const phone = findFieldValue(submitted_data, ['phone', 'טלפון']);
      if (name || email || phone) {
        try {
          await base44.asServiceRole.entities.Lead.create({
            name: name || email || phone || 'ליד מטופס',
            email: email || '',
            phone: phone || '',
            source: 'website',
            notes: `נשלח דרך הטופס: ${form.name}`,
            mailing_list_ids: form.mailing_list_ids || settings.mailing_list_ids || [],
          });
        } catch (e) { console.error('Lead creation failed:', e.message); }
      }
    }

    // Optional: email notification
    if (settings.send_email_to) {
      try {
        const summary = Object.entries(submitted_data)
          .map(([k, v]) => `<p><strong>${k}:</strong> ${Array.isArray(v) ? v.join(', ') : v}</p>`)
          .join('');
        await base44.asServiceRole.integrations.Core.SendEmail({
          to: settings.send_email_to,
          subject: `שליחה חדשה: ${form.name}`,
          body: `<h2>התקבלה שליחה חדשה לטופס "${form.name}"</h2>${summary}`,
        });
      } catch (e) { console.error('Email send failed:', e.message); }
    }

    // Optional: webhooks
    if (Array.isArray(settings.webhooks)) {
      await Promise.allSettled(settings.webhooks.map(wh =>
        fetch(wh.url, {
          method: wh.method || 'POST',
          headers: { 'Content-Type': 'application/json', ...(wh.headers || {}) },
          body: JSON.stringify({ form_id, form_name: form.name, data: submitted_data }),
        })
      ));
    }

    return Response.json({
      success: true,
      submission_id: submission.id,
      redirect_url: settings.redirect_url || null,
      success_message: settings.success_message || null,
    });
  } catch (error) {
    console.error('submitForm error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});

function findFieldValue(data, keys) {
  for (const [k, v] of Object.entries(data)) {
    if (keys.some(key => k.toLowerCase().includes(key.toLowerCase()))) return v;
  }
  return null;
}
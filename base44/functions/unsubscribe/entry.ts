import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  const base44 = createClientFromRequest(req);
  const { lead_id } = await req.json();

  if (!lead_id) return Response.json({ error: 'Missing lead_id' }, { status: 400 });

  // Mark lead as unsubscribed using a tag
  const leads = await base44.asServiceRole.entities.Lead.filter({ id: lead_id });
  const lead = leads[0];
  if (!lead) return Response.json({ error: 'Lead not found' }, { status: 404 });

  const tags = lead.tags || [];
  if (!tags.includes('unsubscribed')) {
    await base44.asServiceRole.entities.Lead.update(lead_id, {
      tags: [...tags, 'unsubscribed'],
    });
  }

  return Response.json({ success: true });
});
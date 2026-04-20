import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  const base44 = createClientFromRequest(req);
  const user = await base44.auth.me();
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const { campaign_id } = await req.json();

  // Get campaign
  const campaigns = await base44.asServiceRole.entities.EmailCampaign.filter({ id: campaign_id });
  const campaign = campaigns[0];
  if (!campaign) return Response.json({ error: 'Campaign not found' }, { status: 404 });

  // Build lead filter based on segment_filters
  const filters = campaign.segment_filters || {};
  const leadQuery = {};
  if (filters.source) leadQuery.source = filters.source;
  if (filters.status) leadQuery.status = filters.status;

  // Get matching leads with emails
  let leads = await base44.asServiceRole.entities.Lead.filter(leadQuery, '-created_date', 500);
  leads = leads.filter(l => l.email);

  // Filter by tags if specified
  if (filters.tags && filters.tags.length > 0) {
    leads = leads.filter(l => (l.tags || []).some(t => filters.tags.includes(t)));
  }

  // Update campaign status to sending
  await base44.asServiceRole.entities.EmailCampaign.update(campaign_id, {
    status: 'sending',
    sent_count: 0,
    failed_count: 0,
  });

  let sentCount = 0;
  let failedCount = 0;

  for (const lead of leads) {
    try {
      // Replace placeholders in content
      const personalizedContent = (campaign.html_content || '')
        .replace(/\{\{name\}\}/g, lead.name || 'לקוח יקר')
        .replace(/\{\{email\}\}/g, lead.email || '');

      await base44.asServiceRole.integrations.Core.SendEmail({
        to: lead.email,
        subject: campaign.subject,
        body: personalizedContent,
        from_name: campaign.from_name || 'מערכת הדיוור',
      });

      await base44.asServiceRole.entities.EmailLog.create({
        campaign_id,
        lead_id: lead.id,
        lead_name: lead.name,
        email: lead.email,
        status: 'sent',
        sent_date: new Date().toISOString(),
      });

      sentCount++;
    } catch (err) {
      await base44.asServiceRole.entities.EmailLog.create({
        campaign_id,
        lead_id: lead.id,
        lead_name: lead.name,
        email: lead.email,
        status: 'failed',
        sent_date: new Date().toISOString(),
        error_message: err.message,
      });
      failedCount++;
    }
  }

  // Update final stats
  await base44.asServiceRole.entities.EmailCampaign.update(campaign_id, {
    status: 'sent',
    sent_count: sentCount,
    failed_count: failedCount,
  });

  return Response.json({ success: true, sent: sentCount, failed: failedCount });
});
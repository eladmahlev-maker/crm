import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  const base44 = createClientFromRequest(req);

  // Only callable by system/admin
  const abandonedCarts = await base44.asServiceRole.entities.CartAbandonment.filter({
    recovered: false,
    reminder_sent: false,
  });

  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
  const toRemind = abandonedCarts.filter(c => {
    if (!c.abandoned_at) return false;
    const abandonedAt = new Date(c.abandoned_at);
    return abandonedAt < oneHourAgo;
  });

  let sent = 0;
  for (const cart of toRemind) {
    if (cart.email) {
      const itemsList = (cart.cart_items || []).map(i => `${i.name} x${i.qty}`).join(', ');
      await base44.asServiceRole.integrations.Core.SendEmail({
        to: cart.email,
        subject: '🛒 שכחת משהו בעגלה שלך!',
        body: `שלום ${cart.name || ''},\n\nשמנו לב שלא סיימת את הרכישה שלך.\n\nפריטים בעגלה: ${itemsList}\nסה"כ: ₪${cart.total?.toFixed(2)}\n\nחזור לסיים את הרכישה עכשיו!\n\nתודה`,
      });
    }
    await base44.asServiceRole.entities.CartAbandonment.update(cart.id, { reminder_sent: true });
    sent++;
  }

  return Response.json({ success: true, reminders_sent: sent, checked: toRemind.length });
});
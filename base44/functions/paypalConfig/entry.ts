// Returns the public PayPal client ID + mode so the frontend SDK can load.
// The client ID is public (safe to expose); only the secret stays on the server.
Deno.serve(async () => {
  return Response.json({
    clientId: Deno.env.get('PAYPAL_CLIENT_ID'),
    mode: Deno.env.get('PAYPAL_MODE') || 'sandbox',
  });
});
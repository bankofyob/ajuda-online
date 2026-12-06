export async function createPixPayment(input: {
  amount: number; description: string; token: string; payerEmail: string;
}) {
  const accessToken = process.env.MERCADO_PAGO_ACCESS_TOKEN;
  if (!accessToken) throw new Error("Mercado Pago não configurado.");
  const response = await fetch("https://api.mercadopago.com/v1/payments", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      "X-Idempotency-Key": input.token
    },
    body: JSON.stringify({
      transaction_amount: input.amount,
      description: input.description,
      payment_method_id: "pix",
      payer: { email: input.payerEmail },
      external_reference: input.token,
      notification_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/mercadopago`
    }),
    cache: "no-store"
  });
  const data = await response.json();
  if (!response.ok) {
  console.error("Erro Mercado Pago:", response.status, data);
  throw new Error(data?.message || "Falha ao criar pagamento no Mercado Pago.");}
  return data;
}
export async function getPayment(paymentId: string) {
  const response = await fetch(`https://api.mercadopago.com/v1/payments/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: `Bearer ${process.env.MERCADO_PAGO_ACCESS_TOKEN}` },
    cache: "no-store"
  });
  if (!response.ok) throw new Error("Não foi possível consultar o pagamento.");
  return response.json();
}

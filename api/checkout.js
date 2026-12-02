// Checkout por cartão — Mercado Pago (Checkout Pro).
// GET /api/checkout?i=N  →  cria a preferência do presente N e redireciona
// o convidado para a página de pagamento do Mercado Pago.
//
// Variáveis de ambiente (Vercel → Settings → Environment Variables):
//   MP_ACCESS_TOKEN  (obrigatória) Access Token de produção dos noivos (APP_USR-...)
//                    ou de teste (TEST-...) para homologação.
//   SITE_URL         (opcional) endereço do convite. Padrão: o convite na GL Creative.
import { PRESENTES } from "./_presentes.js";

const CONVITE = "https://noivos.glcreative.com.br/brenna-junior-050627";
const PARCELAS_MAX = 12;

function baseUrl() {
  return (process.env.SITE_URL || CONVITE).replace(/\/+$/, "");
}

export default async function handler(req, res) {
  const token = process.env.MP_ACCESS_TOKEN;
  const i = Number.parseInt(req.query.i, 10);
  const base = baseUrl();

  if (!token || !Number.isInteger(i) || i < 0 || i >= PRESENTES.length) {
    return res.redirect(302, `${base}/?pagamento=erro#presentes`);
  }
  const presente = PRESENTES[i];
  const ref = `bj-${i}-${Date.now()}`;

  const preferencia = {
    items: [{
      id: `presente-${i}`,
      title: `Presente: ${presente.titulo}`,
      description: "Presente de casamento — Brenna & Júnior",
      category_id: "home",
      quantity: 1,
      currency_id: "BRL",
      unit_price: presente.preco,
    }],
    external_reference: ref,
    statement_descriptor: "CASAMENTO B E J",
    back_urls: {
      success: `${base}/?pagamento=aprovado#presentes`,
      pending: `${base}/?pagamento=pendente#presentes`,
      failure: `${base}/?pagamento=falhou#presentes`,
    },
    auto_return: "approved",
    payment_methods: {
      // o botão é "Cartão": Pix tem botão próprio no convite; sem boleto
      excluded_payment_types: [{ id: "ticket" }, { id: "atm" }, { id: "bank_transfer" }],
      installments: PARCELAS_MAX,
    },
    metadata: { presente_indice: i, presente: presente.titulo },
  };

  try {
    const r = await fetch("https://api.mercadopago.com/checkout/preferences", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        "X-Idempotency-Key": ref,
      },
      body: JSON.stringify(preferencia),
    });
    const data = await r.json().catch(() => ({}));
    // token de teste (TEST-...) devolve o link de sandbox
    const url = token.startsWith("TEST-") ? (data.sandbox_init_point || data.init_point) : data.init_point;
    if (!r.ok || !url) {
      console.error("Mercado Pago erro:", r.status, JSON.stringify(data));
      return res.redirect(302, `${base}/?pagamento=erro#presentes`);
    }
    return res.redirect(302, url);
  } catch (e) {
    console.error("Mercado Pago exceção:", e);
    return res.redirect(302, `${base}/?pagamento=erro#presentes`);
  }
}

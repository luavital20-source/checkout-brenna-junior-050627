# Checkout — Brenna & Júnior (05/06/2027)

Projeto só com a função de pagamento por cartão (Mercado Pago) do convite
`https://noivos.glcreative.com.br/brenna-junior-050627/`.
O convite mora no repositório `convites-gl`; aqui fica só o `/api/`, porque o
token do casal é segredo e precisa de uma variável na Vercel.

## Fluxo

O convidado toca em **Cartão** num presente → `/api/checkout?i=N` cria a
preferência no Mercado Pago (Checkout Pro) com o preço definido no servidor
(`api/_presentes.js`) → paga no Mercado Pago (até 12x) → volta ao convite com
uma mensagem (`?pagamento=aprovado|pendente|falhou|erro`). O dinheiro cai na
conta Mercado Pago dos noivos.

| Arquivo | Função |
|---|---|
| `api/_presentes.js` | Nomes e preços (mesma ordem da lista `PRESENTES` do convite) |
| `api/checkout.js` | Cria a preferência e redireciona para o pagamento |
| `vercel.json` | Qualquer endereço fora de `/api/` leva ao convite |

## Configuração na Vercel

1. Importar este repositório como projeto novo, com o nome
   `checkout-brenna-junior-050627` (endereço
   `https://checkout-brenna-junior-050627.vercel.app`). Sem framework, sem build.
2. Settings → Environment Variables:
   - `MP_ACCESS_TOKEN` = Access Token de produção da conta Mercado Pago dos noivos
     (`APP_USR-...`; para teste, `TEST-...`). Nunca colocar em arquivo.
   - `SITE_URL` (opcional) = endereço do convite, se mudar.
3. Redeploy depois de salvar a variável.

Sem `MP_ACCESS_TOKEN`, o checkout só volta para o convite com aviso; nada é cobrado.

No convite, o botão é ligado por `CARTAO_ATIVO: true` (e `MP_CHECKOUT` com o
endereço deste projeto) no `index.html`.

> Ao mudar um presente ou preço, altere **os dois**: a lista do `index.html` do
> convite e a linha correspondente em `api/_presentes.js` (mesma posição).
>
> Não apagar este projeto antes do casamento.

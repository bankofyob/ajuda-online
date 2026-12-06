# AJUDA ONLINE

Plataforma de criação de cobranças e recebimento via Pix com Mercado Pago.

## Requisitos
- Node.js 20+
- PostgreSQL
- Conta Mercado Pago com credenciais de aplicação

## Configuração
1. Instale dependências: `npm install`
2. Copie `.env.example` para `.env` e preencha todas as variáveis.
3. Configure `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `AUTH_SECRET`, `MERCADO_PAGO_ACCESS_TOKEN`, `MERCADO_PAGO_WEBHOOK_SECRET` e `NEXT_PUBLIC_APP_URL`.
4. Execute `npx prisma generate`
5. Crie as tabelas: `npx prisma db push`
6. Inicie localmente: `npm run dev`

## Mercado Pago
- Use o Access Token de produção apenas no ambiente de produção; para testes, use credenciais de teste.
- Cadastre a URL pública `https://SEU_DOMINIO/api/webhooks/mercadopago` como webhook de pagamentos na aplicação Mercado Pago.
- Configure o segredo de assinatura do webhook em `MERCADO_PAGO_WEBHOOK_SECRET`.
- A URL pública definida em `NEXT_PUBLIC_APP_URL` deve corresponder ao domínio publicado.

## Administração
Acesse `/admin/login` com `ADMIN_EMAIL` e `ADMIN_PASSWORD` definidos no `.env`. Troque a senha de exemplo antes de publicar.

## Fluxo
1. O administrador cria cobrança com valor e descrição.
2. O sistema gera um identificador aleatório e link exclusivo.
3. O cliente abre `/pagar/[token]`, informa e-mail e gera Pix.
4. O servidor cria o pagamento no Mercado Pago, salva QR Code e Pix Copia e Cola.
5. O webhook consulta o pagamento diretamente na API e atualiza o status da cobrança.

## Segurança
- Access Token e segredo do webhook ficam somente no servidor.
- O valor da cobrança vem do registro salvo no banco; o navegador não envia nem altera o valor.
- A área administrativa usa cookie HttpOnly e sessão assinada.
- Configure HTTPS em produção.
# ajuda-online

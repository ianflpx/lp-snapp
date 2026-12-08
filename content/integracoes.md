---
title: Integrações: Meta, TikTok, Google Ads e webhooks | Snapp
description: Pixel e API de Conversões da Meta, TikTok, Google Ads, Taboola, UTMify, webhooks, chave de API, iframe e domínio próprio no checkout do Snapp.
h1: Integrações do checkout com anúncios, automações e o seu sistema
nav: Integrações
card: Meta, TikTok, Google Ads, Taboola, UTMify, webhooks, chave de API, iframe e domínio próprio.
related: webhooks, formas-de-pagamento, checkout-com-ia
---

O Snapp manda cada venda para as plataformas de anúncio, para as suas ferramentas de automação e para o seu sistema. Você configura as integrações no painel, sem código, e escolhe quais valem em cada oferta.

## Gateways de pagamento

Stripe, PayPal, Mercado Pago, Efí, Pagar.me, Whop, XPag e dLocal Go. Você conecta a sua própria conta e o dinheiro da venda cai direto nela. As formas de cada gateway estão em [formas de pagamento](/formas-de-pagamento).

## Meta: Pixel e API de Conversões

A oferta pode ter mais de um pixel da Meta. Os eventos saem pelo navegador e pelo servidor, com o mesmo identificador, para a Meta não contar a mesma venda duas vezes.

- **No navegador:** PageView, InitiateCheckout e AddPaymentInfo.
- **Pelo servidor:** InitiateCheckout e Purchase.

O Purchase sai 10 minutos depois da compra, já com o valor dos upsells aceitos, para a Meta otimizar pelo valor real do pedido. Telefone e data de nascimento, quando você pede esses campos no checkout, melhoram a correspondência dos eventos com os perfis.

## TikTok, Google Ads e Taboola

- **TikTok:** Pixel e Events API, com ViewContent, AddPaymentInfo e CompletePayment.
- **Google Ads:** tag do Google com view_item, begin_checkout, add_payment_info e purchase, com conversões otimizadas.
- **Taboola:** pixel e envio da venda pelo servidor.

## UTMify e outras ferramentas

- **UTMify**, pela API oficial ou por webhook, com os valores convertidos para real.
- **vTurb**, para o seu vídeo de vendas.
- **FasterChat**, para automação de WhatsApp.
- **SPEDY**, para emissão de nota fiscal.

## Webhooks e chave de API

Os webhooks mandam para o seu sistema, em JSON, cada venda aprovada, reembolso, chargeback, disputa e mudança de assinatura. No modo de tracking completo também vão a visita ao checkout, o início do preenchimento, o pagamento pendente, o pagamento recusado e o carrinho abandonado. Cada envio pode ser assinado com HMAC para você conferir a origem.

A lista de eventos e o formato de cada um estão em [webhooks](/webhooks) e na [referência do webhook](/docs/webhooks). A chave de API tem três níveis de permissão e também serve para conectar o Snapp a um assistente de IA.

## Checkout no seu site e no seu domínio

- **Iframe:** o checkout abre dentro da sua página de vendas.
- **Domínio próprio:** o checkout abre em um endereço seu, como `checkout.suamarca.com`, com um registro CNAME no DNS.

## E-mails automáticos

O Snapp envia ao comprador a confirmação de compra com o entregável, até 2 lembretes de carrinho abandonado, a recuperação de pagamento recusado, a recuperação de upsell, o e-mail de renovação e o recibo em PDF. Para usar o seu próprio HTML nesses e-mails, conecte a sua conta da Resend.

## Perguntas frequentes

### O Snapp tem API de Conversões da Meta?

Sim. Os eventos saem também pelo servidor, com deduplicação, e o Purchase leva o valor final do pedido com os upsells.

### Posso usar mais de um pixel na mesma oferta?

Sim. A oferta aceita mais de um pixel da Meta.

### O Snapp integra com Zapier ou n8n?

Não há integração pronta. Use os webhooks: as duas ferramentas recebem webhooks e seguem a automação a partir deles.

### Tem integração com o Google Analytics?

Não há conector do Google Analytics. Para o Google Ads, o checkout usa a tag do Google com os eventos de conversão.

### Preciso saber programar para usar as integrações?

Não. Pixels, UTMify e as outras ferramentas são configurados no painel. Só os webhooks e a chave de API pedem alguém para ligar o seu sistema.

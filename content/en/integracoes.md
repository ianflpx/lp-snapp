---
title: Integrations: Meta, TikTok, Google Ads, webhooks | Snapp
description: Meta Pixel and Conversions API, TikTok, Google Ads, Taboola, UTMify, webhooks, API keys, iframe embedding and your own domain on the Snapp checkout.
h1: Checkout integrations with ads, automations and your own system
nav: Integrations
card: Meta, TikTok, Google Ads, Taboola, UTMify, webhooks, API keys, iframe and your own domain.
slug: integrations
related: webhooks, formas-de-pagamento, checkout-com-ia
---

Snapp sends every sale to your ad platforms, your automation tools and your own system. You set up the integrations in the dashboard, with no code, and choose which ones apply to each offer.

## Payment gateways

Stripe, PayPal, Mercado Pago, Efí, Pagar.me, Whop, XPag and dLocal Go. You connect your own account and the money from the sale goes straight into it. Each gateway's methods are listed in [payment methods](/formas-de-pagamento).

## Meta: Pixel and Conversions API

An offer can have more than one Meta pixel. Events go out from the browser and from the server with the same ID, so Meta does not count the same sale twice.

- **From the browser:** PageView, InitiateCheckout and AddPaymentInfo.
- **From the server:** InitiateCheckout and Purchase.

Purchase goes out 10 minutes after the sale, already including any accepted upsells, so Meta optimizes for the real order value. Phone number and date of birth, when you ask for them at checkout, improve how events match profiles.

## TikTok, Google Ads and Taboola

- **TikTok:** Pixel and Events API, with ViewContent, AddPaymentInfo and CompletePayment.
- **Google Ads:** Google tag with view_item, begin_checkout, add_payment_info and purchase, with enhanced conversions.
- **Taboola:** pixel plus server-side sale events.

## UTMify and other tools

- **UTMify**, through the official API or by webhook, with amounts converted to Brazilian reais.
- **vTurb**, for your sales video.
- **FasterChat**, for WhatsApp automation.
- **SPEDY**, for issuing Brazilian invoices.

## Webhooks and API keys

Webhooks send each approved sale, refund, chargeback, dispute and subscription change to your system as JSON. In full tracking mode they also send checkout visits, form starts, pending payments, declined payments and abandoned carts. Each delivery can be signed with HMAC so you can verify where it came from.

The event list and the format of each one are in [webhooks](/webhooks) and in the [webhook reference](/docs/webhooks). API keys come with three permission levels and also let you connect Snapp to an AI assistant.

## Checkout on your site and on your domain

- **Iframe:** the checkout opens inside your sales page.
- **Your own domain:** the checkout opens at an address of yours, such as `checkout.yourbrand.com`, with a CNAME record in your DNS.

## Automatic emails

Snapp sends the buyer the purchase confirmation with the deliverable, up to 2 abandoned cart reminders, declined payment recovery, upsell recovery, the renewal email and a PDF receipt. To use your own HTML in these emails, connect your Resend account.

## Frequently asked questions

### Does Snapp support the Meta Conversions API?

Yes. Events also go out from the server, with deduplication, and Purchase carries the final order value including upsells.

### Can I use more than one pixel on the same offer?

Yes. An offer accepts more than one Meta pixel.

### Does Snapp integrate with Zapier or n8n?

There is no ready-made integration. Use webhooks: both tools receive webhooks and continue the automation from there.

### Is there a Google Analytics integration?

There is no Google Analytics connector. For Google Ads, the checkout uses the Google tag with the conversion events.

### Do I need to code to use the integrations?

No. Pixels, UTMify and the other tools are set up in the dashboard. Only webhooks and API keys need someone to connect your system.

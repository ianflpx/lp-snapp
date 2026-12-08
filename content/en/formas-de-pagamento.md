---
title: Payment methods: cards, Pix, PayPal, wallets | Snapp
description: Accept cards with up to 12 installments, Pix, boleto, PayPal, Apple Pay, Google Pay and local payment methods, with more than one gateway on the same offer.
h1: Cards, PayPal, wallets and local methods in one checkout
nav: Payment methods
card: Cards, PayPal, Apple Pay, Google Pay, Pix, boleto and local methods from other countries.
slug: payment-methods
related: checkout-stripe, checkout-paypal, vender-no-exterior
---

The buyer chooses how to pay and you get paid straight into the gateway account you connected. Each payment method comes from a gateway, and one offer can use more than one: Pix through one, cards through another.

## What the buyer can use

- **Credit cards**, with up to 12 installments on Mercado Pago and Efí.
- **Pix**, Brazil's instant payment, with a QR code and a copy-and-paste code. The sale is approved as soon as the gateway confirms the payment.
- **Boleto** through Mercado Pago, due in 3 days.
- **PayPal**, with PayPal's own buttons.
- **Apple Pay and Google Pay**, through Stripe or Whop.
- **Local methods from other countries** through Stripe: Klarna, Affirm, Amazon Pay, Cash App Pay, Bancontact, BLIK, EPS, Satispay, MB WAY and Pay by Bank. In Mexico, SPEI through XPag.

## Which gateway offers each method

| Gateway | Payment methods |
| --- | --- |
| Stripe | Cards, Apple Pay, Google Pay, Pix and local methods from other countries |
| PayPal | PayPal |
| Mercado Pago | Pix, cards with up to 12 installments and boleto |
| Efí | Pix and cards with up to 12 installments |
| Pagar.me | Pix |
| XPag | Pix and SPEI |
| Whop | Cards, Apple Pay and Google Pay |
| dLocal Go | The methods active on your dLocal Go account, on a dLocal page |

Stripe's local methods show up when they are active on your Stripe account and when the currency, country and amount of the sale allow them.

## More than one gateway on the same offer

You turn on one gateway per payment method. A common setup is Pix through Mercado Pago and cards through Stripe. The rule is one provider per method: one for cards, one for Pix and one for digital wallets.

You also choose the order of the payment methods, and the first one opens already selected. In the checkout templates with express payment, PayPal, Apple Pay and Google Pay sit at the top of the page. More in [customize checkout](/personalizar-checkout).

## Installments

Installments work on Mercado Pago and Efí cards, from 1 to 12. You turn them on and set the maximum number of installments on each offer.

On Mercado Pago, the buyer pays the interest and you receive the full sale amount. On Efí, the interest follows your account's rate table.

## Pix and boleto

Pix expires in 30 minutes on Mercado Pago, Efí, Pagar.me and XPag. While the buyer pays, the checkout waits for the confirmation and checks again when they come back to the tab. Once the gateway confirms, the sale is approved and access is released.

Mercado Pago's boleto is due in 3 days. SPEI, in Mexico, expires in 24 hours.

## Subscriptions

Recurring billing works with cards through Stripe and with PayPal, daily, weekly, monthly or yearly. The buyer subscribes once and the next charges happen on their own.

## Frequently asked questions

### Does Snapp accept Pix?

Yes. Pix works through Mercado Pago, Efí, Pagar.me, XPag and Stripe, with a QR code and a copy-and-paste code.

### Can buyers pay in installments?

Yes, up to 12 installments on Mercado Pago and Efí cards. You set the maximum number of installments on each offer.

### Can I use two gateways on the same offer?

Yes. You can take Pix through one gateway and cards through another, with one provider per payment method.

### Which methods support subscriptions?

Cards through Stripe and PayPal. In both cases, the following charges happen on their own at the frequency you choose.

### Does the Snapp fee change with the payment method?

No. The Snapp fee is the same for cards, Pix, boleto and PayPal. What changes is the gateway fee. See [pricing](/precos).

---
title: Stripe checkout with one-click upsells | Snapp Checkout
description: Connect your Stripe account to a checkout with one-click upsells, order bumps, Apple Pay, Google Pay and subscriptions. 3% per approved sale, no monthly fee.
h1: A Stripe checkout with one-click upsells
nav: Stripe checkout
card: Use your own Stripe account with one-click upsells, Apple Pay, Google Pay and subscriptions.
related: checkout-paypal, vender-no-exterior, upsell-e-order-bump
slug: stripe-checkout
---

Snapp connects your Stripe account to a checkout built to sell digital products. The card is charged on your Stripe, the money lands in your Stripe balance and the buyer sees the page in their own language.

## How to connect your Stripe account

1. In the Snapp dashboard, open Acquirers and choose Stripe.
2. Paste your account's publishable key and API key. Restricted keys (`rk_`) are accepted.
3. Add the webhook URL shown in the dashboard to Stripe and paste the signing secret back.
4. In the offer, choose the Stripe account that will charge it.

You can connect several Stripe accounts, by country or by brand, and each offer uses the account you pick. Your keys are stored encrypted in Snapp.

## What the buyer can pay with

- Credit and debit cards
- Apple Pay and Google Pay
- Link, Stripe's autofill
- Klarna, Affirm, Amazon Pay, Cash App Pay, MB WAY, Bancontact, BLIK, EPS, Satispay, Pay by Bank and Pix

You can turn each method on or off in the offer. The methods on the last line work for one-time payments and show up when they're available on your Stripe account and the payment fits each method's country, currency and amount rules.

## One-click upsells and subscriptions

After a card purchase through Stripe, the buyer accepts the upsell in one click, without typing the card again. The upsell can be a one-time payment or a subscription. If the bank asks for 3D Secure authentication, it happens right on the upsell page.

The main offer can also be a subscription, billed daily, weekly, monthly or yearly. See the [upsell and order bump funnel](/upsell-e-order-bump).

## Currencies and tax

You can create offers in 16 currencies. If you turn on currency detection, the checkout can show the price in the local currency when it's supported and an exchange rate is available. If you sell to Europe, you can turn on Stripe Tax in the offer. VAT is added to the price, recorded for each sale and reported by period and country. More in [sell internationally](/vender-no-exterior).

## What it costs

Snapp charges 3% per approved sale and has no monthly fee. Stripe charges its own fee on your account, at the rates for your country. See the [pricing](/precos) page.

## Frequently asked questions

### Do I need a Stripe account?

Yes. The account is yours, and that's where the money goes. Snapp uses your keys to create the charge.

### Does Snapp hold the money from the sale?

No. The amount goes straight to your Stripe balance, and the payout schedule is Stripe's own.

### Does it work with a Stripe account outside Brazil?

It works with whatever Stripe account you have. The payment methods available depend on the account's country.

### Can I use Stripe and PayPal in the same offer?

Yes. Both show up in the same checkout and the buyer chooses. See the [PayPal checkout](/checkout-paypal).

### Does the checkout accept Apple Pay and Google Pay?

Yes, through Stripe. The buttons show up when the buyer's device and browser have the wallet set up.

### Can I take Pix with Stripe?

Yes, when Pix is available on your Stripe account. In the same offer you can also take Pix through Efí, Pagar.me, XPag or Mercado Pago.

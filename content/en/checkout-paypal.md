---
title: PayPal checkout for digital products | Snapp Checkout
description: Accept PayPal in the same checkout as cards and Pix, with subscriptions, order bumps and automatic delivery. The money goes straight to your PayPal balance.
h1: A PayPal checkout right next to cards
nav: PayPal checkout
card: PayPal in the same checkout as cards, with subscriptions and automatic delivery.
related: checkout-stripe, vender-no-exterior, link-de-pagamento
slug: paypal-checkout
---

In Snapp you connect your PayPal account and the PayPal button shows up in the same checkout as cards. The buyer chooses how to pay and the money lands in your PayPal balance.

## Why add PayPal to your checkout

Some buyers, especially in the United States and Europe, prefer to pay with PayPal because they already have a balance or a saved card there. With PayPal next to the card option, those buyers finish the purchase on the same screen.

## How to connect PayPal

1. In the PayPal developer dashboard, create an app and copy the Client ID and Client Secret.
2. In Snapp, open Acquirers, choose PayPal and paste both keys.
3. Add the webhook URL shown in the dashboard to PayPal. That's how declines, refunds and reversals come in.
4. In the offer, turn on PayPal and choose the account that gets paid.

Snapp accepts several PayPal accounts and each offer uses the one you pick.

## What works with PayPal

- **One-time payments and subscriptions**, with the recurring billing created on your PayPal account.
- **Order bumps** in the same payment.
- **Upsells after the purchase.** With PayPal's one-click purchase turned on, the buyer accepts a one-time upsell without approving again. Without it, they complete the upsell in a fallback checkout.
- **Automatic delivery** by email and access to the [membership area](/area-de-membros).

## PayPal and Stripe together

To sell outside Brazil, a common setup is cards through Stripe and PayPal in the same offer. A buyer who gives up on the card still finds PayPal on the same screen. See the [Stripe checkout](/checkout-stripe) and how to [sell internationally](/vender-no-exterior).

## What it costs

Snapp charges 3% per approved sale and has no monthly fee. PayPal charges its own fee directly on your account. See the [pricing](/precos) page.

## Frequently asked questions

### Does the money from the sale go through Snapp?

No. The payment is made to your PayPal account and the balance is available there, under PayPal's rules.

### Can I sell subscriptions through PayPal?

Yes. Snapp creates the plan on your PayPal account and renewal is automatic.

### Does PayPal show up together with cards and Pix?

Yes. Every payment method turned on in the offer shows up in the same checkout.

### Can I have more than one PayPal account?

Yes. Connect several accounts and choose which one gets paid for each offer.

### Do upsells work for buyers who paid with PayPal?

Yes. With PayPal's one-click purchase turned on, a one-time upsell is accepted in one click. Otherwise the buyer is taken to a fallback checkout to complete it.

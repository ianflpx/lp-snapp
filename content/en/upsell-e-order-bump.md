---
title: One-click upsells and order bumps | Snapp Checkout
description: Raise your average order value with order bumps at checkout and an upsell and downsell funnel after purchase, one click on card and a new Pix for Pix buyers.
h1: One-click upsells, downsells and order bumps
nav: Upsell and order bump
card: Order bumps on the payment screen and an upsell and downsell funnel after the purchase.
related: checkout-para-infoprodutos, checkout-stripe, link-de-pagamento
slug: upsell-and-order-bump
---

Snapp has all three order value tools in the same checkout. The order bump shows up on the payment screen, and the upsell and downsell show up right after the purchase, charged in one click on the card the buyer just used.

## Order bump, upsell and downsell

- **Order bump** is an add-on offer the buyer checks on the payment screen. It goes into the same charge as the main product.
- **Upsell** is an offer shown after the purchase is approved, on a page of its own. The buyer accepts it without entering their details again.
- **Downsell** is the cheaper offer shown to buyers who turned down the upsell.

## How order bumps work in Snapp

Each offer takes several order bumps. Each one has its own name, price, image, headline and deliverable, and you drag them to reorder. The buyer checks the ones they want and pays for everything at once.

## How the upsell funnel works

The funnel runs in sequence after the purchase is approved. Each upsell can have a downsell, and that downsell can have a second downsell. You can chain several upsells, and at the end the buyer lands on the thank-you page.

The upsell page is yours, built in the page builder you already use. Snapp gives you a script and the code for the accept and decline buttons. One page can offer more than one product for the buyer to choose from, and the price is always set on Snapp's server.

## Where the upsell is one-click

| How the buyer paid | What happens on the upsell |
|---|---|
| Card through Stripe | One click, for a one-time payment or a subscription |
| Amazon Pay, Cash App Pay or Klarna through Stripe | One click for a one-time payment |
| PayPal | One click for a one-time payment, with one-click purchase turned on |
| Card through Mercado Pago | One click for a single full payment |
| Pix | A new Pix with the buyer's details already filled in |
| Other methods | The buyer completes it in a fallback checkout you set |

## Upsells for Pix buyers

A buyer who paid with Pix and clicks buy on the upsell gets a new Pix on the same gateway, with name, email and CPF (Brazilian tax ID) already filled in and a QR code valid for 30 minutes. Once the Pix is paid, the funnel moves on to the next step. This works for Pix through Efí, Pagar.me, XPag, Mercado Pago and Stripe.

## Frequently asked questions

### What's the difference between an order bump and an upsell?

The order bump is chosen before paying, on the same screen and in the same charge. The upsell is offered after the purchase is approved, on another page.

### How many order bumps can I add to an offer?

Several. The dashboard shows how many are active and you reorder them by dragging.

### Do I need a page for the upsell?

Yes. The page is yours and can be built with any page builder. Paste in the Snapp script and the button code.

### Can the upsell be a subscription?

Yes. Through Stripe, a subscription upsell is also charged in one click.

### What if the card is declined on the upsell?

The buyer is taken to that step's fallback checkout to try again with another payment method.

### Do one-click upsells cost extra?

No. The same 3% per approved sale applies. See the [pricing](/precos) page.

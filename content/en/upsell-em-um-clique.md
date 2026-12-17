---
title: One-click upsells after checkout | Snapp Checkout
description: Offer a second product after payment with Snapp Checkout. Set up an upsell page, add a fallback checkout and see when a buyer can pay in one click.
h1: Sell a second product with a **one-click upsell**
nav: One-click upsell
card: Set up a post-purchase offer with a fallback payment option.
demo: upsell,card
related: upsell-e-order-bump, order-bump, formas-de-pagamento
slug: one-click-upsell
---

After payment, Snapp can take customers to another offer. With a supported payment method, they can accept a new charge without entering their card details again.

## Example workshop offer

| First purchase | Upsell |
|---|---|
| Photography course | Portrait workshop |
| **Status** Course paid for | **Invitation** Optional workshop |
| **Method** Card via Stripe | **Choice** Customer accepts |
| Course access | New card charge |

## How to build your upsell

1. **Add a step under Upsell.** Enter the product, price, delivery and URL of the offer page you built.
2. **Paste the script and buttons** into your page. Show the price, explain the charge and give clear options to accept or decline.
3. **Choose a fallback checkout.** Run a test purchase and check both paths before sharing the main offer.

## What changes with the payment method?

With Stripe card payments, customers can authorize an extra purchase in one click. Their bank may still require authentication. In Brazil, Pix buyers receive a new Pix request.

If a card is declined, the fallback checkout lets customers try another payment method. Their original purchase remains approved.

## Frequently asked questions

### Do I need my own upsell page?

Yes. Build the page on your site. Snapp supplies the script and button code.

### How is this different from an order bump?

An [order bump](/order-bump) is part of the initial payment. An upsell requires a new charge after purchase.

### What if the customer declines?

You can offer a simpler option as a downsell or move to the next [funnel step](/upsell-e-order-bump).

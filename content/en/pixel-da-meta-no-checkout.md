---
title: Meta Pixel on your checkout: what to check | Snapp Checkout
description: Which events your checkout should send to Meta, why a sale shows up twice or goes missing from the report, and how to check it all in a few minutes.
h1: Meta Pixel on your checkout: events, duplicates and checks
nav: Meta Pixel on your checkout
card: The right events, why sales go missing or duplicate and how to check.
related: integracoes, checkout-que-converte, teste-ab-checkout
slug: meta-pixel-checkout
---

Meta decides who sees your ad based on the sales it gets back. If your checkout sends the wrong sale, sends it twice or doesn't send it, the ad learns the wrong thing. This page shows what to check.

## The events that matter

| Event | What it means |
|---|---|
| PageView | The person opened the page |
| InitiateCheckout | The person reached the checkout |
| AddPaymentInfo | The person entered how they'll pay |
| Purchase | The sale was approved |

Purchase is the most important one because it carries the sale amount. Meta uses it to calculate the return on your ads.

## Browser and server

An event can come from two places. From the **browser**, with the pixel installed on the page. From the **server**, with the Conversions API.

The browser loses events when people use an ad blocker, decline tracking or close the page too soon. Server events don't depend on an open page, which makes them the better choice for the sale.

## Why a sale shows up twice

When the same event arrives both ways, Meta needs to know it's a single event. It compares the event name and its identifier. If both match and arrive [within 48 hours](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events), it counts once.

The most common causes of duplicate sales:

- A second Purchase code on the thank-you page, without the same identifier.
- Two tools sending the same sale to the same pixel.
- The thank-you page being reloaded and firing the event again.

The simple rule: pick a single place to send Purchase from.

## Why a sale goes missing from the report

- **Pay-later codes such as Pix and boleto.** The sale only exists once the payment is confirmed. Someone who generated the code and didn't pay isn't a sale.
- **Attribution window.** Meta only credits an ad for purchases made within the period set in the campaign.
- **Wrong pixel.** The ad uses one pixel and the checkout sends to another.
- **Expired or deleted token.** Without it, server events stop.

## How Snapp sends events

You add the pixel and the Conversions API token to the offer. The checkout sends PageView, InitiateCheckout and AddPaymentInfo from the browser. From the server it sends InitiateCheckout, with the same identifier as the browser event, and Purchase.

Purchase goes out 10 minutes after the sale and already includes accepted upsells, so Meta gets the real order value. That's why you shouldn't add another Purchase to your thank-you page.

An offer accepts more than one pixel. The other platforms are listed in [integrations](/integracoes).

## Check it in five steps

1. Open Meta Events Manager and choose the pixel your campaign uses.
2. Visit your checkout and see whether PageView and InitiateCheckout show up.
3. After a sale, wait a few minutes and look for Purchase with the right amount.
4. Compare the day's purchases with your sales dashboard. They don't have to match, but Meta shouldn't show more purchases than the dashboard.
5. Read the event quality notices. They tell you which data helps match the buyer.

## Frequently asked questions

### Do I need both the pixel and the Conversions API?

Using both is best. The browser shows the path to the checkout and the server makes sure the sale arrives.

### Why does Purchase take a while to show up?

With Snapp it goes out 10 minutes after the sale, so it can include the upsells. Meta may also take some time to show it in the report.

### Does Meta's number have to match my dashboard?

Not exactly. Meta shows the purchases it attributes to ads within the chosen window. The dashboard shows every sale.

### Can I use more than one pixel in the same offer?

Yes. Each pixel receives the offer's events.

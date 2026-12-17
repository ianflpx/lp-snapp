---
title: Custom checkout with your branding | Snapp Checkout
description: Pick one of six checkout templates, adjust the theme, colors, banners and button text, and choose what the buyer fills in, all with a live preview.
h1: Customize your checkout and see the change right away
nav: Customize checkout
card: Template, colors, banners, buyer fields and your own domain, with a live preview.
related: checkout-com-dominio-proprio, cupom-de-desconto, checkout-transparente
slug: customize-checkout
---

In the offer editor you choose the checkout template, the colors, the banners and the details the buyer fills in. The preview next to it shows the page the way the buyer will see it, on mobile or desktop.

## Six checkout templates

The template changes the page structure. The product, the price and the payment methods stay the same, so you can switch templates without rebuilding the offer.

- Order summary at the top and payment methods in a list. This is the default template.
- Collapsible summary, grouped fields and payment methods in blocks.
- Header with the product and the coupon field in plain view.
- No summary at the top, straight to the buyer's details and payment.
- Summary bar on mobile, express payment at the top and order bumps as cards.
- Large price at the top, payment methods in rows and order bumps as smaller cards.

To find out which template sells best with your audience, compare two of them in an A/B test.

## Theme, colors and banners

The checkout has a light or dark theme. The main color applies to the payment section, the order bump and the highlights. The price color applies to the product price and the order total.

You can add up to 3 banners at the top and up to 3 at the bottom of the checkout, below the buy button. Use them for images of the offer or the guarantee, and drag to reorder.

## Buy button and payment methods

The buy button text is yours, up to 40 characters. If you leave the field empty, the button uses the default text in the checkout's language, such as "Buy now".

On mobile, the payment button can follow the page as the buyer scrolls. On desktop and tablet, it stays at the end of the form.

Drag the payment methods to set the order they appear in, and the first one opens already selected. In the two templates with order bumps as cards, PayPal, Apple Pay and Google Pay sit at the top as express payment, outside that order.

## Details the buyer fills in

Name and email are always required. Turn on the rest based on what you need:

- **Phone with country code.** The country defaults to the visitor's. The number goes to the Meta Conversions API, which helps match the sale to the ad, and it's also sent in the webhook.
- **Brazilian tax ID (CPF or CNPJ).** The buyer's tax document is saved with the sale and sent in the webhook.
- **Full address.** Street, number, city and state, for physical products.
- **Country and postal code only.** This is what Stripe uses to verify the card, and it helps approve international sales without making the checkout longer.
- **Date of birth.** Sent to the Meta Conversions API to improve how events match user profiles.

Every extra field is one more step for the buyer. Turn on only the ones you use.

## Language, currency and domain

The checkout is available in 18 languages. With automatic detection on, it identifies the visitor's country by IP and opens in their language. The language you chose for the offer is the fallback.

Currency detection shows the price in the local currency when it's supported and an exchange rate is available. More in [sell internationally](/vender-no-exterior).

The checkout can also open on your own domain, such as `checkout.yourbrand.com`. You create a DNS record at your provider and the checkout opens on that address once it's verified. DNS propagation can take a few hours.

## Coupons, countdown timer and WhatsApp button

- **Discount coupons** as a percentage, with an optional expiration date and usage limit. When coupons are on, the buyer sees the field to add one.
- **Countdown timer** in a bar pinned to the top, with your text, the time in minutes and your colors. The countdown starts on the first visit and doesn't restart if the buyer reloads the page. When it reaches zero, the bar stops and the checkout stays open, so use the timer when the deal really has a deadline.
- **WhatsApp button** pinned to the corner of the screen. When the buyer taps it, a chat opens on your WhatsApp with the message you wrote. You choose the side of the screen and the color.

## Live preview and test purchase

The editor preview updates as you edit and switches between mobile and desktop. Click any part of the checkout in the preview to jump straight to its settings.

Before you promote the offer, generate a test purchase link. It runs through the complete checkout, with order bumps, automations and upsell, without a real charge. The link uses the last saved version of the offer and is valid for 5 minutes.

## Frequently asked questions

### Do I need to know how to code to customize the checkout?

No. Template, colors, banners, fields and buttons are all set in the offer editor.

### Does switching templates change what I've already set up?

No. The template only changes the page structure. Product, price and payment methods stay as they were.

### How many banners can I add?

Up to 3 at the top and up to 3 at the bottom of the checkout, below the buy button.

### Can I ask only for name and email?

Yes. That's the minimum. Phone, tax ID, address and date of birth are optional, and you turn each one on or off in the offer.

### Can I use my own domain for the checkout?

Yes. Point one of your subdomains to Snapp with a DNS record and the checkout opens there once it's verified.

### Does customizing the checkout cost extra?

No. All of this comes with every Snapp account. See the [pricing](/precos) page.

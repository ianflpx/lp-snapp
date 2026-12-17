---
title: Use a custom checkout domain | Snapp Checkout
description: Put your brand in your checkout URL. Learn how to add a CNAME record, verify your domain in Snapp and assign it to individual offers.
h1: Use a **custom domain** for checkout
nav: Custom domain
card: Connect a subdomain and choose which offers use it.
demo: globe,lock
related: personalizar-checkout, checkout-transparente, link-de-pagamento
slug: custom-checkout-domain
---

Snapp Checkout lets you share a payment link under your brand’s web address. Connect a subdomain once, then assign it to the offers you choose.

## Example checkout address

| Default | Custom |
|---|---|
| Snapp link | Branded link |
| **Domain** pay.snappcheckout.com | **Domain** checkout.example.com |
| **Offer** Drawing course | **Offer** Drawing course |
| Default address | Verified domain |

## How to connect your domain

1. **Add your subdomain** under Integrations, then Domains. Try `checkout.example.com` to keep checkout separate from your main site.
2. **Create a CNAME record** at your DNS provider. Copy the target shown in Snapp and wait for the record to update.
3. **Verify the domain** in Snapp and select it under Link and domain in the offer. Save and open the new link.

## Why does the link still show the old domain?

Verification makes the domain available. You choose where to use it for each offer. Open the offer, check the selected domain and copy the updated link to your buy button.

If verification is pending, compare the CNAME name and target against the dashboard. DNS updates can take a few hours.

## Frequently asked questions

### Can I use the same domain for several offers?

Yes. Select the verified domain for each offer you want to publish under that address.

### Can I choose the code at the end of the URL?

Snapp generates the offer code. The custom domain changes the address before that code.

### Does this put the form on my website?

A custom domain changes the URL. Use [embedded checkout](/checkout-transparente) to place the form on your sales page.

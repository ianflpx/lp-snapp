---
title: Chargeback and dispute center | Snapp Checkout
description: See each dispute with its deadline, the evidence Snapp gathers from the sale and a PDF dossier. On Stripe and PayPal, send the defense from the dashboard.
h1: Chargebacks and disputes with the evidence already gathered
nav: Chargebacks and disputes
card: Deadline for each dispute, sale evidence, a PDF dossier and sending the defense to the gateway.
related: checkout-stripe, checkout-paypal, area-de-membros
slug: chargebacks
---

The Snapp Disputes page shows every chargeback with its response deadline and the evidence Snapp has already gathered from the sale. You review the evidence, check the defense text and send it to the gateway, or download everything to respond on your own.

## What the list shows

Each dispute shows the buyer, the offer, the gateway, the amount, the reason, the date it was opened and a Respond by column with the time left before the deadline. Once the deadline passes, the column shows Deadline passed.

Tabs separate disputes awaiting a response, under review, won, lost and inquiries. The Responded column tells you whether the response went out through Snapp, was given directly on the gateway or doesn't exist yet.

The page brings together disputes from Stripe, PayPal and Whop. It also includes reversals that arrive already decided, such as Pix MED (the Pix refund mechanism in Brazil) and Mercado Pago chargebacks.

## Evidence Snapp gathers from the sale

When a Stripe or PayPal dispute opens, Snapp saves a copy of the sale evidence. The copy is made right away because email content and the purchase IP stop being stored after a while.

- **Delivery and use:** purchase email delivered to the buyer, click on the access link, sign-in to the membership area, lessons opened and joining Discord.
- **Payment:** 3D Secure authentication, payment with Apple Pay or Google Pay, security code (CVC) checked, IP country matching the card country and purchase IP recorded.
- **Sale:** no refund on the sale and a product description on the offer.

The checks change with the dispute reason. For fraud, authentication and IP matter. When the buyer says they didn't receive the product, delivery and access matter. Each email shows up the way the buyer received it, with sent, delivered and clicked details.

## Evidence strength

Snapp rates the evidence as Strong, Medium or Weak based on what it found. In a fraud dispute, for example, a payment authenticated with 3D Secure is enough to make the evidence strong. The rating is a suggestion. Whether to contest is your call.

## Defense written in English

The defense goes out in English, the language the buyer's bank and PayPal read. An AI writes the text using only the facts in the dossier. The buyer's name, email and IP aren't sent to the AI and are added to the text afterward.

Along with the defense comes a summary in Portuguese of what it argues and which evidence is missing. You can edit the text, which has up to 2,000 characters, or ask for a new one. If the AI doesn't respond, a ready-made template built from the same facts is used instead.

## PDF dossier

The dossier puts together, in English, the purchase summary, the payment checks, the defense, the access timeline and an image of each delivery email as the buyer received it. You can download the PDF and copy the defense text to use wherever you need.

## Sending to the gateway

On Stripe and PayPal, the send button submits the defense, the PDF dossier and the purchase receipt to the gateway. You can only send once: after that, the evidence can't be changed or added to. That's why the dashboard asks you to confirm first.

| Gateway | How to respond |
|---|---|
| Stripe | Through Snapp. If you connected Stripe with a restricted key, the key needs the `Disputes: Write` and `Files: Write` permissions. Without them, submit the PDF and text through the Stripe Dashboard. |
| PayPal | Through Snapp, when PayPal accepts evidence at that stage of the dispute and the PayPal app has the `Customer disputes` permission. At the inquiry stage, PayPal only accepts a message to the buyer, and you respond in the Resolution Center. |
| Whop | The dispute shows up in the list and the numbers. You respond in the Whop dashboard. |
| Pix MED and Mercado Pago | They arrive already decided and count toward the list and the chargeback rate. |

If the deadline has passed, the evidence was already submitted through the gateway's dashboard or the gateway rejects the submission, Snapp keeps the evidence for reference and you respond with the PDF and text in the gateway's dashboard.

## Dispute numbers

At the top of the page you see the chargeback rate, open disputes, the amount at stake in ongoing disputes and the win rate. The chargeback rate compares disputes with paid sales in the period, and inquiries don't count toward it. The win rate only counts disputes that have been decided.

Below that are a chart of disputes by day, week or month and a breakdown by reason. You can filter by period and gateway and search by buyer name or email.

## Frequently asked questions

### Which gateways can I respond to through Snapp?

Stripe and PayPal. On both, Snapp builds the dossier and sends the defense. On other gateways, the dispute shows up in the list and the numbers, and you respond in the gateway's dashboard.

### Does Snapp decide whether to contest?

No. Evidence strength is a suggestion based on what Snapp found in the sale. You decide whether to contest.

### Is the defense sent in Portuguese?

No. The defense and the dossier go out in English, the language the bank and PayPal read. The dashboard shows you a summary in Portuguese.

### Can I submit evidence more than once?

No. Submitting through Snapp happens only once, and after that the evidence can't be changed or added to. Review the text and the PDF before you confirm.

### What if my Stripe key doesn't have permission?

Snapp lets you know, and you can respond through the Stripe Dashboard with the PDF and the text. To send through Snapp, add `Disputes: Write` and `Files: Write` to the restricted key connected under Acquirers.

### Does the disputes page cost extra?

No. It comes with every Snapp account. See the [pricing](/precos) page.

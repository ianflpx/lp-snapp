---
title: Recurring payment links for subscriptions | Snapp Checkout
description: Create recurring payment links with Stripe or PayPal. Set a billing schedule, track renewals in Snapp and connect a subscription to your membership area.
h1: Create a **recurring payment link**
nav: Recurring payments
card: Set up subscription billing and track renewals with Stripe or PayPal.
demo: repeat,card
related: checkout-stripe, checkout-paypal, area-de-membros
slug: recurring-payment-links
---

Create a subscription offer in Snapp Checkout to collect a monthly fee. Customers sign up through your link once and your provider handles future charges.

## Example monthly book club

| Sign-up | Renewal |
|---|---|
| Book club | Next month |
| **Billing** Monthly | **Charge** Same plan |
| **Subscription** First payment | **Record** New sale in Snapp |
| First month paid | Renewal approved |

## How to create a subscription link

1. **Connect [Stripe](/checkout-stripe) or [PayPal](/checkout-paypal).** Choose which account will process renewals.
2. **Select recurring billing under Payment.** Set the amount per period and choose daily, weekly, monthly or annual billing.
3. **Share your link** with the price and frequency clearly stated. Track charges under Plans in Snapp.

## How do installments differ from subscriptions?

Installments split a fixed total into multiple payments. A subscription charges for another period at each renewal.

Take a course with a fixed end date and a club that publishes a new ebook each month. Students might pay for the course in installments. Club members pay to keep receiving books.

## Frequently asked questions

### Do I need to send a fresh link every month?

Renewals are automatic. The provider attempts each payment on schedule. Check the dashboard to see which charges went through.

### Can I reuse a one-time payment link for recurring billing?

A one-time link covers an individual purchase. Create a subscription offer with Stripe or PayPal to collect recurring payments.

### When does access end after cancellation?

In the [Snapp membership area](/area-de-membros), members keep access until the end of the period they’ve paid for.

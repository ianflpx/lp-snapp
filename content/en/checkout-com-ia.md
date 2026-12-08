---
title: AI checkout: Snapp inside Claude and ChatGPT | Snapp
description: Connect Snapp to Claude and ChatGPT over MCP and just ask: create an offer, set up an A/B test, check sales and abandoned carts, manage subscriptions.
h1: Run your checkout by talking to your AI
nav: AI checkout
card: MCP server for Claude and ChatGPT: create offers, check sales and run tests from the chat.
slug: ai-checkout
related: integracoes, checkout-que-converte, link-de-pagamento
---

Snapp has an MCP server, the standard that connects AI assistants to other systems. Once it is connected, you ask Claude or ChatGPT for what you would do in the dashboard, such as creating an offer, checking this week's sales or setting up an A/B test, and the AI does it on your account.

## What you can ask for

- **Offers:** create, edit, duplicate and archive offers, including the upsell and downsell funnel.
- **A/B tests:** set up a test between offers and read the results of each variant.
- **Sales and numbers:** check sales, revenue, funnel, UTM sources, customers and abandoned carts.
- **Subscriptions and refunds:** cancel subscriptions and refund sales made through Stripe.
- **Operations:** handle disputes, the membership area, domains, webhooks and integrations.

Every change asks for your confirmation first. The AI never sees or changes gateway credentials, payouts or your password.

## How to connect

1. In Claude, add a custom connector with the address `https://mcp.snappcheckout.com/mcp`. In ChatGPT, add the same address in developer mode.
2. Sign in with your Snapp email and password or with Google. There is no key to copy.
3. Ask in plain language, the way you would ask someone on your team.

The server also works with Claude Code, Codex and Gemini CLI. For clients that cannot sign in through the browser, use an API key from the dashboard.

## Example requests

- "Create an offer for my photography course at $97, in English, with card and PayPal."
- "How much did I sell this week, and which campaign did each sale come from?"
- "Set up an A/B test between the current offer and a copy with the price front and center."
- "Which carts were abandoned today?"

## AI inside the dashboard

Three AI features live inside Snapp itself. The Snapp team turns them on account by account:

- **Create with AI:** you describe the product in the chat and get a ready offer, with the link, images, order bump, email and the PDF deliverable. The AI builds the plan and the offer is only saved after you click.
- **Snapp Assistant:** answers questions, reads your account data and takes you to the right screen. It does not change anything on your account.
- **Meta Ads with real sales:** matches your Meta spend with Snapp sales by campaign, ad set and ad, shows ROAS, cost per sale and profit, and recommends what to pause or scale.

## Frequently asked questions

### What is the Snapp MCP server?

It is the connection that lets Claude, ChatGPT and other assistants use your Snapp account. The address is `https://mcp.snappcheckout.com/mcp` and you sign in with your own account.

### Can the AI change something without me knowing?

No. Every change asks for confirmation first. Gateway credentials, payouts and your password are out of the AI's reach.

### Which assistants work with Snapp?

Claude, ChatGPT, Claude Code, Codex and Gemini CLI.

### Does the AI see my buyers' data?

It looks up sales and customers when you ask, with the same access you have in the dashboard, and only on your account.

### Does connecting an AI cost extra on Snapp?

No. The MCP server is part of every account. Using Claude or ChatGPT follows the plan you have with each of them.

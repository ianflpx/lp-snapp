---
title: Link de pagamento recorrente para assinaturas | Snapp Checkout
description: Crie um link de pagamento recorrente com Stripe ou PayPal. Escolha a frequência, acompanhe renovações no painel e vincule a assinatura à área de membros.
h1: Crie um **link de pagamento recorrente**
nav: Pagamento recorrente
card: Cobre uma assinatura e acompanhe cada renovação pela Stripe ou pelo PayPal.
demo: repeat,card
related: checkout-stripe, checkout-paypal, area-de-membros
---

Para cobrar uma mensalidade, crie uma oferta de assinatura no Snapp Checkout. O cliente assina pelo link uma vez e o gateway processa as próximas cobranças.

## Exemplo de um clube de leitura

| Adesão | Renovação |
|---|---|
| Clube de leitura | Próximo mês |
| **Frequência** Mensal | **Cobrança** Mesmo plano |
| **Assinatura** Primeiro pagamento | **Registro** Nova venda no painel |
| Primeiro mês pago | Renovação aprovada |

## Como criar o link de assinatura

1. **Conecte a [Stripe](/checkout-stripe) ou o [PayPal](/checkout-paypal).** Escolha a conta que vai processar as renovações.
2. **Em Pagamento, selecione Assinatura Recorrente.** Defina o valor por período e a frequência diária, semanal, mensal ou anual.
3. **Divulgue o link** com o valor e a frequência visíveis. Acompanhe as cobranças em Planos no painel do Snapp.

## Parcelamento e assinatura são a mesma coisa?

Uma compra parcelada divide um valor total em parcelas. A assinatura cobra pelo próximo período a cada renovação.

Pense em um curso com início e fim definidos e em um clube que entrega um livro digital novo todo mês. No curso, o aluno pode parcelar o preço total. No clube, ele paga para continuar recebendo os livros.

## Perguntas frequentes

### Preciso enviar um novo link todo mês?

A renovação é automática. O gateway tenta cobrar cada ciclo conforme a frequência contratada. Confira no painel se o pagamento foi aprovado.

### Posso usar um link de Pix comum para renovar uma assinatura?

Um Pix avulso paga uma compra. Para a cobrança recorrente descrita aqui, use uma oferta de assinatura na Stripe ou no PayPal.

### Quando o assinante perde o acesso se cancelar?

Na [área de membros do Snapp](/area-de-membros), ele mantém o acesso até o fim do período que já pagou.

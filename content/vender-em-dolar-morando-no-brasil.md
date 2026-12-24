---
title: Como vender em dólar morando no Brasil | Snapp Checkout
description: O que conferir na conta de pagamento, como funciona a conversão para real e como montar uma oferta em dólar para vender produto digital a partir do Brasil.
h1: Como vender em dólar morando no Brasil
nav: Vender em dólar morando no Brasil
card: Conta de pagamento, conversão para real e a oferta em dólar, passo a passo.
related: vender-no-exterior, checkout-stripe, checkout-paypal
publishAt: 2027-01-05
---

Dá para vender produto digital em dólar sem sair do Brasil. O comprador paga em dólar, a sua conta de pagamento processa a venda e você recebe conforme as regras dela. Três coisas decidem quanto sobra: a moeda que a conta aceita cobrar, a conversão e as taxas.

## Moeda da cobrança e moeda do recebimento

São duas moedas diferentes, e confundir as duas é o erro mais comum.

- **Moeda da cobrança** é a que o comprador vê e paga. É ela que você escolhe na oferta.
- **Moeda do recebimento** é a que chega ao seu banco. Quem define é a conta de pagamento, pelo país em que foi aberta.

Quando as duas são diferentes, a conta converte o valor e pode cobrar por isso. Uma conta aberta no Brasil normalmente repassa em real.

## O que conferir na sua conta antes de anunciar

1. **Se ela cobra em dólar.** As moedas liberadas dependem do país da conta. Na Stripe, veja a lista em [moedas aceitas](https://docs.stripe.com/currencies).
2. **Em que moeda ela repassa.** No PayPal do Brasil, por exemplo, o valor recebido em outra moeda é convertido para real.
3. **Quanto custa a conversão.** Ela pode aparecer como uma taxa separada ou dentro da cotação usada.
4. **Se cartão de outro país paga taxa maior.** Muitas contas têm uma tabela só para cartão internacional.
5. **Em quantos dias o dinheiro fica disponível.** O prazo da venda internacional pode ser diferente do prazo da venda no Brasil.

## Faça a conta com um exemplo

Os números abaixo são inventados para mostrar a conta. Troque pelos da sua tabela.

| Etapa | Exemplo |
|---|---|
| Preço da oferta | US$ 27,00 |
| Taxa do gateway (5% + US$ 0,40) | US$ 1,75 |
| Taxa do Snapp (3%) | US$ 0,81 |
| Conversão (2%) | US$ 0,54 |
| Sobra antes do anúncio e dos impostos | US$ 23,90 |

O que sobra é o teto do que você pode gastar em anúncio para trazer um comprador. Se a conta fecha apertada, um [order bump](/order-bump) ajuda, porque aumenta o pedido sem um segundo clique de anúncio.

## Monte a oferta em dólar

1. Conecte a sua conta [Stripe](/checkout-stripe) ou [PayPal](/checkout-paypal) no Snapp.
2. Crie a oferta com o preço em dólar e o checkout em inglês, ou no idioma do seu público.
3. Escreva o nome e a descrição do produto no mesmo idioma.
4. Ligue as formas de pagamento que o público do país usa. Nos Estados Unidos, cartão, Apple Pay, Google Pay e PayPal cobrem boa parte dos compradores.
5. Faça a compra teste e leia o e-mail de entrega como se você fosse o cliente.

## Cuidados com nota, imposto e nome na fatura

Venda para fora também é receita. Fale com um contador sobre a nota fiscal e os impostos do seu caso, de preferência antes de ganhar volume.

Confira também o nome que aparece na fatura do cartão. Se o comprador não reconhece o nome, ele pede o estorno, mesmo tendo gostado do produto.

## Perguntas frequentes

### Preciso abrir empresa nos Estados Unidos para vender em dólar?

Não necessariamente. Depende do que a sua conta de pagamento aceita. O Snapp trabalha com a conta que você já tem, no país em que ela foi aberta.

### Recebo em dólar ou em real?

Depende da conta de pagamento. Uma conta brasileira normalmente converte e repassa em real. O Snapp não segura nem converte o valor da venda.

### Quanto o Snapp cobra na venda em dólar?

A mesma taxa das outras moedas: 3% por venda aprovada, que cai conforme você vende. Veja os [preços](/precos).

### O comprador vê o preço em dólar ou na moeda dele?

Ele vê a moeda da oferta. Com a detecção de moeda ligada, o checkout pode mostrar o preço na moeda do país do comprador quando ela é compatível.

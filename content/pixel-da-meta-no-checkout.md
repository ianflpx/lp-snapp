---
title: Pixel da Meta no checkout: o que conferir | Snapp Checkout
description: Quais eventos o checkout deve mandar para a Meta, por que a venda aparece em dobro ou some do relatório e como conferir tudo em poucos minutos.
h1: Pixel da Meta no checkout: eventos, duplicação e conferência
nav: Pixel da Meta no checkout
card: Os eventos certos, por que a venda some ou duplica e como conferir.
related: integracoes, checkout-que-converte, teste-ab-checkout
publishAt: 2027-01-26
---

A Meta decide para quem mostrar o seu anúncio pelas vendas que recebe de volta. Se o checkout manda a venda errada, em dobro ou não manda, o anúncio aprende errado. Esta página mostra o que conferir.

## Os eventos que importam

| Evento | O que significa |
|---|---|
| PageView | A pessoa abriu a página |
| InitiateCheckout | A pessoa chegou ao checkout |
| AddPaymentInfo | A pessoa informou como vai pagar |
| Purchase | A venda foi aprovada |

O Purchase é o mais importante, porque leva o valor da venda. É por ele que a Meta calcula o retorno do anúncio.

## Navegador e servidor

O evento pode sair de dois lugares. Pelo **navegador**, com o pixel instalado na página. Pelo **servidor**, com a API de Conversões.

O navegador perde eventos quando a pessoa usa bloqueador de anúncio, recusa o rastreamento ou fecha a página antes da hora. O envio pelo servidor não depende da página aberta, por isso é o mais indicado para a venda.

## Por que a venda aparece em dobro

Quando o mesmo evento chega pelos dois caminhos, a Meta precisa saber que é um só. Ela compara o nome do evento e o identificador dele. Se os dois são iguais e chegam [dentro de 48 horas](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events), conta uma vez.

As causas mais comuns de venda em dobro:

- Um segundo código de Purchase na página de obrigado, sem o mesmo identificador.
- Duas ferramentas enviando a mesma venda para o mesmo pixel.
- A página de obrigado recarregada, disparando o evento de novo.

A regra simples: escolha um lugar só para mandar o Purchase.

## Por que a venda some do relatório

- **Pix e boleto.** A venda só existe quando o pagamento é confirmado. Quem gerou o código e não pagou não é uma venda.
- **Janela de atribuição.** A Meta só credita ao anúncio a compra feita dentro do prazo configurado na campanha.
- **Pixel errado.** O anúncio usa um pixel e o checkout manda para outro.
- **Token vencido ou apagado.** Sem ele, o envio pelo servidor para.

## Como o Snapp envia os eventos

Você informa o pixel e o token da API de Conversões na oferta. O checkout manda PageView, InitiateCheckout e AddPaymentInfo pelo navegador. Pelo servidor vão o InitiateCheckout, com o mesmo identificador do navegador, e o Purchase.

O Purchase sai 10 minutos depois da compra e já soma os upsells aceitos. Assim a Meta recebe o valor real do pedido. Por isso, não coloque outro Purchase na sua página de obrigado.

A oferta aceita mais de um pixel. As outras plataformas estão em [integrações](/integracoes).

## Confira em cinco passos

1. Abra o Gerenciador de Eventos da Meta e escolha o pixel que a campanha usa.
2. Visite o seu checkout e veja se o PageView e o InitiateCheckout aparecem.
3. Depois de uma venda, espere alguns minutos e procure o Purchase com o valor certo.
4. Compare o número de compras do dia com o painel de vendas. Eles não precisam ser iguais, mas a Meta não deveria mostrar mais compras que o painel.
5. Leia os avisos de qualidade do evento. Eles dizem quais dados ajudam a encontrar o comprador.

## Perguntas frequentes

### Preciso do pixel e da API de Conversões?

O ideal é usar os dois. O navegador mostra o caminho até o checkout e o servidor garante que a venda chegue.

### Por que o Purchase demora para aparecer?

No Snapp ele sai 10 minutos depois da compra, para levar o valor dos upsells junto. A Meta ainda pode levar um tempo para mostrar no relatório.

### O número da Meta precisa bater com o do painel?

Não exatamente. A Meta mostra as compras que ela atribui aos anúncios, dentro da janela escolhida. O painel mostra todas as vendas.

### Posso usar mais de um pixel na mesma oferta?

Sim. Cada pixel recebe os eventos da oferta.

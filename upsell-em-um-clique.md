# Venda um segundo produto com upsell em um clique

> Ofereça outro produto depois da compra com o Snapp. Monte a página de upsell, configure o checkout alternativo e veja o que muda no cartão e no Pix.

Página: https://www.snappcheckout.com/upsell-em-um-clique

Depois da compra aprovada, o Snapp pode levar o cliente a uma nova oferta. Em pagamentos compatíveis, ele aceita a cobrança sem digitar o cartão outra vez.

## Exemplo de venda de uma oficina

| Primeira compra | Upsell |
|---|---|
| Curso de fotografia | Oficina de retrato |
| **Status** Curso pago | **Convite** Aula prática opcional |
| **Meio** Cartão pela Stripe | **Decisão** Cliente aceita o preço |
| Acesso ao curso | Nova cobrança no cartão |

## Como montar o upsell

1. **Adicione um passo em Upsell.** Informe produto, preço, entrega e endereço da página que você preparou para a oferta.
2. **Cole o script e os botões** na sua página. Mostre o preço, o que será cobrado e as opções de aceitar ou recusar.
3. **Escolha o checkout alternativo.** Faça uma compra teste e percorra os dois caminhos antes de divulgar a oferta principal.

## O que acontece quando o pagamento muda?

Em uma compra no cartão pela Stripe, o cliente pode autorizar o extra em um clique. O banco ainda pode pedir autenticação. No Pix, o Snapp gera outro Pix para o cliente pagar.

Se o cartão for recusado, o checkout alternativo dá outra forma de concluir a compra do extra. A compra original continua aprovada.

## Perguntas frequentes

### Preciso ter uma página para o upsell?

Sim. Você cria a página no seu construtor. O Snapp fornece o script e os códigos dos botões.

### Qual a diferença para um order bump?

O [order bump](https://www.snappcheckout.com/order-bump) entra na cobrança inicial. No upsell, o cliente aceita uma nova cobrança depois de pagar.

### E se o cliente recusar a oferta?

Você pode mostrar um downsell com uma opção mais simples ou seguir para a próxima etapa do [funil](https://www.snappcheckout.com/upsell-e-order-bump).

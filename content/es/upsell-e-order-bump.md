---
title: Upsell en un clic y order bump | Snapp Checkout
description: Aumenta el ticket promedio con order bump en el checkout y un embudo de upsell y downsell después de la compra, en un clic con tarjeta y con un Pix nuevo.
h1: Upsell en un clic, downsell y order bump
nav: Upsell y order bump
card: Order bump en la pantalla de pago y embudo de upsell y downsell después de la compra.
related: checkout-para-infoprodutos, checkout-stripe, link-de-pagamento
slug: upsell-y-order-bump
---

Snapp tiene las tres herramientas para subir el ticket en el mismo checkout. El order bump aparece en la pantalla de pago, y el upsell y el downsell aparecen justo después de la compra, cobrados en un clic con la tarjeta que el comprador acaba de usar.

## Order bump, upsell y downsell

- **Order bump** es una oferta complementaria que el comprador marca en la pantalla de pago. Entra en el mismo cobro del producto principal.
- **Upsell** es una oferta que se muestra después de la compra aprobada, en una página propia. El comprador la acepta sin volver a escribir sus datos.
- **Downsell** es la oferta más barata que aparece para quien rechazó el upsell.

## Cómo funciona el order bump en Snapp

Cada oferta acepta varios order bumps. Cada uno tiene su propio nombre, precio, imagen, llamado y entregable, y los arrastras para cambiar el orden. El comprador marca los que quiera y paga todo de una vez.

## Cómo funciona el embudo de upsell

El embudo corre en secuencia después de la compra aprobada. Cada upsell puede tener un downsell, y el downsell puede tener un segundo downsell. Puedes encadenar varios upsells, y al final el comprador llega a la página de agradecimiento.

La página del upsell es tuya, hecha en el constructor que ya usas. Snapp te da un script y el código de los botones de aceptar y rechazar. Una misma página puede ofrecer más de un producto para que el comprador elija, y el precio siempre se define en el servidor de Snapp.

## Dónde el upsell es en un clic

| Cómo pagó el comprador | Qué pasa en el upsell |
|---|---|
| Tarjeta por Stripe | Un clic, en pago único o suscripción |
| Amazon Pay, Cash App Pay o Klarna por Stripe | Un clic en pago único |
| PayPal | Un clic en pago único, con la compra en un clic activada |
| Tarjeta por Mercado Pago | Un clic en pago de contado |
| Pix | Un Pix nuevo con los datos del comprador ya llenos |
| Otros métodos | El comprador termina en un checkout alternativo que tú defines |

## Upsell para quien pagó con Pix

Quien compró con Pix y hace clic en comprar en el upsell recibe un Pix nuevo en la misma pasarela de pago, con nombre, correo y CPF ya llenos y un código QR válido por 30 minutos. Una vez pagado el Pix, el embudo sigue al siguiente paso. Funciona con Pix por Efí, Pagar.me, XPag, Mercado Pago y Stripe.

## Preguntas frecuentes

### ¿Cuál es la diferencia entre order bump y upsell?

El order bump se elige antes de pagar, en la misma pantalla y en el mismo cobro. El upsell se ofrece después de la compra aprobada, en otra página.

### ¿Cuántos order bumps puedo poner en una oferta?

Varios. El panel muestra cuántos están activos y los reordenas arrastrando.

### ¿Necesito una página para el upsell?

Sí. La página es tuya y puede hacerse en cualquier constructor. Pegas en ella el script de Snapp y el código de los botones.

### ¿El upsell puede ser una suscripción?

Sí. Por Stripe, el upsell de suscripción también se cobra en un clic.

### ¿Y si la tarjeta se rechaza en el upsell?

El comprador pasa al checkout alternativo de ese paso para intentarlo de nuevo con otro método de pago.

### ¿El upsell en un clic tiene costo extra?

No. Aplica la misma comisión de 3% por venta aprobada. Mira la página de [precios](/precos).

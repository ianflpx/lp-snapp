---
title: Checkout con PayPal para productos digitales | Snapp Checkout
description: Acepta PayPal en el mismo checkout de la tarjeta y de Pix, con suscripciones, order bump y entrega automática. El dinero llega directo a tu saldo de PayPal.
h1: Checkout con PayPal junto a la tarjeta
nav: Checkout con PayPal
card: PayPal en el mismo checkout de la tarjeta, con suscripciones y entrega automática.
related: checkout-stripe, vender-no-exterior, link-de-pagamento
slug: checkout-paypal
---

En Snapp conectas tu cuenta de PayPal y el botón de PayPal aparece en el mismo checkout de la tarjeta. El comprador elige cómo pagar y el dinero llega a tu saldo de PayPal.

## Por qué poner PayPal en el checkout

Una parte de los compradores, sobre todo en Estados Unidos y en Europa, prefiere pagar con PayPal porque ya tiene saldo o una tarjeta guardada ahí. Con PayPal junto a la tarjeta, ese comprador termina la compra en la misma pantalla.

## Cómo conectar PayPal

1. En el panel para desarrolladores de PayPal, crea una app y copia el Client ID y el Client Secret.
2. En Snapp, abre Adquirentes, elige PayPal y pega las dos claves.
3. Registra en PayPal la URL de webhook que muestra el panel. Por ahí llegan los rechazos, los reembolsos y las reversiones.
4. En la oferta, activa PayPal y elige la cuenta que recibe.

Snapp acepta varias cuentas de PayPal y cada oferta usa la que indiques.

## Qué funciona con PayPal

- **Pago único y suscripción**, con el cobro recurrente creado en tu cuenta de PayPal.
- **Order bump** en el mismo pago.
- **Upsell después de la compra.** Con la compra en un clic de PayPal activada, el comprador acepta el upsell de pago único sin volver a aprobar. Sin ella, termina el upsell en un checkout alternativo.
- **Entrega automática** por correo y acceso al [área de miembros](/area-de-membros).

## PayPal y Stripe juntos

Para vender fuera de Brasil, una combinación común es tarjeta por Stripe y PayPal en la misma oferta. El comprador que abandona la tarjeta todavía encuentra PayPal en la misma pantalla. Mira el [checkout para Stripe](/checkout-stripe) y cómo [vender en otros países](/vender-no-exterior).

## Cuánto cuesta

Snapp cobra 3% por venta aprobada y no tiene mensualidad. PayPal cobra su comisión directo en tu cuenta. Mira la página de [precios](/precos).

## Preguntas frecuentes

### ¿El dinero de la venta pasa por Snapp?

No. El pago se hace en tu cuenta de PayPal y el saldo queda disponible ahí, según las reglas de PayPal.

### ¿Puedo vender suscripciones con PayPal?

Sí. Snapp crea el plan en tu cuenta de PayPal y la renovación es automática.

### ¿PayPal aparece junto con la tarjeta y Pix?

Sí. Todos los métodos de pago activados en la oferta aparecen en el mismo checkout.

### ¿Puedo tener más de una cuenta de PayPal?

Sí. Conectas varias cuentas y eliges cuál recibe en cada oferta.

### ¿El upsell funciona para quien pagó con PayPal?

Sí. Con la compra en un clic de PayPal activada, el upsell de pago único se acepta en un clic. En los demás casos, el comprador pasa a un checkout alternativo para terminar.

---
title: Cómo vender en dólares desde otro país | Snapp Checkout
description: Qué revisar en tu cuenta de pagos, cómo funciona la conversión de moneda y cómo crear una oferta en dólares si vives fuera de Estados Unidos.
h1: Cómo vender en dólares si vives fuera de Estados Unidos
nav: Vender en dólares desde otro país
card: Cuenta de pagos, conversión de moneda y la oferta en dólares, paso a paso.
related: vender-no-exterior, checkout-stripe, checkout-paypal
slug: vender-en-dolares
---

Puedes vender un producto digital en dólares sin vivir en Estados Unidos. El comprador paga en dólares, tu cuenta de pagos procesa la venta y tú recibes según las reglas de esa cuenta. Tres cosas deciden cuánto te queda: la moneda que la cuenta puede cobrar, la conversión y las tarifas.

## Moneda de cobro y moneda en la que recibes

Son dos monedas distintas, y confundirlas es el error más común.

- **Moneda de cobro** es la que el comprador ve y paga. Es la que eliges en la oferta.
- **Moneda en la que recibes** es la que llega a tu banco. La define la cuenta de pagos, según el país donde se abrió.

Cuando son distintas, la cuenta convierte el valor y puede cobrar por eso. Una cuenta abierta fuera de Estados Unidos muchas veces paga en la moneda local.

## Qué revisar en tu cuenta antes de anunciar

1. **Si puede cobrar en dólares.** Las monedas disponibles dependen del país de la cuenta. En Stripe, mira la lista de [monedas aceptadas](https://docs.stripe.com/currencies).
2. **En qué moneda te paga.** En PayPal de Brasil, por ejemplo, el valor recibido en otra moneda se convierte a reales.
3. **Cuánto cuesta la conversión.** Puede aparecer como una tarifa aparte o dentro del tipo de cambio.
4. **Si una tarjeta de otro país paga más.** Muchas cuentas tienen una tarifa aparte para tarjetas internacionales.
5. **En cuántos días tienes el dinero disponible.** El plazo de una venta internacional puede ser distinto al de una venta local.

## Haz la cuenta con un ejemplo

Los números de abajo son inventados para mostrar la cuenta. Cámbialos por los de tu tabla.

| Etapa | Ejemplo |
|---|---|
| Precio de la oferta | US$ 27,00 |
| Tarifa de la pasarela (5% + US$ 0,40) | US$ 1,75 |
| Tarifa de Snapp (3%) | US$ 0,81 |
| Conversión (2%) | US$ 0,54 |
| Queda antes de anuncios e impuestos | US$ 23,90 |

Lo que queda es el máximo que puedes gastar en anuncios para conseguir un comprador. Si el margen es corto, un [order bump](/order-bump) ayuda, porque aumenta el pedido sin pagar un segundo clic de anuncio.

## Crea la oferta en dólares

1. Conecta tu cuenta de [Stripe](/checkout-stripe) o de [PayPal](/checkout-paypal) en Snapp.
2. Crea la oferta con el precio en dólares y el checkout en inglés, o en el idioma de tu público.
3. Escribe el nombre y la descripción del producto en el mismo idioma.
4. Activa los métodos de pago que usa el público de ese país. En Estados Unidos, tarjeta, Apple Pay, Google Pay y PayPal cubren a buena parte de los compradores.
5. Haz una compra de prueba y lee el correo de entrega como si fueras el cliente.

## Factura, impuestos y nombre en el estado de cuenta

Las ventas a otros países también son ingresos. Habla con un contador sobre la factura y los impuestos de tu caso, mejor antes de tener volumen.

Revisa también el nombre que aparece en el estado de cuenta de la tarjeta. Si el comprador no lo reconoce, pide un contracargo aunque le haya gustado el producto.

## Preguntas frecuentes

### ¿Necesito abrir una empresa en Estados Unidos para vender en dólares?

No necesariamente. Depende de lo que acepte tu cuenta de pagos. Snapp trabaja con la cuenta que ya tienes, en el país donde se abrió.

### ¿Recibo en dólares o en mi moneda?

Depende de tu cuenta de pagos. Muchas cuentas abiertas fuera de Estados Unidos convierten y pagan en la moneda local. Snapp no retiene ni convierte el valor de la venta.

### ¿Cuánto cobra Snapp por una venta en dólares?

La misma tarifa que en las demás monedas: 3% por venta aprobada, que baja a medida que vendes. Mira los [precios](/precos).

### ¿El comprador ve el precio en dólares o en su moneda?

Ve la moneda de la oferta. Con la detección de moneda activada, el checkout puede mostrar el precio en la moneda del país del comprador cuando es compatible.

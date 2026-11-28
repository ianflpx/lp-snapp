---
title: Checkout para Stripe en español | Snapp Checkout
description: Conecta tu cuenta de Stripe a un checkout con upsell en un clic, order bump, Apple Pay, Google Pay y suscripciones. 3% por venta aprobada, sin mensualidad.
h1: Checkout para Stripe con upsell en un clic
nav: Checkout para Stripe
card: Usa tu cuenta de Stripe con upsell en un clic, Apple Pay, Google Pay y suscripciones.
related: checkout-paypal, vender-no-exterior, upsell-e-order-bump
slug: checkout-stripe
---

Snapp conecta tu cuenta de Stripe a un checkout listo para vender productos digitales. La tarjeta se cobra en tu Stripe, el dinero llega a tu saldo de Stripe y el comprador ve la página en su idioma.

## Cómo conectar tu cuenta de Stripe

1. En el panel de Snapp, abre Adquirentes y elige Stripe.
2. Pega la clave publicable y la clave de API de tu cuenta. Se acepta la clave restringida (`rk_`).
3. Registra en Stripe la URL de webhook que muestra el panel y pega de vuelta el secreto de firma.
4. En la oferta, elige la cuenta de Stripe que va a cobrar.

Puedes conectar varias cuentas de Stripe, por país o por marca, y cada oferta usa la cuenta que indiques. Las claves quedan cifradas en Snapp.

## Qué puede usar el comprador

- Tarjeta de crédito y débito
- Apple Pay y Google Pay
- Link, el autocompletado de Stripe
- Klarna, Affirm, Amazon Pay, Cash App Pay, MB WAY, Bancontact, BLIK, EPS, Satispay, Pay by Bank y Pix

Cada método se activa o desactiva en la oferta. Los métodos de la última línea son para pago único y aparecen cuando están disponibles en tu cuenta de Stripe y el pago cumple las reglas de país, moneda y monto de cada uno.

## Upsell en un clic y suscripciones

Después de una compra con tarjeta por Stripe, el comprador acepta el upsell con un clic, sin volver a escribir la tarjeta. El upsell puede ser un pago único o una suscripción. Si el banco pide autenticación 3D Secure, se hace en la misma página del upsell.

La oferta principal también puede ser una suscripción, con cobro diario, semanal, mensual o anual. Mira el [embudo de upsell y order bump](/upsell-e-order-bump).

## Monedas e impuestos

Puedes crear ofertas en 16 monedas. Si activas la detección de moneda, el checkout puede mostrar el precio en la moneda local cuando es compatible y hay tipo de cambio disponible. Si vendes a Europa, puedes activar Stripe Tax en la oferta. El IVA (VAT) se suma al precio, queda registrado por venta y sale en un reporte por periodo y país. Más información en [vender en otros países](/vender-no-exterior).

## Cuánto cuesta

Snapp cobra 3% por venta aprobada y no tiene mensualidad. Stripe cobra su comisión en tu cuenta, según la tarifa de tu país. Mira la página de [precios](/precos).

## Preguntas frecuentes

### ¿Necesito una cuenta de Stripe?

Sí. La cuenta es tuya y ahí llega el dinero. Snapp usa tus claves para crear el cobro.

### ¿Snapp retiene el dinero de la venta?

No. El valor va directo a tu saldo en Stripe y el plazo de pago es el de Stripe.

### ¿Funciona con una cuenta de Stripe fuera de Brasil?

Funciona con la cuenta de Stripe que tengas. Los métodos de pago disponibles dependen del país de la cuenta.

### ¿Puedo usar Stripe y PayPal en la misma oferta?

Sí. Los dos aparecen en el mismo checkout y el comprador elige. Mira el [checkout con PayPal](/checkout-paypal).

### ¿El checkout acepta Apple Pay y Google Pay?

Sí, por Stripe. Los botones aparecen cuando el dispositivo y el navegador del comprador tienen la billetera configurada.

### ¿Puedo usar Pix con Stripe?

Sí, cuando Pix está disponible en tu cuenta de Stripe. En la misma oferta también puedes recibir Pix por Efí, Pagar.me, XPag o Mercado Pago.

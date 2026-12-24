---
title: Webhooks de ventas y suscripciones | Snapp Checkout
description: Recibe ventas, reembolsos, renovaciones y eventos del embudo por webhook en cualquier sistema que reciba HTTP, con registro de cada envío y reenvío automático.
h1: Webhooks para llevar cada venta a tu sistema
nav: Webhooks
card: Ventas, reembolsos, suscripciones y embudo en JSON, con registro y reenvío de cada envío.
related: chargeback, area-de-membros, checkout-para-infoprodutos
slug: webhooks
---

El webhook de Snapp envía un POST en JSON a la URL que indiques en cada venta aprobada. También puede avisar de reembolsos, contracargos, cada evento de la suscripción y los pasos del embudo antes de la compra. Funciona con cualquier sistema que reciba HTTP.

## Webhook de la cuenta y webhook de la oferta

En Integraciones, registras webhooks con nombre, URL y token de autenticación y eliges en qué ofertas usar cada uno. Un webhook guardado puede usarse en todas las ofertas que quieras.

Si prefieres, registra la URL y el token directo en la oferta, en la pestaña Integración. Una oferta puede tener más de un webhook, y cada uno tiene sus propias opciones de eventos.

## Qué eventos llegan

Toda venta aprobada llega como `purchase.approved`, ya sea una compra única o el primer cobro de una suscripción. Los demás eventos son opcionales y los activas por webhook:

- **Reembolsos y contracargos.** Venta única reembolsada, contracargo perdido y disputa abierta o ganada. Actívalo solo si tu sistema lee el campo `event`; si no, un reembolso puede tratarse como una venta nueva.
- **Eventos de suscripción.** Renovación pagada o rechazada, cobro abandonado por la pasarela, cancelación, vencimiento, reembolso y contracargo de un ciclo.
- **Ventas + tracking completo.** También envía los eventos del embudo, para herramientas de seguimiento.

| Evento | Cuándo llega | Opción |
|---|---|---|
| `purchase.approved` | Compra aprobada | Siempre |
| `purchase.refunded` | Venta única reembolsada | Reembolsos y contracargos |
| `purchase.chargeback` | Contracargo perdido en una venta única | Reembolsos y contracargos |
| `purchase.dispute_opened` | Disputa abierta en una venta única | Reembolsos y contracargos |
| `purchase.dispute_won` | Disputa ganada por el vendedor | Reembolsos y contracargos |
| `subscription.renewed` | Renovación pagada | Eventos de suscripción |
| `subscription.renewal_failed` | Renovación rechazada, con la pasarela todavía intentando cobrar | Eventos de suscripción |
| `subscription.unpaid` | La pasarela dejó de intentar cobrar | Eventos de suscripción |
| `subscription.canceled` | Cancelación por el comprador, por ti o por la pasarela | Eventos de suscripción |
| `subscription.expired` | Fin de los ciclos contratados | Eventos de suscripción |
| `subscription.refunded` | Reembolso de un ciclo | Eventos de suscripción |
| `subscription.chargeback` | Reversión o disputa de un ciclo | Eventos de suscripción |
| `checkout.viewed` | Visita al checkout, una vez por sesión cada 24 horas | Ventas + tracking completo |
| `checkout.initiated` | El comprador llenó nombre, correo y teléfono | Ventas + tracking completo |
| `payment.pending` | Pix o boleto generado y todavía sin pagar | Ventas + tracking completo |
| `payment.failed` | Pago rechazado en la compra, avisado en menos de 1 minuto | Ventas + tracking completo |
| `cart.abandoned` | El comprador dejó su correo y no compró en 30 minutos | Ventas + tracking completo |

Para habilitar o bloquear el plan de un suscriptor, lee `subscription.active`. Llega en `true` con la renovación pagada y en `false` cuando la pasarela deja de cobrar.

## Qué trae el JSON

El envío es un POST con `Content-Type: application/json`. Si registras un token, va en el header `Authorization` como `Bearer`. Con Firmar envíos activado, cada envío también lleva una firma HMAC en el header `X-Snapp-Signature`.

- **`event` y `eventId`.** El primero dice qué pasó. El segundo es único por ocurrencia y sirve para ignorar entregas repetidas.
- **`customer`.** Nombre, correo, teléfono, documento, país, IP y dirección del comprador.
- **`offer`, `product`, `orderBumps` e `items`.** Lo que se compró, con el ID personalizado del producto (`customId`) cuando registras uno.
- **`amount` y `payment`.** Monto, moneda, método de pago y pasarela.
- **`tracking`.** `src`, `sck`, UTMs, IDs de clic y datos de campaña.
- **`subscription`, `failure`, `refund` y `cancellation`.** Llegan con datos cuando aplican y como `null` cuando no, para que el formato sea el mismo en todos los eventos.
- **`isUpsell` e `isDownsell`.** Indican si la venta vino del embudo de [upsell](/upsell-e-order-bump).

Los eventos del embudo traen los bloques `offer`, `customer`, `amount` y `tracking`, con UTMs, IDs de clic, `fbp`, `fbc`, user agent y `sessionId`. En la oferta, el botón Datos enviados muestra un ejemplo del JSON.

La [referencia del webhook](/docs/webhooks) describe cada campo, cada evento y las pasarelas que disparan cada uno, con ejemplos de JSON y de código para recibir los envíos.

## Registro de cada envío

Cada envío queda en la página Eventos con el estado Éxito, Falló o En reenvío. Arriba aparecen el total, los envíos sin contar reenvíos, los exitosos, los fallidos y los que están en reenvío. Filtras por periodo, tipo de evento, oferta y nombre o correo del cliente, y abres cada envío para ver el JSON que salió.

Un envío falla cuando la respuesta no tiene estado 2xx o no llega en 30 segundos. En ese caso Snapp lo intenta de nuevo hasta 3 veces: unos 30 minutos después de la falla, 1 hora más tarde y luego 6 horas más tarde. Si tu URL respondió 429, el primer reintento sale en 2 minutos.

También puedes reenviar cualquier evento desde el panel. El reenvío va al destino original y queda registrado como un evento nuevo. El registro se guarda por 90 días. La visita al checkout (`checkout.viewed`) no entra en la página Eventos y no se reenvía.

## Integraciones listas

Para algunas herramientas no necesitas armar un webhook:

- **UTMify** recibe las ventas y también los reembolsos y contracargos.
- **vTurb** recibe la conversión de cada venta pagada que trae la clave de conversión (`src` o `sck`) en la URL del checkout.
- **Discord.** El bot de Snapp agrega al comprador al servidor con el rol de la oferta y le quita el rol con un reembolso total, un contracargo o el fin de la suscripción.
- **Pixel y API de Conversiones** de Meta, además de TikTok, Google Ads y Taboola.
- **Resend**, para que los correos del checkout salgan con tu remitente.

Los envíos a UTMify, a vTurb y a las API de conversiones de Meta, TikTok y Taboola también aparecen en la página Eventos.

## Preguntas frecuentes

### ¿Funciona con cualquier herramienta de automatización?

Funciona con cualquier sistema que reciba un POST en JSON por HTTP. Pegas la URL que genere la herramienta y, si la pide, el token.

### ¿Cómo sé que el envío vino de Snapp?

Registra un token de autenticación en el webhook. Snapp envía el token en el header `Authorization`, y tu sistema lo verifica antes de aceptar.

### ¿El webhook se dispara en cada renovación de la suscripción?

Solo si activas Eventos de suscripción. Desactivado, el webhook se dispara solo en la primera venta, y la renovación no llega como venta nueva.

### ¿Cómo evito procesar la misma venta dos veces?

Guarda el `eventId`. Es único por ocurrencia, así que una entrega repetida llega con el mismo valor y puedes ignorarla.

### ¿Y si mi sistema está caído?

El envío queda como fallido y Snapp lo intenta de nuevo hasta 3 veces. Después, lo reenvías desde la página Eventos.

### ¿Cómo pruebo el webhook antes de vender?

Genera una compra de prueba en la oferta. El link recorre el checkout completo con las automatizaciones, sin cobro real, y es válido por 5 minutos. Su webhook llega como `test.purchase.approved`, con `isTest: true`, para que tu sistema no la cuente como venta.

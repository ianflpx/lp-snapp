---
title: Integraciones: Meta, TikTok, Google Ads y webhooks | Snapp
description: Píxel y API de Conversiones de Meta, TikTok, Google Ads, Taboola, UTMify, webhooks, clave de API, iframe y dominio propio en el checkout de Snapp.
h1: Integraciones del checkout con anuncios, automatizaciones y tu sistema
nav: Integraciones
card: Meta, TikTok, Google Ads, Taboola, UTMify, webhooks, clave de API, iframe y dominio propio.
slug: integraciones
related: webhooks, formas-de-pagamento, checkout-com-ia
---

Snapp envía cada venta a tus plataformas de anuncios, a tus herramientas de automatización y a tu sistema. Configuras las integraciones en el panel, sin código, y eliges cuáles valen en cada oferta.

## Pasarelas de pago

Stripe, PayPal, Mercado Pago, Efí, Pagar.me, Whop, XPag y dLocal Go. Conectas tu propia cuenta y el dinero de la venta cae directo en ella. Los métodos de cada pasarela están en [métodos de pago](/formas-de-pagamento).

## Meta: Píxel y API de Conversiones

La oferta puede tener más de un píxel de Meta. Los eventos salen desde el navegador y desde el servidor con el mismo identificador, para que Meta no cuente la misma venta dos veces.

- **Desde el navegador:** PageView, InitiateCheckout y AddPaymentInfo.
- **Desde el servidor:** InitiateCheckout y Purchase.

El Purchase sale 10 minutos después de la compra, ya con el valor de los upsells aceptados, para que Meta optimice por el valor real del pedido. El teléfono y la fecha de nacimiento, cuando los pides en el checkout, mejoran la coincidencia de los eventos con los perfiles.

## TikTok, Google Ads y Taboola

- **TikTok:** Píxel y Events API, con ViewContent, AddPaymentInfo y CompletePayment.
- **Google Ads:** etiqueta de Google con view_item, begin_checkout, add_payment_info y purchase, con conversiones mejoradas.
- **Taboola:** píxel y envío de la venta desde el servidor.

## UTMify y otras herramientas

- **UTMify**, por la API oficial o por webhook, con los valores convertidos a reales.
- **vTurb**, para tu video de ventas.
- **FasterChat**, para automatización de WhatsApp.
- **SPEDY**, para emitir facturas en Brasil.

## Webhooks y clave de API

Los webhooks envían a tu sistema, en JSON, cada venta aprobada, reembolso, contracargo, disputa y cambio de suscripción. En el modo de tracking completo también envían la visita al checkout, el inicio del formulario, el pago pendiente, el pago rechazado y el carrito abandonado. Cada envío puede ir firmado con HMAC para que verifiques el origen.

La lista de eventos y el formato de cada uno están en [webhooks](/webhooks) y en la [referencia del webhook](/docs/webhooks). La clave de API tiene tres niveles de permiso y también sirve para conectar Snapp a un asistente de IA.

## Checkout en tu sitio y en tu dominio

- **Iframe:** el checkout abre dentro de tu página de ventas.
- **Dominio propio:** el checkout abre en una dirección tuya, como `checkout.tumarca.com`, con un registro CNAME en tu DNS.

## Correos automáticos

Snapp envía al comprador la confirmación de compra con el entregable, hasta 2 recordatorios de carrito abandonado, la recuperación de pago rechazado, la recuperación de upsell, el correo de renovación y el recibo en PDF. Para usar tu propio HTML en esos correos, conecta tu cuenta de Resend.

## Preguntas frecuentes

### ¿Snapp tiene API de Conversiones de Meta?

Sí. Los eventos también salen desde el servidor, con deduplicación, y el Purchase lleva el valor final del pedido con los upsells.

### ¿Puedo usar más de un píxel en la misma oferta?

Sí. La oferta acepta más de un píxel de Meta.

### ¿Snapp se integra con Zapier o n8n?

No hay una integración lista. Usa los webhooks: las dos herramientas reciben webhooks y siguen la automatización desde ahí.

### ¿Hay integración con Google Analytics?

No hay conector de Google Analytics. Para Google Ads, el checkout usa la etiqueta de Google con los eventos de conversión.

### ¿Necesito saber programar para usar las integraciones?

No. Los píxeles, UTMify y las otras herramientas se configuran en el panel. Solo los webhooks y la clave de API necesitan a alguien que conecte tu sistema.

---
title: Píxel de Meta en el checkout: qué revisar | Snapp Checkout
description: Qué eventos debe enviar el checkout a Meta, por qué una venta aparece duplicada o falta en el informe y cómo revisarlo todo en pocos minutos.
h1: Píxel de Meta en el checkout: eventos, duplicados y revisión
nav: Píxel de Meta en el checkout
card: Los eventos correctos, por qué la venta falta o se duplica y cómo revisar.
related: integracoes, checkout-que-converte, teste-ab-checkout
slug: pixel-de-meta-checkout
---

Meta decide a quién mostrar tu anuncio según las ventas que recibe de vuelta. Si el checkout envía la venta equivocada, la envía dos veces o no la envía, el anuncio aprende mal. Esta página muestra qué revisar.

## Los eventos que importan

| Evento | Qué significa |
|---|---|
| PageView | La persona abrió la página |
| InitiateCheckout | La persona llegó al checkout |
| AddPaymentInfo | La persona indicó cómo va a pagar |
| Purchase | La venta fue aprobada |

Purchase es el más importante, porque lleva el valor de la venta. Con él Meta calcula el retorno del anuncio.

## Navegador y servidor

El evento puede salir de dos lugares. Desde el **navegador**, con el píxel instalado en la página. Desde el **servidor**, con la API de Conversiones.

El navegador pierde eventos cuando la persona usa un bloqueador de anuncios, rechaza el rastreo o cierra la página antes de tiempo. El envío desde el servidor no depende de la página abierta, por eso es el más indicado para la venta.

## Por qué la venta aparece duplicada

Cuando el mismo evento llega por los dos caminos, Meta necesita saber que es uno solo. Compara el nombre del evento y su identificador. Si los dos coinciden y llegan [dentro de 48 horas](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events), cuenta una vez.

Las causas más comunes de venta duplicada:

- Un segundo código de Purchase en la página de gracias, sin el mismo identificador.
- Dos herramientas que envían la misma venta al mismo píxel.
- La página de gracias recargada, que dispara el evento otra vez.

La regla simple: elige un solo lugar para enviar el Purchase.

## Por qué la venta falta en el informe

- **Pagos con código, como Pix y boleto.** La venta solo existe cuando se confirma el pago. Quien generó el código y no pagó no es una venta.
- **Ventana de atribución.** Meta solo le acredita al anuncio la compra hecha dentro del plazo configurado en la campaña.
- **Píxel equivocado.** El anuncio usa un píxel y el checkout envía a otro.
- **Token vencido o borrado.** Sin él, el envío desde el servidor se detiene.

## Cómo envía Snapp los eventos

Indicas el píxel y el token de la API de Conversiones en la oferta. El checkout envía PageView, InitiateCheckout y AddPaymentInfo desde el navegador. Desde el servidor salen InitiateCheckout, con el mismo identificador del navegador, y Purchase.

Purchase sale 10 minutos después de la compra y ya suma los upsells aceptados. Así Meta recibe el valor real del pedido. Por eso, no pongas otro Purchase en tu página de gracias.

La oferta acepta más de un píxel. Las demás plataformas están en [integraciones](/integracoes).

## Revísalo en cinco pasos

1. Abre el Administrador de eventos de Meta y elige el píxel que usa la campaña.
2. Visita tu checkout y mira si aparecen PageView e InitiateCheckout.
3. Después de una venta, espera unos minutos y busca el Purchase con el valor correcto.
4. Compara las compras del día con el panel de ventas. No tienen que ser iguales, pero Meta no debería mostrar más compras que el panel.
5. Lee los avisos de calidad del evento. Indican qué datos ayudan a encontrar al comprador.

## Preguntas frecuentes

### ¿Necesito el píxel y la API de Conversiones?

Lo ideal es usar los dos. El navegador muestra el camino hasta el checkout y el servidor asegura que la venta llegue.

### ¿Por qué el Purchase tarda en aparecer?

En Snapp sale 10 minutos después de la compra, para incluir el valor de los upsells. Meta también puede tardar un poco en mostrarlo en el informe.

### ¿El número de Meta tiene que coincidir con el del panel?

No exactamente. Meta muestra las compras que atribuye a los anuncios, dentro de la ventana elegida. El panel muestra todas las ventas.

### ¿Puedo usar más de un píxel en la misma oferta?

Sí. Cada píxel recibe los eventos de la oferta.

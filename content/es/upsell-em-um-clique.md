---
title: Upsell en un clic después de la compra | Snapp Checkout
description: Ofrece otro producto después del pago con Snapp Checkout. Prepara tu página de upsell y el checkout alternativo y aprende cuándo funciona el pago en un clic.
h1: Vende otro producto con un **upsell en un clic**
nav: Upsell en un clic
card: Configura una oferta después de la compra y una alternativa de pago.
demo: upsell,card
related: upsell-e-order-bump, order-bump, formas-de-pagamento
slug: upsell-en-un-clic
---

Tras la aprobación, Snapp puede llevar al cliente a otra oferta. Con medios de pago compatibles, acepta un nuevo cobro sin volver a ingresar la tarjeta.

## Ejemplo de venta de un taller

| Primera compra | Upsell |
|---|---|
| Curso de fotografía | Taller de retratos |
| **Estado** Curso pagado | **Invitación** Taller opcional |
| **Medio** Tarjeta con Stripe | **Decisión** El cliente acepta |
| Acceso al curso | Nuevo cargo en la tarjeta |

## Cómo preparar el upsell

1. **Añade un paso en Upsell.** Indica el producto, el precio, la entrega y la URL de la página que preparaste.
2. **Pega el script y los botones** en tu página. Muestra el precio, explica el cobro y ofrece las opciones de aceptar o rechazar.
3. **Elige un checkout alternativo.** Haz una compra de prueba y recorre ambos caminos antes de compartir la oferta principal.

## ¿Qué cambia según el medio de pago?

Con tarjeta y Stripe, el cliente puede autorizar la compra adicional en un clic. El banco aún puede pedir autenticación. En Brasil, quien paga con Pix recibe una nueva solicitud de pago.

Si la tarjeta falla, el checkout alternativo permite probar otro medio. La compra inicial sigue aprobada.

## Preguntas frecuentes

### ¿Necesito mi propia página de upsell?

Sí. Tú creas la página en tu sitio. Snapp proporciona el script y el código de los botones.

### ¿En qué se diferencia del order bump?

El [order bump](/order-bump) forma parte del pago inicial. El upsell implica otro cobro después de la compra.

### ¿Qué pasa si el cliente rechaza la oferta?

Puedes ofrecer una opción más sencilla como downsell o pasar al siguiente [paso del embudo](/upsell-e-order-bump).

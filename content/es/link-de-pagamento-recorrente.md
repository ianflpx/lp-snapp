---
title: Link de pago recurrente para suscripciones | Snapp Checkout
description: Crea un link de pago recurrente con Stripe o PayPal. Elige la frecuencia, revisa las renovaciones en Snapp y conecta la suscripción al área de miembros.
h1: Crea un **link de pago recurrente**
nav: Pagos recurrentes
card: Cobra suscripciones y revisa las renovaciones con Stripe o PayPal.
demo: repeat,card
related: checkout-stripe, checkout-paypal, area-de-membros
slug: link-de-pago-recurrente
---

Para cobrar una mensualidad, crea una oferta de suscripción en Snapp Checkout. El cliente se suscribe una vez y la pasarela procesa los siguientes cobros.

## Ejemplo de un club de lectura

| Inscripción | Renovación |
|---|---|
| Club de lectura | Mes siguiente |
| **Frecuencia** Mensual | **Cobro** Mismo plan |
| **Suscripción** Primer pago | **Registro** Nueva venta en Snapp |
| Primer mes pagado | Renovación aprobada |

## Cómo crear un enlace de suscripción

1. **Conecta [Stripe](/checkout-stripe) o [PayPal](/checkout-paypal).** Elige la cuenta que procesará las renovaciones.
2. **Selecciona la suscripción recurrente en Pago.** Define el importe por período y la frecuencia diaria, semanal, mensual o anual.
3. **Comparte el enlace** e indica el importe y la frecuencia. Revisa los cobros en Planes dentro de Snapp.

## ¿Cuál es la diferencia entre cuotas y suscripciones?

Las cuotas dividen un precio total en varios pagos. Una suscripción cobra el siguiente período en cada renovación.

Piensa en un curso con fecha de cierre y en un club que publica un ebook cada mes. El estudiante puede pagar el curso en cuotas. El miembro del club paga para seguir recibiendo libros.

## Preguntas frecuentes

### ¿Debo enviar otro enlace cada mes?

La renovación es automática. La pasarela intenta cobrar cada ciclo según el calendario. Comprueba en el panel qué pagos se aprobaron.

### ¿Puedo usar un enlace de pago único para las renovaciones?

El enlace de pago único sirve para compras individuales. Crea una oferta de suscripción con Stripe o PayPal para los cobros recurrentes.

### ¿Cuándo termina el acceso si el cliente cancela?

En el [área de miembros de Snapp](/area-de-membros), el cliente conserva el acceso hasta que termine el período pagado.

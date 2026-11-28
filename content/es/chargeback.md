---
title: Central de contracargos y disputas | Snapp Checkout
description: Ve cada disputa con el plazo de respuesta, las pruebas que Snapp reúne de la venta y un expediente en PDF. En Stripe y PayPal, envías la defensa desde el panel.
h1: Contracargos y disputas con las pruebas ya reunidas
nav: Contracargos y disputas
card: Plazo de cada disputa, pruebas de la venta, expediente en PDF y envío de la defensa a la pasarela.
related: checkout-stripe, checkout-paypal, area-de-membros
slug: contracargos
---

La página Disputas de Snapp muestra cada contracargo (chargeback) con el plazo para responder y las pruebas que Snapp ya reunió de la venta. Revisas las pruebas y el texto de la defensa y lo envías a la pasarela de pago, o descargas todo para responder por tu cuenta.

## Qué aparece en la lista

Cada disputa muestra el comprador, la oferta, la pasarela, el monto, el motivo, la fecha de apertura y la columna Responder antes de, con el tiempo que falta para el plazo. Cuando el plazo vence, la columna muestra Plazo vencido.

Las pestañas separan las disputas que esperan respuesta, las que están en revisión, las ganadas, las perdidas y las consultas. La columna Respondida indica si la respuesta salió por Snapp, si se dio directo en la pasarela o si todavía no existe.

La página reúne las disputas de Stripe, de PayPal y de Whop. También entran las devoluciones que ya llegan decididas, como el MED de Pix y el contracargo de Mercado Pago.

## Pruebas que Snapp reúne de la venta

Cuando se abre una disputa de Stripe o de PayPal, Snapp guarda una copia de las pruebas de la venta. La copia se hace en ese momento porque el contenido de los correos y la IP de la compra dejan de guardarse después de un tiempo.

- **Entrega y uso:** correo de compra entregado al comprador, clic en el link de acceso, ingreso al área de miembros, clases abiertas e ingreso a Discord.
- **Pago:** autenticación 3D Secure, pago con Apple Pay o Google Pay, código de seguridad (CVC) verificado, país de la IP igual al país de la tarjeta e IP de la compra registrada.
- **Venta:** venta sin reembolso y producto con descripción en la oferta.

Las verificaciones cambian según el motivo de la disputa. En fraude, cuentan la autenticación y la IP. Cuando el comprador dice que no recibió el producto, cuentan la entrega y el acceso. Cada correo aparece tal como lo recibió el comprador, con los datos de envío, entrega y clic.

## Fuerza de las pruebas

Snapp clasifica el conjunto como Fuerte, Media o Débil según lo que encontró. En una disputa por fraude, por ejemplo, un pago autenticado con 3D Secure ya hace que las pruebas sean fuertes. La clasificación es una sugerencia. La decisión de disputar es tuya.

## Defensa escrita en inglés

La defensa va en inglés, que es el idioma que leen el banco del comprador y PayPal. Una IA escribe el texto solo con los hechos del expediente. El nombre, el correo y la IP del comprador no se envían a la IA y se agregan al texto después.

Junto con la defensa viene un resumen en portugués de lo que argumenta y de qué prueba falta. Puedes editar el texto, que tiene hasta 2.000 caracteres, o pedir un texto nuevo. Si la IA no responde, se usa una plantilla armada con los mismos hechos.

## Expediente en PDF

El expediente reúne, en inglés, el resumen de la compra, las verificaciones del pago, la defensa, la línea de tiempo de acceso y la imagen de cada correo de entrega tal como lo recibió el comprador. Puedes descargar el PDF y copiar el texto de la defensa para usarlo donde lo necesites.

## Envío a la pasarela

En Stripe y en PayPal, el botón de envío manda la defensa, el expediente en PDF y el recibo de la compra a la pasarela. El envío es único: después no puedes cambiar ni completar las pruebas. Por eso el panel pide confirmación antes.

| Pasarela | Cómo responder |
|---|---|
| Stripe | Desde Snapp. Si conectaste Stripe con una clave restringida, la clave necesita los permisos `Disputes: Write` y `Files: Write`. Sin ellos, envía el PDF y el texto desde el Dashboard de Stripe. |
| PayPal | Desde Snapp, cuando PayPal acepta pruebas en esa fase de la disputa y la app de PayPal tiene el permiso `Customer disputes`. En la fase de consulta, PayPal solo acepta mensajes al comprador, y la respuesta se da en el Centro de resoluciones. |
| Whop | La disputa aparece en la lista y en los números. La respuesta se da en el panel de Whop. |
| MED de Pix y Mercado Pago | Llegan ya decididos y entran en la lista y en la tasa de contracargos. |

Si el plazo venció, si las pruebas ya se enviaron desde el panel de la pasarela o si la pasarela rechaza el envío, Snapp conserva las pruebas para consulta y respondes con el PDF y el texto en el panel de la pasarela.

## Números de las disputas

Arriba en la página están la tasa de contracargos, las disputas abiertas, el monto en juego en las disputas en curso y la tasa de éxito. La tasa de contracargos compara las disputas con las ventas pagadas del periodo, sin contar las consultas. La tasa de éxito cuenta solo las disputas ya decididas.

Debajo hay una gráfica de disputas por día, semana o mes y el desglose por motivo. Filtras por periodo y por pasarela y buscas por nombre o correo del comprador.

## Preguntas frecuentes

### ¿En qué pasarelas puedo responder desde Snapp?

En Stripe y en PayPal. En las dos, Snapp arma el expediente y envía la defensa. En las demás pasarelas, la disputa aparece en la lista y en los números, y la respuesta se da en el panel de la pasarela.

### ¿Snapp decide si conviene disputar?

No. La fuerza de las pruebas es una sugerencia basada en lo que Snapp encontró en la venta. Quien decide si disputa eres tú.

### ¿La defensa se envía en español?

No. La defensa y el expediente van en inglés, que es el idioma que leen el banco y PayPal. Para ti, el panel muestra un resumen en portugués.

### ¿Puedo enviar las pruebas más de una vez?

No. El envío desde Snapp es único y, después, no puedes cambiar ni completar las pruebas. Revisa el texto y el PDF antes de confirmar.

### ¿Y si mi clave de Stripe no tiene permiso?

Snapp te avisa y puedes responder desde el Dashboard de Stripe con el PDF y el texto. Para enviar desde Snapp, agrega `Disputes: Write` y `Files: Write` a la clave restringida conectada en Adquirentes.

### ¿La página de disputas tiene costo extra?

No. Viene en todas las cuentas de Snapp. Mira la página de [precios](/precos).

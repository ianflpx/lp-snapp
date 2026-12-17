---
title: Checkout personalizado con tu marca | Snapp Checkout
description: Elige entre seis modelos de checkout, ajusta el tema, los colores, los banners y el texto del botón y define los datos que llena el comprador, con vista previa.
h1: Personaliza el checkout y ve el cambio al instante
nav: Personalizar checkout
card: Modelo, colores, banners, campos del comprador y dominio propio, con vista previa en vivo.
related: checkout-com-dominio-proprio, cupom-de-desconto, checkout-transparente
slug: personalizar-checkout
---

En el editor de la oferta eliges el modelo del checkout, los colores, los banners y los datos que llena el comprador. La vista previa al lado muestra la página tal como la verá el comprador, en el celular o en la computadora.

## Seis modelos de checkout

El modelo cambia la estructura de la página. El producto, el precio y los métodos de pago siguen iguales, así que cambias de modelo sin rehacer la oferta.

- Resumen del pedido arriba y pago en lista. Es el modelo predeterminado.
- Resumen plegable, campos agrupados y pago en bloques.
- Encabezado con el producto y el campo del cupón a la vista.
- Sin resumen arriba, directo a los datos y al pago.
- Resumen en barra en el celular, pago exprés arriba y order bumps en tarjetas.
- Precio grande arriba, pago en filas y order bumps en tarjetas más pequeñas.

Para saber qué modelo vende más con tu público, compara dos de ellos en una prueba A/B.

## Tema, colores y banners

El checkout tiene tema claro u oscuro. El color principal se aplica al pago, al order bump y a los elementos destacados. El color del precio se aplica al precio del producto y al total del pedido.

Puedes poner hasta 3 banners arriba y hasta 3 al final del checkout, debajo del botón de compra. Sirven para imágenes de la oferta o de la garantía, y los arrastras para cambiar el orden.

## Botón de compra y métodos de pago

El texto del botón de compra lo escribes tú, con hasta 40 caracteres. Si dejas el campo vacío, el botón usa el texto predeterminado en el idioma del checkout, como "Comprar ahora".

En el celular, el botón de pago puede seguir el desplazamiento de la página. En la computadora y en la tableta, queda al final del formulario.

Arrastras los métodos de pago para elegir el orden en que aparecen, y el primero ya se abre seleccionado. En los dos modelos con order bumps en tarjetas, PayPal, Apple Pay y Google Pay quedan arriba como pago exprés, fuera de ese orden.

## Datos que llena el comprador

El nombre y el correo siempre se piden. El resto lo activas según lo que necesites:

- **Teléfono con código de país.** El país ya se abre en el del visitante. El número va a la API de Conversiones de Meta, lo que ayuda a vincular la venta con el anuncio, y también se incluye en el webhook.
- **CPF o CNPJ.** El documento fiscal brasileño del comprador queda registrado en la venta y se incluye en el webhook.
- **Dirección completa.** Calle, número, ciudad y estado, para quien vende productos físicos.
- **Solo país y código postal.** Es lo que Stripe usa para verificar la tarjeta y ayuda a aprobar ventas al exterior sin alargar el checkout.
- **Fecha de nacimiento.** Va a la API de Conversiones de Meta y mejora la coincidencia de los eventos con los perfiles.

Cada campo extra es un paso más para el comprador. Activa solo los que uses.

## Idioma, moneda y dominio

El checkout está disponible en 18 idiomas. Con la detección automática activada, identifica el país del visitante por la IP y se abre en su idioma. El idioma que elegiste en la oferta queda como respaldo.

La detección de moneda muestra el precio en la moneda local cuando es compatible y hay tipo de cambio disponible. Más información en [vender en otros países](/vender-no-exterior).

El checkout también puede abrirse en un dominio tuyo, como `checkout.tumarca.com`. Creas un registro en el DNS de tu proveedor y el checkout empieza a abrirse en esa dirección después de la verificación. La propagación del DNS puede tardar algunas horas.

## Cupón, temporizador y botón de WhatsApp

- **Cupón de descuento** en porcentaje, con fecha de vencimiento y límite de usos opcionales. Con los cupones activados, el comprador ve el campo para agregar el cupón.
- **Temporizador** en una barra fija arriba, con tu texto, el tiempo en minutos y los colores. La cuenta empieza en la primera visita y no se reinicia si el comprador recarga la página. Cuando llega a cero, la barra se detiene y el checkout sigue abierto, así que usa el temporizador cuando la condición de verdad tenga un plazo.
- **Botón de WhatsApp** fijo en la esquina de la pantalla. Al tocarlo, el comprador abre una conversación en tu WhatsApp con el mensaje que escribiste. Tú eliges el lado de la pantalla y el color.

## Vista previa en vivo y compra de prueba

La vista previa del editor cambia mientras editas y alterna entre celular y computadora. Si haces clic en una parte del checkout en la vista previa, vas directo a su configuración.

Antes de publicar, genera un link de compra de prueba. Recorre el checkout completo, con order bumps, automatizaciones y upsell, sin cobro real. El link usa la última versión guardada de la oferta y es válido por 5 minutos.

## Preguntas frecuentes

### ¿Necesito saber programar para personalizar el checkout?

No. El modelo, los colores, los banners, los campos y los botones se configuran en el editor de la oferta.

### ¿Cambiar de modelo modifica lo que ya configuré?

No. El modelo solo cambia la estructura de la página. El producto, el precio y los métodos de pago quedan como estaban.

### ¿Cuántos banners puedo poner?

Hasta 3 arriba y hasta 3 al final del checkout, debajo del botón de compra.

### ¿Puedo pedir solo nombre y correo?

Sí. Es lo mínimo. El teléfono, el documento, la dirección y la fecha de nacimiento son opcionales, y activas o desactivas cada uno en la oferta.

### ¿Puedo usar mi dominio en el checkout?

Sí. Apuntas un subdominio tuyo a Snapp con un registro en el DNS y el checkout se abre en él después de la verificación.

### ¿Personalizar el checkout tiene costo extra?

No. Todo esto viene en todas las cuentas de Snapp. Mira la página de [precios](/precos).

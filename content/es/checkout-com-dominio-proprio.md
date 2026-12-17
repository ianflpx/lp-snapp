---
title: Checkout con dominio propio | Snapp Checkout
description: Usa la dirección de tu marca en el checkout. Aprende a crear el registro CNAME, verificar el dominio en Snapp y elegirlo para cada oferta.
h1: Usa tu **dominio propio** en el checkout
nav: Dominio propio
card: Conecta un subdominio y elige qué ofertas lo usarán.
demo: globe,lock
related: personalizar-checkout, checkout-transparente, link-de-pagamento
slug: checkout-con-dominio-propio
---

Con Snapp Checkout puedes compartir un link de pago con la dirección de tu marca. Conecta el subdominio una vez y luego elige dónde usarlo.

## Ejemplo de dirección de pago

| Predeterminada | Personalizada |
|---|---|
| Enlace de Snapp | Enlace de la marca |
| **Dominio** pay.snappcheckout.com | **Dominio** checkout.ejemplo.com |
| **Oferta** Curso de dibujo | **Oferta** Curso de dibujo |
| Dirección original | Dominio verificado |

## Cómo conectar tu dominio

1. **Añade el subdominio** en Integraciones, en la sección Dominios. Usa una dirección como `checkout.ejemplo.com` para separar el checkout de tu web principal.
2. **Crea un registro CNAME** con tu proveedor de DNS. Copia el destino que indica Snapp y espera la actualización.
3. **Verifica el dominio** en Snapp y elígelo en Enlace y dominio dentro de la oferta. Guarda y abre el enlace nuevo.

## ¿Por qué sigue apareciendo el dominio anterior?

La verificación habilita el dominio. Tú eliges dónde usarlo en cada oferta. Abre la oferta, revisa el dominio elegido y copia el enlace actualizado al botón de compra.

Si la verificación sigue pendiente, compara el nombre y el destino del CNAME con el panel. El DNS puede tardar unas horas en actualizarse.

## Preguntas frecuentes

### ¿Puedo usar un dominio para varias ofertas?

Sí. Elige el dominio verificado en cada oferta que quieras publicar con esa dirección.

### ¿Puedo elegir el código al final de la dirección?

Snapp genera el código de la oferta. El dominio personalizado cambia la dirección que precede al código.

### ¿Eso coloca el formulario en mi sitio?

El dominio cambia la dirección del enlace. Usa el [checkout integrado](/checkout-transparente) para insertar el formulario en tu página de ventas.

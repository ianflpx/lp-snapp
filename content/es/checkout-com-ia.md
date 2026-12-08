---
title: Checkout con IA: Snapp en Claude y ChatGPT | Snapp
description: Conecta Snapp a Claude y ChatGPT por MCP y pide en español: crear una oferta, armar un test A/B, ver ventas y carritos abandonados, gestionar suscripciones.
h1: Gestiona tu checkout conversando con tu IA
nav: Checkout con IA
card: Servidor MCP para Claude y ChatGPT: crea ofertas, ve ventas y arma tests desde el chat.
slug: checkout-con-ia
related: integracoes, checkout-que-converte, link-de-pagamento
---

Snapp tiene un servidor MCP, el estándar que conecta asistentes de IA con otros sistemas. Con él conectado, le pides a Claude o a ChatGPT lo que harías en el panel, como crear una oferta, ver las ventas de la semana o armar un test A/B, y la IA lo hace en tu cuenta.

## Lo que puedes pedir

- **Ofertas:** crear, editar, duplicar y archivar ofertas, incluido el embudo de upsell y downsell.
- **Test A/B:** armar un test entre ofertas y leer el resultado de cada variante.
- **Ventas y números:** consultar ventas, facturación, embudo, origen por UTM, clientes y carritos abandonados.
- **Suscripciones y reembolsos:** cancelar suscripciones y reembolsar ventas hechas por Stripe.
- **Operación:** gestionar disputas, área de miembros, dominios, webhooks e integraciones.

Todo cambio pide tu confirmación antes de hacerse. La IA nunca ve ni cambia credenciales de pasarela, retiros ni tu contraseña.

## Cómo conectar

1. En Claude, agrega un conector personalizado con la dirección `https://mcp.snappcheckout.com/mcp`. En ChatGPT, agrega la misma dirección en el modo desarrollador.
2. Entra con el correo y la contraseña de Snapp o con Google. No hace falta copiar ninguna clave.
3. Pide en español, como se lo pedirías a alguien de tu equipo.

El servidor también funciona con Claude Code, Codex y Gemini CLI. Para clientes que no inician sesión por el navegador, usa una clave de API del panel.

## Ejemplos de pedidos

- "Crea una oferta de mi curso de fotografía por 97 dólares, en español, con tarjeta y PayPal."
- "¿Cuánto vendí esta semana y de qué campaña vino cada venta?"
- "Arma un test A/B entre la oferta actual y una copia con el precio destacado."
- "¿Qué carritos se abandonaron hoy?"

## IA dentro del panel

Tres recursos de IA están dentro del propio Snapp. El equipo de Snapp los activa cuenta por cuenta:

- **Creación con IA:** describes el producto en el chat y recibes la oferta lista, con enlace, imágenes, order bump, correo y el PDF del entregable. La IA arma el plan y la oferta solo se guarda después de tu clic.
- **Asistente Snapp:** responde dudas, lee los datos de tu cuenta y te lleva a la pantalla correcta. No cambia nada en la cuenta.
- **Meta Ads con la venta real:** cruza el gasto en Meta con las ventas de Snapp por campaña, conjunto y anuncio, muestra ROAS, costo por venta y ganancia, y recomienda pausar o escalar.

## Preguntas frecuentes

### ¿Qué es el servidor MCP de Snapp?

Es la conexión que permite que Claude, ChatGPT y otros asistentes usen tu cuenta de Snapp. La dirección es `https://mcp.snappcheckout.com/mcp` y el inicio de sesión se hace con tu cuenta.

### ¿La IA puede cambiar algo sin que yo lo sepa?

No. Todo cambio pide confirmación antes. Las credenciales de pasarela, los retiros y la contraseña quedan fuera del alcance de la IA.

### ¿Qué asistentes funcionan con Snapp?

Claude, ChatGPT, Claude Code, Codex y Gemini CLI.

### ¿La IA ve los datos de mis compradores?

Consulta las ventas y los clientes cuando lo pides, con el mismo acceso que tienes en el panel, y solo de tu cuenta.

### ¿Conectar la IA tiene costo extra en Snapp?

No. El servidor MCP es parte de toda cuenta. El uso de Claude o ChatGPT sigue el plan que tengas con cada uno.

---
title: Checkout com IA: Snapp no Claude e no ChatGPT | Snapp
description: Conecte o Snapp ao Claude e ao ChatGPT por MCP e peça em português: criar oferta, montar teste A/B, ver vendas e carrinhos abandonados, cuidar de assinaturas.
h1: Gerencie o seu checkout conversando com a sua IA
nav: Checkout com IA
card: Servidor MCP para Claude e ChatGPT: crie ofertas, veja vendas e monte testes pelo chat.
related: integracoes, checkout-que-converte, link-de-pagamento
---

O Snapp tem um servidor MCP, o padrão que liga assistentes de IA a outros sistemas. Com ele conectado, você pede ao Claude ou ao ChatGPT o que faria no painel, como criar uma oferta, ver as vendas da semana ou montar um teste A/B, e a IA executa na sua conta.

## O que você pode pedir

- **Ofertas:** criar, editar, duplicar e arquivar ofertas, inclusive o funil de upsell e downsell.
- **Teste A/B:** montar um teste entre ofertas e ler o resultado de cada variante.
- **Vendas e números:** consultar vendas, faturamento, funil, origem por UTM, clientes e carrinhos abandonados.
- **Assinaturas e reembolsos:** cancelar assinaturas e reembolsar vendas feitas pela Stripe.
- **Operação:** cuidar de disputas, área de membros, domínios, webhooks e integrações.

Toda alteração pede a sua confirmação antes de ser feita. A IA nunca vê nem altera credenciais de gateway, saques ou a sua senha.

## Como conectar

1. No Claude, adicione um conector personalizado com o endereço `https://mcp.snappcheckout.com/mcp`. No ChatGPT, adicione o mesmo endereço no modo desenvolvedor.
2. Entre com o e-mail e a senha do Snapp ou com o Google. Não é preciso copiar nenhuma chave.
3. Peça em português, do jeito que pediria a alguém da sua equipe.

O servidor também funciona com o Claude Code, o Codex e o Gemini CLI. Para clientes que não fazem login pelo navegador, use uma chave de API do painel.

## Exemplos de pedido

- "Crie uma oferta do meu curso de fotografia por R$ 297, em português, com Pix e cartão."
- "Quanto vendi esta semana e de qual campanha veio cada venda?"
- "Monte um teste A/B entre a oferta atual e uma cópia com o preço em destaque."
- "Quais carrinhos foram abandonados hoje?"

## IA dentro do painel

Três recursos de IA ficam dentro do próprio Snapp. Eles são liberados conta a conta pela equipe do Snapp:

- **Criação com IA:** você descreve o produto no chat e recebe a oferta pronta, com link, imagens, order bump, e-mail e o PDF do entregável. A IA monta o plano e a oferta só é gravada depois do seu clique.
- **Assistente Snapp:** responde dúvidas, lê os dados da sua conta e leva você até a tela certa. Ele não altera nada na conta.
- **Meta Ads com a venda real:** cruza o gasto na Meta com as vendas do Snapp por campanha, conjunto e anúncio, mostra ROAS, custo por venda e lucro, e recomenda pausar ou escalar.

## Perguntas frequentes

### O que é o servidor MCP do Snapp?

É a conexão que deixa o Claude, o ChatGPT e outros assistentes usarem a sua conta do Snapp. O endereço é `https://mcp.snappcheckout.com/mcp` e o login é feito com a sua conta.

### A IA pode alterar algo sem eu saber?

Não. Toda alteração pede confirmação antes. Credenciais de gateway, saques e senha ficam fora do alcance da IA.

### Quais assistentes funcionam com o Snapp?

Claude, ChatGPT, Claude Code, Codex e Gemini CLI.

### A IA vê os dados dos meus compradores?

Ela consulta as vendas e os clientes quando você pede, com o mesmo acesso que você tem no painel, e só da sua conta.

### Conectar a IA tem custo extra no Snapp?

Não. O servidor MCP faz parte de toda conta. O uso do Claude ou do ChatGPT segue o plano que você tem com cada um.

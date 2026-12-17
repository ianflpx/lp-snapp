---
title: Checkout com domínio próprio e subdomínio | Snapp Checkout
description: Use um endereço da sua marca no checkout. Veja como configurar o CNAME, verificar o domínio no Snapp e escolher o endereço certo em cada oferta.
h1: Use seu **domínio próprio** no checkout
nav: Domínio próprio
card: Conecte um subdomínio e escolha as ofertas que vão usá-lo.
demo: globe,lock
related: personalizar-checkout, checkout-transparente, link-de-pagamento
---

Com o Snapp Checkout, você pode divulgar um link de pagamento com o endereço da sua marca. Conecte o subdomínio uma vez e escolha onde usá-lo.

## Exemplo de endereço da oferta

| Padrão | Personalizado |
|---|---|
| Link do Snapp | Link da marca |
| **Domínio** pay.snappcheckout.com | **Domínio** checkout.exemplo.com |
| **Oferta** Curso de desenho | **Oferta** Curso de desenho |
| Endereço padrão | Domínio verificado |

## Como conectar o domínio ao checkout

1. **Adicione o subdomínio** em Integrações, na seção Domínios. Para separar o checkout do site principal, use algo como `checkout.exemplo.com`.
2. **Crie o registro CNAME** no provedor de DNS. Copie o destino indicado no painel do Snapp e aguarde a atualização.
3. **Verifique o domínio** no Snapp e selecione o endereço em Link e domínio na oferta. Salve e abra o novo link.

## Verifiquei o domínio, mas o link continua igual. O que conferir?

Verificar o domínio libera o endereço para uso. A escolha é feita em cada oferta. Abra a oferta, confira qual domínio está selecionado e copie o link atualizado para o botão de compra.

Se a verificação ainda estiver pendente, compare o nome e o destino do CNAME com os dados do painel. A atualização do DNS pode levar algumas horas.

## Perguntas frequentes

### Posso usar o mesmo domínio para várias ofertas?

Sim. Selecione o domínio verificado em cada oferta que quiser publicar nesse endereço.

### Posso escolher o código no fim do link?

O Snapp gera o código da oferta. O domínio personalizado muda o endereço que vem antes do código.

### Isso coloca o formulário dentro do meu site?

O domínio muda o endereço do link. Para mostrar o formulário na página de vendas, use o [checkout em iframe](/checkout-transparente).

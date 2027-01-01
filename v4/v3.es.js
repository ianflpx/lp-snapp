// Snapp Checkout · /v3. Vanilla, sem dependências. Cada bloco é independente e tolera a ausência do seu markup.
(function () {
  "use strict";
  var doc = document;
  var root = doc.documentElement;
  var reduced = matchMedia("(prefers-reduced-motion: reduce)");
  var $ = function (s, el) { return (el || doc).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };

  /* ── Nav: painel (dropdown no desktop, menu no mobile), esconder ao rolar para baixo e voltar ao rolar para cima ── */
  (function () {
    var nav = $("[data-nav]");
    if (!nav) return;
    var panel = $(".nav__panel", nav);
    var toggles = $$("[data-nav-toggle]", nav);
    var behind = $$("main, footer");
    function set(open) {
      nav.toggleAttribute("data-open", open);
      panel.toggleAttribute("data-open", open);
      toggles.forEach(function (t) {
        t.setAttribute("aria-expanded", String(open));
        if (t.hasAttribute("aria-label")) t.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      });
      // aberto: o foco entra no painel, a página atrás fica inerte e, no mobile, não rola por baixo
      behind.forEach(function (el) { el.inert = open; });
      root.style.overflow = open && innerWidth < 800 ? "hidden" : "";
      if (open) {
        var first = $$("a", panel).filter(function (a) { return a.offsetParent; })[0];
        if (first) first.focus({ preventScroll: true });
      }
    }
    toggles.forEach(function (t) {
      t.addEventListener("click", function () { set(!nav.hasAttribute("data-open")); });
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("[data-nav-close], .nav__panel a")) set(false);
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !nav.hasAttribute("data-open")) return;
      set(false);
      (toggles.filter(function (t) { return t.offsetParent; })[0] || toggles[0]).focus();
    });

    // longe do topo o header some ao rolar para baixo e volta ao rolar para cima, junto do "voltar ao topo"
    var top = doc.createElement("button");
    top.type = "button";
    top.className = "totop";
    top.setAttribute("aria-label", "Volver arriba");
    // anel de 40 marcas = quanto da página já foi lido; no meio, a seta em duas faces, com o rastro embaixo
    top.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><defs>' +
      '<linearGradient id="totop-core" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#ffe770"/><stop offset=".5" stop-color="#fed217"/><stop offset="1" stop-color="#ebc000"/></linearGradient>' +
      '<clipPath id="totop-clip"><circle cx="32" cy="32" r="20"/></clipPath>' +
      '<mask id="totop-read" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64"><circle class="totop__read" cx="32" cy="32" r="26.5" pathLength="1"/></mask></defs>' +
      '<g class="totop__ring"><circle class="totop__ticks" cx="32" cy="32" r="26.5" pathLength="120"/>' +
      '<g mask="url(#totop-read)"><circle class="totop__ticks totop__ticks--on" cx="32" cy="32" r="26.5" pathLength="120"/></g>' +
      '<circle class="totop__head" cx="58.5" cy="32" r="2.5"/></g>' +
      '<circle cx="32" cy="32" r="20" fill="url(#totop-core)"/><circle class="totop__rim" cx="32" cy="32" r="19.5"/>' +
      '<g clip-path="url(#totop-clip)"><g class="totop__fly"><path d="M32 17.5 22 38l10-4.5z" fill="#0a0a0b"/><path d="M32 17.5 42 38l-10-4.5z" fill="#3a3a40"/>' +
      '<path class="totop__trail" d="m26 42.5 6-2.8 6 2.8"/><path class="totop__trail" d="m28 47 4-1.9 4 1.9"/></g></g></svg>';
    top.addEventListener("click", function () {
      top.setAttribute("data-launch", "");
      if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
      else scrollTo({ top: 0, behavior: reduced.matches ? "auto" : "smooth" });
      top.blur();
    });
    (nav.closest(".v3x") || doc.body).appendChild(top);

    var last = scrollY, queued = false;
    addEventListener("scroll", function () { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
    function update() {
      queued = false;
      var y = scrollY;
      var far = y > 240;
      if (!far) { top.removeAttribute("data-show"); nav.removeAttribute("data-hidden"); }
      if (Math.abs(y - last) > 6) {
        var up = y < last;
        top.toggleAttribute("data-show", far && up);
        nav.toggleAttribute("data-hidden", far && !up && !nav.hasAttribute("data-open") && !nav.contains(doc.activeElement));
        last = y;
      }
      if (top.hasAttribute("data-show")) top.style.setProperty("--read", Math.min(1, y / (root.scrollHeight - innerHeight)).toFixed(4));
      else top.removeAttribute("data-launch");
    }
  })();

  /* ── Reveal: uma vez só, quando o topo do elemento cruza ~72% da altura do viewport ── */
  (function () {
    var items = $$("[data-reveal]");
    if (!root.classList.contains("js-motion")) return;
    clearTimeout(window.__v3Failsafe);
    // números com data-count sobem de 0 até o valor quando o bloco entra (o texto do HTML já é o valor final)
    function count(scope) {
      $$("[data-count]", scope).forEach(function (el) {
        if (!el.dataset.count) return; // já contou
        var to = +el.dataset.count, t0 = performance.now(), ms = 900;
        el.dataset.count = "";
        (function tick(now) {
          var p = Math.min(1, (now - t0) / ms);
          el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }
    // banner que entra junto com o vizinho (mesma linha do bento) abre 120ms depois dele
    function show(el, delay) {
      if (el.classList.contains("is-in")) return;
      if (el.classList.contains("banner")) {
        el.style.setProperty("--open-delay", (delay || 0) + "ms");
        el.__openAt = performance.now() + (delay || 0);
      }
      el.classList.add("is-in");
      count(el);
    }
    var io = new IntersectionObserver(function (entries) {
      var k = 0;
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        show(e.target, e.target.classList.contains("banner") ? k++ * 120 : 0);
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -28% 0px" });
    items.forEach(function (el) { io.observe(el); });
    // coreografia dos banners: só toca com a maior parte do card na tela (60% dele, ou 60% da tela se ele for
    // mais alto que ela) e depois que ele terminou de abrir, para ninguém perder o começo nem a parte de baixo
    var OPEN_MS = 450, steps = [];
    for (var s = 0; s <= 20; s++) steps.push(s / 20);
    var play = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var b = e.target;
        if (e.intersectionRect.height < Math.min(e.boundingClientRect.height, innerHeight) * 0.6) return;
        play.unobserve(b);
        show(b);
        setTimeout(function () { b.classList.add("is-play"); }, Math.max(0, b.__openAt + OPEN_MS - performance.now()));
      });
    }, { threshold: steps });
    $$(".banner").forEach(function (el) { play.observe(el); });
    // foco por teclado nunca cai em bloco ainda invisível: quem recebe foco aparece na hora
    doc.addEventListener("focusin", function (e) {
      for (var el = e.target.closest("[data-reveal]"); el; el = el.parentElement && el.parentElement.closest("[data-reveal]")) show(el);
      var banner = e.target.closest(".banner");
      if (banner) banner.classList.add("is-play");
    });
    // quem já passou do ponto (âncora, recarregar no meio da página) aparece direto
    // mede todos antes de mostrar: medir e mudar classe intercalados força um layout por item
    addEventListener("load", function () {
      items.filter(function (el) { return el.getBoundingClientRect().top < innerHeight * 0.72; }).forEach(function (el) { show(el); });
    });
  })();

  /* ── Ímã na descida: na primeira vez que a rolagem passa por uma linha de cards dos Recursos, ela desliza até
     a linha ficar no centro da tela e segura de leve: para seguir, a roda precisa de um clique a mais. Subir,
     clicar ou teclar soltam na hora; parado 1 s no card, solta sozinho. A barra de rolagem nunca some.
     Só onde o Lenis roda (desktop com mouse, sem "reduzir movimento"). Só a roda/trackpad para baixo engata:
     subir, teclado, barra de rolagem e link de âncora passam direto. */
  (function () {
    var banners = $$("#recursos .banner");
    var tag = $('script[src*="/lenis"]');
    if (!banners.length || !root.classList.contains("js-motion")) return;
    if (window.__lenis) init(window.__lenis);
    else if (tag) tag.addEventListener("load", function () { if (window.__lenis) init(window.__lenis); });

    function init(lenis) {
      var rows = null, pull = null, timer = 0, wheelAt = 0, down = false, abs = 0;
      var EXTRA = 1, EXTRA_PX = 120; // cliques de roda absorvidos no card (o 2º segue), ou ~120px de trackpad
      // shortcut: mede o card como aparece, com o transform (hoje igual antes e depois de abrir); se o reveal
      // passar a mover o banner ao abrir, a medida feita antes do .is-in sai deslocada
      function measure() {
        var list = [];
        banners.forEach(function (b) { // cards lado a lado no bento têm o mesmo topo e param juntos
          var box = b.getBoundingClientRect(), t = box.top + scrollY;
          var r = list.filter(function (r) { return Math.abs(r.t - t) < 4; })[0];
          if (!r) list.push(r = { t: t, end: 0, els: [] });
          r.els.push(b);
          r.end = Math.max(r.end, box.bottom + scrollY);
        });
        list.forEach(function (r) { // cabe na tela: centraliza; mais alta que a tela: topo com respiro
          var h = r.end - r.t;
          r.y = Math.round(h < innerHeight - 48 ? r.t + h / 2 - innerHeight / 2 : r.t - 24);
        });
        return list;
      }
      function stale() { rows = null; }
      new ResizeObserver(stale).observe(doc.body);
      addEventListener("resize", stale);

      // isLocked (não stop()): o Lenis engole a roda; o .lenis-stopped da home poria overflow:hidden e a barra sumiria
      function free() { pull = null; clearTimeout(timer); lenis.isLocked = false; }
      function idle(p, ms) { clearTimeout(timer); timer = setTimeout(function () { if (pull === p) free(); }, ms); }
      // clique e tecla soltam na hora (o link de âncora usa o Lenis, que não anda travado)
      addEventListener("pointerdown", function () { if (pull) free(); });
      addEventListener("keydown", function () { if (pull) free(); });

      lenis.on("virtual-scroll", function (e) {
        if (e.event.type.indexOf("wheel") < 0) return;
        var now = performance.now(), a = Math.abs(e.deltaY), p = pull;
        if (p && e.deltaY < 0) free(); // subir nunca fica preso; o Lenis aplica este mesmo evento logo depois daqui
        else if (p && p.at) {
          // a inércia que trouxe até aqui chega em fluxo contínuo e só diminui: não conta. Conta o pedido novo
          // (pausa entre eventos, valor que sobe ou roda de mouse girando)
          if (!p.counting) p.counting = now - wheelAt > 80 || a > abs + 3 || (a >= abs && a >= 20);
          if (p.counting) {
            p.px += a;
            if (now - p.tick > 60) { p.ticks++; p.tick = now; } // o trackpad manda ~60 eventos/s: vale 1 clique a cada 60ms
            if (p.ticks > EXTRA || p.px > EXTRA_PX) free(); // este evento já rola a página
          }
          if (pull) idle(p, 1000);
        }
        wheelAt = now; down = e.deltaY > 0; abs = a;
      });

      lenis.on("scroll", function () {
        if (pull || !down || performance.now() - wheelAt > 200) return;
        rows = rows || measure();
        for (var i = 0; i < rows.length; i++) {
          var r = rows[i];
          // a marca fica no card: a lista de linhas é refeita quando o layout muda
          if (r.els[0].__pulled || lenis.animatedScroll >= r.y) continue; // já puxou, ou ficou para trás (âncora, recarregar)
          // ainda não chega, ou já vai parar exatamente na linha (o scrollTo do Lenis para o mesmo alvo nem anda)
          if (lenis.targetScroll <= r.y) return;
          r.els[0].__pulled = true;
          var p = pull = { at: 0, counting: false, ticks: 0, px: 0, tick: 0 };
          idle(p, 2500); // rede de segurança: nada fica travado se o deslize for interrompido
          // fora do evento do Lenis: trocar a animação dentro do próprio onUpdate dele seria desfeito pelo reset
          queueMicrotask(function () {
            lenis.scrollTo(r.y, { lerp: 0.14, lock: true, force: true, onComplete: function () {
              if (pull !== p) return;
              p.at = performance.now();
              lenis.isLocked = true; // o fim do deslize destrava o Lenis; trava de novo para a parada leve
              idle(p, 1000);
            } });
          });
          return;
        }
      });
    }
  })();

  /* ── Chat: a janela do Claude, usada no hero e no banner da IA ──
     V3.chat(root) devolve { play(cenario, aoPasso), show(cenario), stop() }.
     cenario = { user: "texto", tools: [["nome_da_ferramenta", "argumento"]], reply: "HTML",
                 card: { title, status, big: ["número", "legenda", "comparação"], rows: [["rótulo", "valor"]], link } }
     (card, big, link e a comparação são opcionais). Com head: "título", o bloco de ferramentas usa esse título
     e mostra os nomes como frase, não como código. typeMs (opcional) é o tempo de cada letra digitada.
     play() digita o pedido, envia, marca as ferramentas e mostra a resposta; resolve true ao terminar e
     false se outro play/show/stop entrou no meio. aoPasso recebe "user" | "tools" | "reply" | "card".
     Obedece ao botão de pausa do [data-anim] em volta e, com "reduzir movimento", mostra o estado final. */
  var V3 = (window.V3 = window.V3 || {});
  V3.reduced = reduced;
  V3.chat = function (root, typeMs) {
    typeMs = typeMs || 72; // 72ms por letra (era 80 na prática)
    var msgs = $("[data-chat-msgs]", root);
    var field = $("[data-chat-field]", root);
    var placeholder = field ? field.textContent : "";
    var scene = root.closest("[data-anim]");
    var paused = !!(scene && scene.hasAttribute("data-paused"));
    var run = 0;
    if (scene) scene.addEventListener("v3:pause", function (e) { paused = e.detail.paused; });

    var esc = function (t) { var d = doc.createElement("i"); d.textContent = t; return d.innerHTML; };
    function parts(sc, done) {
      var c = sc.card;
      return {
        user: '<p class="chat-user" data-in>' + esc(sc.user) + "</p>",
        tools: '<div class="chat-tools" data-in><span class="chat-tools__h">' + (sc.head || (sc.tools.length > 1 ? "Herramientas utilizadas" : "Herramienta utilizada")) + "</span>" +
          sc.tools.map(function (t) {
            return '<div class="chat-tool' + (done ? " is-done" : "") + '"><img src="/v4/images/logo-s-mark.svg" width="14" height="15" alt="">' + (sc.head ? "<b>" : "<code>") +
              esc(t[0]) + (sc.head ? "</b>" : "</code>") + "<span>" + esc(t[1]) + '</span><svg class="ico"><use href="#i-check"/></svg></div>';
          }).join("") + "</div>",
        reply: '<p class="chat-reply" data-in>' + sc.reply + "</p>",
        card: !c ? "" : '<div class="chat-card" data-in><div class="chat-card__h"><span>' + esc(c.title) + "</span><b>" + esc(c.status || "") + "</b></div>" +
          (c.big ? '<div class="chat-card__big"><strong>' + esc(c.big[0]) + "</strong><span>" + esc(c.big[1]) + "</span>" + (c.big[2] ? "<em>" + esc(c.big[2]) + "</em>" : "") + "</div>" : "") + "<dl>" +
          c.rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") + "</dl>" +
          (c.link ? '<div class="chat-card__link">' + esc(c.link) + "<span>copiar</span></div>" : "") + "</div>",
      };
    }
    // espera que respeita a pausa e é cancelada quando outra execução começa
    function wait(ms, id, tick) {
      tick = tick || 40;
      return new Promise(function (ok, no) {
        var iv = setInterval(function () {
          if (id !== run) { clearInterval(iv); no(); }
          else if (!paused && (ms -= tick) <= 0) { clearInterval(iv); ok(); }
        }, tick);
      });
    }
    function add(html) { msgs.insertAdjacentHTML("beforeend", html); return msgs.lastElementChild; }
    function show(sc) {
      run++;
      var p = parts(sc, true);
      msgs.innerHTML = p.user + p.tools + p.reply + p.card;
      if (field) { field.textContent = placeholder; field.classList.remove("is-typing"); }
    }
    async function play(sc, on) {
      on = on || function () {};
      if (reduced.matches) { show(sc); return true; }
      var id = ++run;
      var p = parts(sc, false);
      try {
        if (field) {
          field.classList.add("is-typing");
          for (var i = 1; i <= sc.user.length; i++) { field.textContent = sc.user.slice(0, i); await wait(typeMs, id, typeMs); } // um tique por letra: em passos de 8ms arredondava para cima
          await wait(700, id);
          field.textContent = placeholder; field.classList.remove("is-typing");
        }
        msgs.innerHTML = ""; // a conversa anterior fica até o pedido novo sair: a janela nunca aparece vazia
        add(p.user); on("user");
        await wait(700, id);
        var tools = $$(".chat-tool", add(p.tools));
        for (var j = 0; j < tools.length; j++) { await wait(850, id); tools[j].classList.add("is-done"); }
        on("tools");
        await wait(420, id);
        add(p.reply); on("reply");
        if (p.card) { await wait(520, id); add(p.card); on("card"); }
        await wait(600, id);
        return true;
      } catch (e) { return false; }
    }
    return { play: play, show: show, stop: function () { run++; }, wait: function (ms) { return wait(ms, run); } };
  };

  /* ── Pausa: todo [data-anim] com um botão .pause obedece a ele e para fora da tela ── */
  // Blocos animados por JS escutam o evento "v3:pause" (detail.paused) no próprio [data-anim].
  $$("[data-anim]").forEach(function (scene) {
    var btn = $(".pause", scene);
    var user = reduced.matches; // com "reduzir movimento" a cena já nasce parada
    var visible = true;
    function apply() {
      var paused = user || !visible;
      scene.toggleAttribute("data-paused", paused);
      scene.dispatchEvent(new CustomEvent("v3:pause", { detail: { paused: paused } }));
      if (btn) {
        btn.setAttribute("aria-pressed", String(user));
        btn.setAttribute("aria-label", user ? "Reanudar la animación" : "Pausar la animación");
      }
    }
    if (btn) btn.addEventListener("click", function () { user = !user; apply(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; apply(); }).observe(scene);
    }
    apply();
  });
})();

/* ═════════ 01-hero ═════════ */
/* ── Hero: entrada ao carregar e a cena em loop (o pedido no chat cria o checkout, o celular recebe o pagamento) ──
   O HTML já é o quadro final. Sem V3 ou com "reduzir movimento" o loop não roda e ele fica como está.
   Todas as esperas são do V3.chat (chat.wait), que segura na pausa e fora da tela. */
(function () {
  "use strict";
  var V3 = window.V3;
  var hero = document.querySelector(".hero");
  if (!hero) return;

  // A entrada do hero é só CSS (ver 01-hero.css): aparece no primeiro quadro, sem depender deste script.

  var scene = hero.querySelector("[data-hero]");
  if (!scene || !V3 || !V3.chat || V3.reduced.matches) return;
  var $ = function (s) { return scene.querySelector(s); };
  var email = $("[data-hero-email]"), card = $("[data-hero-card]"), bump = $("[data-hero-bump]");
  var total = $("[data-hero-total]"), cta = $("[data-hero-cta]");
  var chat = V3.chat($("[data-chat]"));
  var pause = scene.parentNode.querySelector(".pause");
  var wait = function (ms) { return chat.wait(ms); };
  // os textos do quadro final vêm do HTML, para não existirem em dois lugares
  var mail = email.textContent, cardNo = card.textContent;
  var SC = {
    user: "Crea un checkout para el Planner Digital por US$ 27, con la Guía Rápida como order bump por US$ 7.",
    tools: [["get_payment_methods", "Stripe y PayPal"], ["create_offer", "Planner Digital · US$ 27 + order bump"]],
    reply: "Listo. El checkout del <b>Planner Digital</b> ya está publicado por <b>US$ 27</b>, con la Guía Rápida como order bump.",
    card: {
      title: "Checkout creado", status: "Activo",
      rows: [["Oferta", "Planner Digital"], ["Precio", "US$ 27"], ["Order bump", "Guía Rápida +US$ 7"], ["Pago", "Stripe + PayPal"]],
      link: "pay.snappcheckout.com/c/planner",
    },
  };

  // campo que ganha foco e é preenchido; pula o que a composição esconde (no retrato não há campo de cartão)
  async function fill(el, text, ms) {
    if (!el.offsetParent) return;
    el.parentNode.classList.add("is-focus");
    await wait(280);
    if (ms) for (var i = 1; i <= text.length; i++) { el.textContent = text.slice(0, i); await wait(ms); }
    else el.textContent = text; // preenchimento automático: entra de uma vez
    await wait(320);
    el.parentNode.classList.remove("is-focus");
  }
  // toque: o dedo encosta, a peça aperta; quem chama troca o estado logo depois
  function tap(el) { el.classList.add("is-tap"); return wait(200); }

  async function loop() {
    try {
      await wait(1000); // o palco termina de entrar antes de a história começar
      for (;;) {
        // tudo em branco: a cena está escondida (antes do 1º ciclo ou em .is-out) enquanto volta ao começo
        scene.classList.remove("is-live", "is-sold");
        email.textContent = card.textContent = "";
        bump.classList.remove("is-on", "is-tap");
        total.classList.remove("is-up");
        cta.classList.remove("is-ok", "is-busy", "is-tap");

        var done = chat.play(SC, function (step) { if (step === "card") scene.classList.add("is-live"); });
        scene.classList.add("is-run");    // o play já esvaziou a conversa: a cena aparece vazia, com o celular em esqueleto
        scene.classList.remove("is-out");
        if (!(await done)) return;
        await wait(1640);                 // o conector se desenha e o checkout sai do esqueleto, bloco a bloco
        await fill(email, mail, 80);
        await fill(card, cardNo);
        await tap(bump);
        bump.classList.add("is-on");
        total.classList.add("is-up");
        await wait(1080);
        await tap(cta);
        cta.classList.add("is-busy");
        await wait(1000);
        cta.classList.replace("is-busy", "is-ok");
        await wait(560);
        scene.classList.add("is-sold");
        await wait(3400);
        scene.classList.add("is-out");    // tudo o que é da história some junto, sem piscar
        await wait(480);
      }
    } catch (e) { /* chat.wait rejeita se outra execução assumir o chat: o loop só termina */ }
  }

  if (pause) pause.hidden = false;
  loop();
})();

/* ═════════ 16-banner-ia ═════════ */
/* ── Banner IA por chat: três pedidos de exemplo que rodam na janela do Claude ── */
(function () {
  "use strict";
  var root = document.querySelector("[data-ia]");
  var V3 = window.V3;
  if (!root || !V3 || !V3.chat) return;

  // cada passo é uma ferramenta que existe no conector (get_dashboard_overview; get_payment_methods + create_offer;
  // get_offers_ranking + get_offer_analytics), escrita como frase; o primeiro cenário é o que já está no HTML
  var S = [
    { user: "¿Cuántas ventas tuve hoy?",
      head: "Consultando Snapp",
      tools: [["Leyó tus ventas", "hoy"]],
      reply: "Hoy tuviste <b>38 ventas aprobadas</b>, que suman <b>US$ 1.246</b>.",
      card: { title: "Ventas de hoy", big: ["38", "ventas aprobadas", "+12% vs. ayer"], rows: [["Facturación", "US$ 1.246"], ["Ticket promedio", "US$ 32,79"]] } },
    { user: "Crea una oferta del Planner Digital por US$ 27.",
      head: "Usando Snapp",
      tools: [["Revisó los medios de pago", "cuenta conectada"], ["Creó la oferta", "Planner Digital · US$ 27"]],
      reply: "Oferta creada. El link ya está listo para compartir.",
      card: { title: "Planner Digital", rows: [["Precio", "US$ 27"], ["Pago", "Tarjeta y PayPal"]], link: "pay.snappcheckout.com/c/planner" } },
    { user: "¿Qué order bump convierte más?",
      head: "Consultando Snapp",
      tools: [["Comparó tus ofertas", "últimos 30 días"], ["Analizó los order bumps", "Planner Digital"]],
      reply: "La <b>Guía Rápida</b>: está en el <b>41% de los pedidos</b> del Planner Digital.",
      card: { title: "Guía Rápida · +US$ 7", big: ["41%", "de los pedidos lo suman", "1.º de 3 bumps"], rows: [["Ventas", "217"], ["Ingresos", "US$ 1.519"]] } },
  ];

  var chat = V3.chat(root, 52); // 20% mais rápida que antes (65ms reais por letra)
  var chips = Array.prototype.slice.call(root.querySelectorAll(".ia__chip"));
  var send = root.querySelector(".chatwin__send");
  var touched = false;

  function run(i) {
    chips.forEach(function (c, j) { c.setAttribute("aria-pressed", String(i === j)); });
    if (V3.reduced.matches) { chat.show(S[i]); return; }
    chat.play(S[i], function (step) {
      // o pedido saiu: o botão de enviar do Claude afunda e solta
      if (step === "user" && send.animate) send.animate({ scale: [1, 0.86, 1.04, 1] }, { duration: 420, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" });
    });
  }
  chips.forEach(function (c, i) {
    c.addEventListener("click", function () {
      touched = true;
      root.querySelector("[data-chat-msgs]").setAttribute("aria-live", "polite"); // só anuncia quando foi a pessoa que pediu
      run(i);
    });
  });

  // entra na tela com a primeira resposta pronta (a do HTML) e, depois de dar tempo de ler, toca o segundo pedido
  var banner = root.closest(".banner");
  if (!banner || V3.reduced.matches) return;
  function start() { setTimeout(function () { if (!touched) run(1); }, 2600); }
  if (banner.classList.contains("is-play")) { start(); return; }
  new MutationObserver(function (list, mo) {
    if (!banner.classList.contains("is-play")) return;
    mo.disconnect();
    start();
  }).observe(banner, { attributes: true, attributeFilter: ["class"] });
})();

/* ═════════ 15-banner-email ═════════ */
/* ── Banner Entrega por e-mail: abas (Entrega, Recuperação, Venda recusada) ── */
(function () {
  "use strict";
  var root = document.querySelector("[data-email]");
  if (!root) return;
  var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
  var panelOf = function (t) { return document.getElementById(t.getAttribute("aria-controls")); };
  var current = tabs.filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0] || tabs[0];
  var timer;

  function select(tab, focus) {
    if (tab !== current) {
      // o painel que sai e o que entra se cruzam: cada um desliza para o lado em que a aba está
      var dir = tabs.indexOf(tab) > tabs.indexOf(current) ? 1 : -1;
      var out = panelOf(current), into = panelOf(tab);
      out.style.setProperty("--dir", -dir);
      out.classList.add("is-off");
      into.style.setProperty("--dir", dir);
      into.classList.add("is-off");
      out.classList.remove("email__panel--play"); // a coreografia dos blocos roda de novo em toda aba que entra
      into.classList.add("email__panel--play");
      into.hidden = false;
      void into.offsetWidth; // fixa o ponto de partida antes de soltar a transição
      into.classList.remove("is-off");
      clearTimeout(timer);
      timer = setTimeout(function () { // some com os outros quando a transição acaba (vale também sem movimento)
        tabs.forEach(function (t) { if (t !== tab) panelOf(t).hidden = true; });
      }, 380);
      current = tab;
    }
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { select(tab); });
    tab.addEventListener("keydown", function (e) {
      var to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      select(tabs[(to + tabs.length) % tabs.length], true);
    });
  });
})();

/* ═════════ 11-banner-bump ═════════ */
/* Banner Order bump: depois da coreografia de entrada, cada novo hover repete a queda do +US$ 7 no botão
   (o voo e o pulo do botão, reaproveitando as animações do CSS a partir do início do voo). */
(function () {
  "use strict";
  var fly = document.querySelector(".bp__fly");
  var cta = document.querySelector(".bp__cta");
  var banner = fly && fly.closest(".banner");
  if (!banner || !cta) return;
  var ready = false;
  cta.addEventListener("animationend", function (e) { if (e.animationName === "bp-pulse") ready = true; });
  banner.addEventListener("pointerenter", function () {
    var anims = fly.getAnimations().concat(cta.getAnimations());
    if (!ready || !anims.length) return;
    var t0 = fly.getAnimations()[0].effect.getTiming().delay;
    anims.forEach(function (a) { a.currentTime = t0; a.play(); });
  });
})();

/* ═════════ 12-banner-ab ═════════ */
/* Banner Teste A/B: os valores contam junto com as barras quando o banner ganha .is-play.
   Tempos iguais aos do CSS da parte: cada linha começa em 1,5 s + 0,3 s por linha e dura 0,5 s + 0,7 s × --v.
   Sem .js-motion (sem JS de reveal ou com "reduzir movimento") nada roda: o HTML já traz os valores finais. */
(function () {
  "use strict";
  var ab = document.querySelector(".ab");
  var banner = ab && ab.closest(".banner");
  if (!banner || !document.documentElement.classList.contains("js-motion") || banner.classList.contains("is-play")) return;
  var nums = Array.prototype.slice.call(ab.querySelectorAll("[data-ab]"));
  function show(el, n) { el.textContent = (el.dataset.pre || "") + Math.round(n).toLocaleString("es"); }
  function run() {
    var start = performance.now();
    nums.forEach(function (el, i) {
      var to = +el.dataset.ab;
      var t0 = start + 1500 + Math.floor(i / 2) * 300;
      var ms = 500 + (parseFloat(getComputedStyle(el.parentNode).getPropertyValue("--v")) || 1) * 700;
      show(el, 0);
      (function tick(now) {
        var p = Math.min(1, Math.max(0, (now - t0) / ms));
        show(el, to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      })(start);
    });
  }
  new MutationObserver(function (list, obs) {
    if (!banner.classList.contains("is-play")) return;
    obs.disconnect();
    run();
  }).observe(banner, { attributes: true, attributeFilter: ["class"] });
})();

/* ═════════ 26-cta ═════════ */
/* ── CTA final: o link do checkout é digitado uma vez (menos de 5 s) e para em "seu-produto" ── */
(function () {
  "use strict";
  var field = document.querySelector("[data-cta]");
  var V3 = window.V3;
  if (!field || !V3 || V3.reduced.matches) return; // sem movimento, vale o texto final que já está no HTML
  var slug = field.querySelector("[data-cta-slug]");
  var words = ["planner", "curso", "e-book", slug.textContent];
  var wait = function (ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); };

  async function type() {
    field.classList.add("is-typing");
    for (var w = 0; w < words.length; w++) {
      var word = words[w];
      for (var i = 1; i <= word.length; i++) { slug.textContent = word.slice(0, i); await wait(55); }
      if (w === words.length - 1) break;
      await wait(560);
      for (var j = word.length - 1; j >= 0; j--) { slug.textContent = word.slice(0, j); await wait(28); }
    }
    field.classList.add("is-done");
    field.classList.remove("is-typing");
  }

  // começa quando o campo entra na tela (o reveal da base põe .is-in)
  new MutationObserver(function (list, mo) {
    if (!field.classList.contains("is-in")) return;
    mo.disconnect();
    slug.textContent = "";
    setTimeout(type, 500);
  }).observe(field, { attributes: true, attributeFilter: ["class"] });
})();

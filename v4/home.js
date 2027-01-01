/* Acabamento da home: luz nos cards, cenas dos cards, medidor da taxa, faixa de logos e o S do fim. */
(function () {
  "use strict";
  const $$ = (s, el = document) => [...el.querySelectorAll(s)], $ = (s, el = document) => el.querySelector(s);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches, mouse = matchMedia("(hover:hover) and (pointer:fine)").matches;

  // luz da borda: um ouvinte para a página toda
  if (mouse) {
    let ev = null;
    addEventListener("pointermove", e => {
      if (!ev) requestAnimationFrame(() => {
        const card = ev.target.closest && ev.target.closest(".banner,.card,.preco__card,.calc,.endcta__card");
        if (card) {
          const r = card.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
          card.style.setProperty("--mx", x + "px"); card.style.setProperty("--my", y + "px");
          if (!reduced && card.matches(".endcta__card")) { card.style.setProperty("--rx", (x / r.width - .5).toFixed(3)); card.style.setProperty("--ry", (y / r.height - .5).toFixed(3)); }
        }
        ev = null;
      });
      ev = e;
    }, { passive: true });
  }

  // as cenas dos cards só andam na tela
  const live = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("is-live", e.isIntersecting)), { threshold: .3 });
  $$(".va").forEach(el => live.observe(el));
  // animação sem fim só gasta processador perto da tela
  const away = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("is-off", !e.isIntersecting)), { rootMargin: "120px" });
  $$(".hero,.banner,.endcta").forEach(el => away.observe(el));
  // as linhas do preço entram uma a uma
  const price = $(".preco__vs");
  if (price && !reduced) {
    price.classList.add("is-waiting");
    new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); price.classList.remove("is-waiting"); } }, { threshold: .2 }).observe(price);
  }

  // no computador os cards do Por que e o preço com o medidor cabem na tela: o bloco entra inteiro, sem esperar mais rolagem
  if (matchMedia("(min-width:800px)").matches) $$("#por-que .cards,.preco__vs").forEach(el => new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    $$("[data-reveal]", el.parentNode).forEach(r => r.classList.add("is-in"));
  }, { threshold: .35 }).observe(el));

  // medidor: a venda, os 3% do Snapp e o que sobra
  const calc = $("[data-calc]");
  if (calc) {
    const lang = document.documentElement.lang, input = $("input", calc), rise = $(".calc__rise", calc);
    const outV = $("[data-v]", calc), outFee = $("[data-fee]", calc), outNet = $("[data-net]", calc);
    const cur = lang.startsWith("pt") ? "R$ " : lang.startsWith("en") ? "$" : "US$ ";
    const money = (v, d) => cur + v.toLocaleString(lang.startsWith("en") ? "en-US" : "pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d });
    const paint = () => {
      const v = +input.value, fee = Math.round(v * 3) / 100, p = (v - input.min) / (input.max - input.min);
      input.style.setProperty("--p", p); rise.style.setProperty("--r", Math.sqrt(p));
      outV.textContent = money(v, 0); outFee.textContent = money(fee, 2); outNet.textContent = money(v - fee, 2);
      input.setAttribute("aria-valuetext", money(v, 0));
    };
    input.addEventListener("input", paint); paint();
    // na primeira vez na tela o valor sobe sozinho, para mostrar que dá para mexer
    if (!reduced) {
      const target = +input.value;
      let mine = true;
      ["pointerdown", "keydown"].forEach(t => input.addEventListener(t, () => { mine = false; }));
      new IntersectionObserver(([e], io) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        (function step(t) {
          if (!mine) return;
          const k = Math.min(1, Math.max(0, t - t0) / 1500), up = 1 - Math.pow(1 - k, 4);
          input.value = +input.min + (target - input.min) * up; paint();
          if (k < 1) requestAnimationFrame(step);
        })(t0);
      }, { threshold: .55 }).observe(calc);
    }
  }

  // a faixa de logos acelera com a rolagem e volta devagar ao ritmo normal
  const integ = $(".integ4");
  if (integ && !reduced) {
    let near = false, last = scrollY, speed = 1, running = false, anims = [];
    new IntersectionObserver(([e]) => { near = e.isIntersecting; last = scrollY; }).observe(integ);
    const tick = () => {
      const push = Math.min(4, Math.abs(scrollY - last) / 14); last = scrollY;
      speed += (1 + push - speed) * .08;
      anims.forEach(a => { a.playbackRate = speed; });
      running = near && (push > 0 || speed > 1.02);
      if (running) requestAnimationFrame(tick);
    };
    addEventListener("scroll", () => { if (near && !running) { running = true; anims = $$(".track", integ).flatMap(t => t.getAnimations()); requestAnimationFrame(tick); } }, { passive: true });
  }
})();

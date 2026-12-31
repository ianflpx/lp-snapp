/* Acabamento da home: luz nos cards, cenas dos cards, medidor da taxa, barra do Explore, faixa de logos e o S do fim. */
(function () {
  "use strict";
  const $$ = (s, el = document) => [...el.querySelectorAll(s)], $ = (s, el = document) => el.querySelector(s);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches, mouse = matchMedia("(hover:hover) and (pointer:fine)").matches;

  // luz da borda: um ouvinte para a página toda
  if (mouse) {
    let ev = null;
    addEventListener("pointermove", e => {
      if (!ev) requestAnimationFrame(() => {
        const card = ev.target.closest && ev.target.closest(".banner,.card,.preco__card,.calc,.explore-card,.endcta__card");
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
  // as linhas do preço entram uma a uma
  const price = $(".preco__vs");
  if (price && !reduced) {
    price.classList.add("is-waiting");
    new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); price.classList.remove("is-waiting"); } }, { threshold: .2 }).observe(price);
  }

  // medidor: a venda, os 3% do Snapp e o que sobra
  const calc = $("[data-calc]");
  if (calc) {
    const lang = document.documentElement.lang, input = $("input", calc);
    const cur = lang.startsWith("pt") ? "R$ " : lang.startsWith("en") ? "$" : "US$ ";
    const money = (v, d) => cur + v.toLocaleString(lang.startsWith("en") ? "en-US" : "pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d });
    const paint = () => {
      const v = +input.value, fee = Math.round(v * 3) / 100, p = (v - input.min) / (input.max - input.min);
      calc.style.setProperty("--p", p); calc.style.setProperty("--r", Math.sqrt(p));
      $("[data-v]", calc).textContent = money(v, 0); $("[data-fee]", calc).textContent = money(fee, 2); $("[data-net]", calc).textContent = money(v - fee, 2);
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

  // barra do Explore
  const sc = $("[data-explore]");
  if (sc) {
    const bar = document.createElement("span");
    bar.className = "explore__bar"; bar.setAttribute("aria-hidden", "true"); bar.append(document.createElement("i"));
    bar.style.setProperty("--count", $$("li.explore__item", sc).length);
    $(".explore__nav").before(bar);
    const sync = () => bar.style.setProperty("--x", (sc.scrollLeft / Math.max(1, sc.scrollWidth - sc.clientWidth)).toFixed(4));
    sc.addEventListener("scroll", sync, { passive: true }); sync();
  }

  // a faixa de logos acelera com a rolagem e volta devagar ao ritmo normal
  const integ = $(".integ4");
  if (integ && !reduced) {
    let near = false, last = scrollY, speed = 1, running = false;
    new IntersectionObserver(([e]) => { near = e.isIntersecting; last = scrollY; }).observe(integ);
    const tick = () => {
      const push = Math.min(4, Math.abs(scrollY - last) / 14); last = scrollY;
      speed += (1 + push - speed) * .08;
      $$(".track", integ).forEach(t => t.getAnimations().forEach(a => { a.playbackRate = speed; }));
      running = near && (push > 0 || speed > 1.02);
      if (running) requestAnimationFrame(tick);
    };
    addEventListener("scroll", () => { if (near && !running) { running = true; requestAnimationFrame(tick); } }, { passive: true });
  }
})();

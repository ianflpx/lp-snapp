// Origem do cadastro: guarda o 1º e o último toque (UTMs, click id, domínio de quem
// mandou para cá, página de entrada) por 90 dias e repassa ao painel no parâmetro
// `snapp_attr` dos links de cadastro/login. O painel (admin/src/lib/signupAttribution.ts)
// manda isso no cadastro e o backend valida e classifica o canal.
(function () {
  var KEY = "snapp_signup_attr";
  var WINDOW = 90 * 24 * 60 * 60 * 1000;
  var UTM = ["source", "medium", "campaign", "content", "term"];
  var CLICK_IDS = ["gclid", "gbraid", "wbraid", "msclkid", "fbclid", "ttclid"];
  var now = Date.now();
  var stored = null;
  try {
    stored = JSON.parse(localStorage.getItem(KEY) || "null");
  } catch (e) {}
  if (!stored || !stored.f || !stored.l || !(stored.exp > now)) stored = null;

  var params = new URLSearchParams(location.search);
  var landing = document.currentScript && document.currentScript.dataset.landing;
  var touch = { landingPath: landing ? "/" + landing : location.pathname, at: new Date(now).toISOString() };
  UTM.forEach(function (k) {
    var v = (params.get("utm_" + k) || "").trim();
    if (v) touch[k] = v.slice(0, 150);
  });
  // Só as UTMs recebidas indicam uma nova entrada. O slug não reinicia a atribuição.
  var tagged = touch.campaign || touch.content || touch.term;
  if (landing && !touch.content) touch.content = landing;
  for (var i = 0; i < CLICK_IDS.length; i++) if (params.get(CLICK_IDS[i])) { touch.clickId = CLICK_IDS[i]; break; }
  try {
    var host = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : "";
    if (host && !/(^|\.)snappcheckout\.com$/.test(host)) touch.referrerHost = host;
  } catch (e) {}

  var bare = function (t) { return !t.source && !t.medium && !t.clickId && !t.referrerHost; };
  // Navegação interna / volta direta não apaga a origem (mesma regra do GA);
  // um 1º toque direto é trocado pelo primeiro que diz de onde veio.
  if (!stored) stored = { f: touch, l: touch, exp: now + WINDOW };
  else if (tagged || !bare(touch)) {
    if (bare(stored.f)) stored.f = touch;
    stored.l = touch;
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(stored));
  } catch (e) {}

  var payload = JSON.stringify({ f: stored.f, l: stored.l });

  // Fluxo da LP (Aquisição do super-admin): uma visita e um clique em cadastro por sessão,
  // com o último toque (o mesmo canal do cadastro). Sem cookie nem dado pessoal.
  function beacon(event) {
    var flag = "snapp_lp_" + event;
    if (!/(^|\.)snappcheckout\.com$/.test(location.hostname)) return; // preview e local não contam
    try {
      if (sessionStorage.getItem(flag)) return;
      sessionStorage.setItem(flag, "1");
    } catch (e) {}
    var l = stored.l;
    var body = JSON.stringify({
      e: event,
      p: l.landingPath || location.pathname,
      t: { source: l.source, medium: l.medium, campaign: l.campaign, content: l.content, clickId: l.clickId, referrerHost: l.referrerHost },
    });
    try {
      if (navigator.sendBeacon) navigator.sendBeacon("https://backend3.snappcheckout.com/api/lp/event", body);
    } catch (e) {}
  }
  beacon("visit");

  // Pixel da Meta: só para quem veio de anúncio da Meta, para a campanha otimizar por cadastro. Os outros
  // visitantes nunca carregam o SDK. `autoConfig` desligado: ele não lê botões nem campos. O cadastro em si é
  // enviado pelo painel (admin/src/lib/metaAdPixel.ts, mesmo ID). ID vazio = desligado.
  var PIXEL = "1495548072563811";
  function pixel(event) {
    var l = stored.l;
    if (!PIXEL || location.hostname !== "www.snappcheckout.com") return;
    if (l.medium !== "paid_social" || !/^(instagram|facebook|ig|fb|meta)$/i.test(l.source || "")) return;
    var flag = "snapp_px_" + event;
    try {
      if (sessionStorage.getItem(flag)) return;
      sessionStorage.setItem(flag, "1");
    } catch (e) {}
    if (!window.fbq) {
      var q = (window.fbq = window._fbq = function () { q.callMethod ? q.callMethod.apply(q, arguments) : q.queue.push(arguments); });
      q.push = q;
      q.loaded = true;
      q.version = "2.0";
      q.queue = [];
      q.disablePushState = true;
      var tag = document.createElement("script");
      tag.async = true;
      tag.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(tag);
      q("set", "autoConfig", false, PIXEL);
      q("init", PIXEL);
    }
    window.fbq("track", event);
  }
  pixel("PageView");

  function decorate(event) {
    var a = event.target && event.target.closest && event.target.closest('a[href*="admin.snappcheckout.com"]');
    if (!a) return;
    try {
      var url = new URL(a.href);
      if (url.origin !== "https://admin.snappcheckout.com") return;
      if (event.type !== "contextmenu") {
        beacon("cta");
        // "Entrar" é de quem já tem conta: contar como Lead ensinaria a campanha a buscar cliente atual.
        if (!/^(entrar|ingresar|log in)$/i.test((a.textContent || "").trim())) pixel("Lead");
      }
      if (stored.l.content && !url.searchParams.has("utm_content")) url.searchParams.set("utm_content", stored.l.content);
      url.searchParams.set("snapp_attr", payload);
      a.href = url.toString();
    } catch (e) {}
  }
  // Delegado e na hora do clique: cobre links trocados pelo i18n e abrir em nova aba.
  document.addEventListener("click", decorate, true);
  document.addEventListener("auxclick", decorate, true);
  document.addEventListener("contextmenu", decorate, true);
})();

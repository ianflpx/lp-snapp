import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const script = readFileSync(new URL("../attribution.js", import.meta.url), "utf8");
const storage = () => {
  const map = new Map();
  return { getItem: key => map.get(key), setItem: (key, value) => map.set(key, value) };
};

function session() {
  const localStorage = storage(), sessionStorage = storage(), events = [];
  function open(path, referrer = "", landing) {
    const handlers = {};
    runInNewContext(script, {
      URL, URLSearchParams, localStorage, sessionStorage, window: {},
      location: new URL(path, "https://www.snappcheckout.com"),
      document: { referrer, currentScript: { dataset: { landing } }, createElement: () => ({}), head: { appendChild() {} }, addEventListener: (name, cb) => handlers[name] = cb },
      navigator: { sendBeacon: (_, data) => events.push(JSON.parse(data)) },
    });
    return (type = "click") => {
      const link = { href: "https://admin.snappcheckout.com/login" };
      handlers[type]({ type, target: { closest: () => link } });
      const params = new URL(link.href).searchParams;
      return { ...JSON.parse(params.get("snapp_attr")), content: params.get("utm_content") };
    };
  }
  return { open, events };
}

test("entrada orgânica, navegação interna e clique apontam para a mesma LP", () => {
  const { open, events } = session();
  const slug = "como-vender-ebook";
  open("/" + slug + "/?token=privado", "https://www.google.com/search?q=ebook", slug);
  const click = open("/precos", "https://www.snappcheckout.com/" + slug);
  const { f, l, content } = click("contextmenu");
  assert.deepEqual(f, l);
  assert.equal(l.landingPath, "/" + slug);
  assert.equal(l.referrerHost, "www.google.com");
  assert.equal(l.source, undefined);
  assert.equal(l.content, slug);
  assert.equal(content, slug);
  assert.equal(events.length, 1);
  click("auxclick");
  click();
  assert.deepEqual(events.map(e => [e.e, e.p]), [["visit", "/" + slug], ["cta", "/" + slug]]);
});

test("UTMs recebidas têm prioridade e o último toque preserva o primeiro", () => {
  const { open } = session();
  open("/en/sell-ebooks", "https://chatgpt.com/", "en/sell-ebooks");
  const { f, l, content } = open("/es/vender-ebooks?utm_source=news&utm_medium=email&utm_campaign=abril&utm_content=boton", "", "es/vender-ebooks")();
  assert.equal(f.content, "en/sell-ebooks");
  assert.equal(f.referrerHost, "chatgpt.com");
  assert.equal(l.landingPath, "/es/vender-ebooks");
  assert.equal(l.source, "news");
  assert.equal(l.medium, "email");
  assert.equal(l.campaign, "abril");
  assert.equal(l.content, "boton");
  assert.equal(content, "boton");
});

test("a visita manda a marca da bio e o nome do anúncio, como o cadastro", () => {
  const bio = session();
  bio.open("/?utm_source=instagram&utm_medium=social&utm_content=link_in_bio&fbclid=x&utm_campaign=bio");
  assert.deepEqual(bio.events[0].t, { source: "instagram", medium: "social", campaign: "bio", content: "link_in_bio", clickId: "fbclid" });
  const ad = session();
  ad.open("/?utm_source=instagram&utm_medium=paid_social&utm_campaign=impulsionado&utm_content=190-paises");
  assert.deepEqual(ad.events[0].t, { source: "instagram", medium: "paid_social", campaign: "impulsionado", content: "190-paises" });
});

test("uma visita direta continua direta e a home não ganha uma campanha artificial", () => {
  const { open } = session();
  const { l, content } = open("/")();
  assert.equal(l.source, undefined);
  assert.equal(content, null);
  assert.equal(l.content, undefined);
  const direct = session().open("/es/vender-ebooks", "", "es/vender-ebooks")();
  assert.equal(direct.content, "es/vender-ebooks");
  assert.equal(direct.l.medium, undefined);
});

test("a UTM parcial de uma nova entrada é explícita, o slug automático não é", () => {
  const { open } = session();
  open("/order-bump?utm_content=%20", "https://www.google.com/", "order-bump");
  const internal = open("/teste-ab-checkout", "https://www.snappcheckout.com/order-bump", "teste-ab-checkout")();
  assert.equal(internal.content, "order-bump");
  const { f, l, content } = open("/cupom-de-desconto?utm_content=hero", "", "cupom-de-desconto")();
  assert.equal(f.content, "order-bump");
  assert.equal(content, "hero");
  assert.equal(l.landingPath, "/cupom-de-desconto");
});

test("o pixel da Meta só carrega para quem veio de anúncio da Meta, uma vez por evento", () => {
  const withPixel = script.replace(/var PIXEL = "\d*";/, 'var PIXEL = "123";');
  assert.match(withPixel, /var PIXEL = "123";/);
  function visit(path, source = withPixel) {
    const scripts = [], handlers = {}, window = {};
    runInNewContext(source, {
      URL, URLSearchParams, localStorage: storage(), sessionStorage: storage(), window, navigator: {},
      location: new URL(path, "https://www.snappcheckout.com"),
      document: { referrer: "", currentScript: { dataset: {} }, createElement: () => ({}), head: { appendChild: (tag) => scripts.push(tag.src) }, addEventListener: (name, cb) => handlers[name] = cb },
    });
    const click = (textContent = "Começar agora") => handlers.click({ type: "click", target: { closest: () => ({ textContent, href: "https://admin.snappcheckout.com/login" }) } });
    return { scripts, window, click };
  }
  const ad = visit("/?utm_source=instagram&utm_medium=paid_social&utm_content=120253");
  ad.click();
  ad.click();
  assert.deepEqual(ad.scripts, ["https://connect.facebook.net/en_US/fbevents.js"]);
  assert.equal(ad.window.fbq.disablePushState, true);
  assert.deepEqual(Array.from(ad.window.fbq.queue, (call) => [...call]), [["set", "autoConfig", false, "123"], ["init", "123"], ["track", "PageView"], ["track", "Lead"]]);
  for (const label of ["Entrar", " Ingresar ", "Log in"]) {
    const login = visit("/?utm_source=instagram&utm_medium=paid_social");
    login.click(label);
    assert.deepEqual(Array.from(login.window.fbq.queue, (call) => call[1]).slice(2), ["PageView"]);
  }
  for (const path of ["/", "/?utm_source=instagram&utm_medium=social&utm_campaign=bio", "/?utm_source=google&utm_medium=cpc"]) {
    const other = visit(path);
    other.click();
    assert.deepEqual(other.scripts, []);
  }
});

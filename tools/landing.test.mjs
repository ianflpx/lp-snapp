// Rode após node tools/build.mjs. O HTML versionado é o que a Vercel publica.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const sitemap = read("sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>https:\/\/www\.snappcheckout\.com\/(.*?)<\/loc>/g)].map(m => m[1]);
const llms = read("llms.txt");
const paths = urls.filter(path => read(path + (path ? "/" : "") + "index.html").includes(" data-landing="));

test("o sitemap tem URLs únicas e cada LP tem três edições publicadas", () => {
  assert.equal(new Set(urls).size, urls.length);
  assert(paths.length > 0);
  for (const path of paths) {
    const html = read(path + "/index.html");
    const canonical = "https://www.snappcheckout.com/" + path;
    const home = path.match(/^(en|es)\//)?.[0] ?? "";
    assert(html.includes(`rel="canonical" href="${canonical}"`), path);
    assert(html.includes('name="robots" content="index, follow'), path);
    assert(read(home + "index.html").includes(`href="/${path}"`), path);
    const links = html.match(/<link rel="alternate" hreflang="[^"]+" href="[^"]+">/g);
    assert.equal(links.length, 4, path);
    for (const link of links) {
      const slug = new URL(link.match(/href="([^"]+)"/)[1]).pathname.slice(1);
      assert(paths.includes(slug), slug);
      assert(read(slug + "/index.html").includes(links.join("\n")), slug);
    }
    assert(llms.includes(canonical + ".md"), path);
    assert(read(path + ".md").includes(canonical), path);
    assert(html.includes(`data-landing="${path}"`), path);
    const main = html.split('<main id="conteudo">')[1].split("</main>")[0];
    assert.equal(main.match(/href="https:\/\/admin\.snappcheckout\.com\/register"/g).length, 3, path);
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])["@graph"];
    const page = graph.find(node => node["@id"] === canonical + "#webpage");
    assert.deepEqual(page.mainEntity.map(q => q.name), [...main.matchAll(/<summary>(.*?)<i>/g)].map(m => m[1]), path);
  }
});

test("criar conta abre o cadastro e Entrar abre o login", () => {
  for (const path of [...urls.map(path => path + (path ? "/" : "") + "index.html"), "docs/webhooks/index.html"]) {
    for (const [, page, text] of read(path).matchAll(/<a\b[^>]*href="https:\/\/admin\.snappcheckout\.com\/(login|register)"[^>]*>(.*?)<\/a>/gs)) {
      const label = text.replace(/<[^>]+>/g, "").trim();
      assert.equal(page, /^(entrar|ingresar|log in)$/i.test(label) ? "login" : "register", `${path}: ${label}`);
    }
  }
});

test("os números de exemplo do painel da home fecham nos 3 idiomas", () => {
  for (const home of ["", "en/", "es/"]) {
    const html = read(home + "index.html");
    const sum = (re) => [...html.matchAll(re)].reduce((total, m) => total + Number(m[1]), 0);
    const revenue = sum(/data-land="\w+" data-v="(\d+)"/g);
    const sales = sum(/data-land="\w+" data-v="\d+" data-n="(\d+)"/g);
    assert(revenue > 0);
    assert.equal(sum(/<i data-r="(\d+)"/g), revenue);
    assert.equal(sum(/<i data-r="\d+" data-s="(\d+)"/g), sales);
    assert.equal(Number(html.match(/data-sales="(\d+)"/)[1]), sales);
    assert.equal(Number([...html.matchAll(/<li data-stage="(\d+)"/g)].at(-1)[1]), sales);
  }
});

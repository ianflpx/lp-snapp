// Avisa Bing, Yandex e demais buscadores do IndexNow quais URLs do sitemap mudaram, para indexarem em horas.
// O Bing alimenta a busca do ChatGPT. Rode depois que o deploy estiver no ar (o buscador lê a página na hora):
//   node tools/indexnow.mjs              todas as URLs do sitemap
//   node tools/indexnow.mjs 2026-12-08   só as com lastmod a partir dessa data
// A chave é pública por desenho: o arquivo /<chave>.txt na raiz prova que o site é nosso.
import { readFileSync } from "node:fs";

const SITE = "https://www.snappcheckout.com";
const KEY = "8c4ead1a8a427683546b64f4426f9cf1";
const since = process.argv[2] ?? "";
const sitemap = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)].filter(([, , d]) => d >= since).map(([, u]) => u);
if (!urls.length) {
  console.log(`Nenhuma URL com lastmod a partir de ${since}.`);
  process.exit(0);
}
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});
// 200 e 202 são aceite; 403 é chave não encontrada no site (deploy ainda não subiu?); 422 é URL fora do host.
console.log(`IndexNow: ${res.status} ${res.statusText}, ${urls.length} URL(s)`);
if (!res.ok) process.exit(1);

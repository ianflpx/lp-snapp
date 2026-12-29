// Gera as páginas internas da LP a partir de content/*.md:
//   /<slug>/index.html  página
//   /<slug>.md          a mesma página em Markdown, para IAs
//   /sitemap.xml, /llms.txt, /llms-full.txt
// e copia o header, o footer e o CTA final da home para essas páginas (o CTA só nas de content/) e para as estáticas (support, termos, privacidade,
// proteção de dados), entre os marcadores <!-- chrome:header --> / <!-- chrome:footer -->.
// Uso: node tools/build.mjs   (sem dependências; rode depois de editar content/ ou a home)
// Depois do deploy no ar: node tools/indexnow.mjs <AAAA-MM-DD> avisa o Bing (e o ChatGPT) das páginas que mudaram.
//
// Idiomas (28/11/2026): o PT-BR fica na raiz e é a versão principal; /en (inglês dos EUA) e /es (espanhol
// neutro da América Latina) são páginas estáticas próprias, indexadas e ligadas por hreflang (x-default = /en).
// Sem detecção automática: o visitante troca pelo seletor do footer. Termos, privacidade, proteção de dados e
// /docs ficam só em PT. As páginas de content/ têm a tradução em content/<lang>/<mesmo arquivo>.md (com slug:
// próprio e links com o caminho em PT, que o build troca); a home, o suporte e os textos do v4/v3.js saem
// de content/i18n/<lang>.json (veja tools/i18n.mjs).
//
// Guias agendados: "publishAt: AAAA-MM-DD" no front matter da página em PT esconde a página, nos 3 idiomas, até
// o dia. Ela entra sozinha em /guias, no sitemap e no llms.txt no 1º build a partir da data (rode o
// build e publique às terças). LP_DATE=AAAA-MM-DD mostra o site como estará nesse dia.
//
// Regras de conteúdo do dono (23/11/2026): não citar concorrente; só afirmar o que o produto
// faz hoje; avaliação e depoimento só com fonte real e visível na página. O gerador falha se
// alguma página quebrar essas regras ou os limites de SEO conferidos em check().
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { translateHtml, translateJs, context } from "./i18n.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://www.snappcheckout.com";
const REGISTER = "https://admin.snappcheckout.com/register";
const LOGIN = "https://admin.snappcheckout.com/login";
const OG = `${SITE}/brand/og-snapp.png`;
const UPDATED = process.env.LP_DATE ?? new Date().toLocaleDateString("sv-SE"); // data local, AAAA-MM-DD
const STATIC_PATHS = ["/", "/support", "/terms-of-use", "/privacy-policy", "/data-protection", "/marca"];
const COMPETITORS = /hotmart|kiwify|kwify|hubla|eduzz|monetizze|cakto|kirvano|ticto|perfectpay|braip|lastlink|greenn/i;

const read = (path) => readFileSync(join(ROOT, path), "utf8");
const write = (path, text) => {
  mkdirSync(dirname(join(ROOT, path)), { recursive: true });
  writeFileSync(join(ROOT, path), text);
};

// Data de modificação por página: só muda quando a fonte dela muda (hash em content/_dates.json). Assim o lastmod
// do sitemap e o dateModified do JSON-LD não dizem "hoje" em toda página a cada build, e o Google confia neles.
const DATES_FILE = "content/_dates.json";
const dates = JSON.parse(read(DATES_FILE));
const modified = (key, source) => {
  const hash = createHash("sha256").update(source).digest("hex").slice(0, 16);
  if (dates[key]?.hash !== hash) dates[key] = { hash, date: UPDATED };
  return dates[key].date;
};
const HOME_DATE_RE = /"dateModified": "[\d-]+"/;

/* ---------- Idiomas ---------- */
const LANGS = {
  pt: { html: "pt-BR", og: "pt_BR", prefix: "", name: "Português", support: "/support" },
  en: { html: "en", og: "en_US", prefix: "/en", name: "English", support: "/en/support" },
  es: { html: "es", og: "es_LA", prefix: "/es", name: "Español", support: "/es/soporte" },
};
const OTHER = ["en", "es"];
const UI = {
  pt: { how: "Como funciona", fee: "A taxa inicial do Snapp é de 3% por venda aprovada, sem mensalidade. O gateway cobra à parte.", home: "Início", here: "Você está aqui", signup: "Criar minha conta", pricing: "Ver preços", faq: "Perguntas frequentes", more: "Veja também", page: "Página", language: "Idioma", ogAlt: "Snapp Checkout: checkout e link de pagamento para vender no mundo inteiro" },
  en: { how: "How it works", fee: "Snapp fees start at 3% per approved sale, with no monthly fee. Your payment provider charges separately.", home: "Home", here: "You are here", signup: "Create my account", pricing: "See pricing", faq: "Frequently asked questions", more: "See also", page: "Page", language: "Language", ogAlt: "Snapp Checkout: checkout and payment links to sell worldwide" },
  es: { how: "Cómo funciona", fee: "La tarifa inicial de Snapp es del 3% por venta aprobada, sin cuota mensual. Tu pasarela cobra por separado.", home: "Inicio", here: "Estás aquí", signup: "Crear mi cuenta", pricing: "Ver precios", faq: "Preguntas frecuentes", more: "Ver también", page: "Página", language: "Idioma", ogAlt: "Snapp Checkout: checkout y link de pago para vender en todo el mundo" },
};
const homePath = (lang) => LANGS[lang].prefix || "/";

/* ---------- Header e footer: os da home valem para todas as páginas ---------- */
// Copiados do index.html (ou da home traduzida) a cada build. Âncoras da home (#precos) viram /#precos; o skip link (#conteudo)
// continua local, então toda página precisa de <main id="conteudo">. Os ícones vão num sprite próprio.
const symbolOf = (home, id) => {
  const m = home.match(new RegExp(`<symbol id="${id}"[\\s\\S]*?</symbol>`));
  if (!m) throw new Error(`index.html: ícone #${id} não encontrado`);
  return m[0];
};
const chromeOf = (home) => {
  const grab = (re, what) => {
    const m = home.match(re);
    if (!m) throw new Error(`index.html: ${what} da home não encontrado`);
    return m[0].replace(/(<a\b[^>]*\shref=")#(?!conteudo")/g, "$1/#").replace(/href="\/v4"/g, 'href="/"');
  };
  const header = grab(/<div class="v3x">\s*<a class="skip"[\s\S]*?<\/header>\s*<\/div>/, "header");
  const footer = grab(/<div class="v3x">\s*<footer class="footer">[\s\S]*?<\/footer>\s*<\/div>/, "footer");
  const cta = grab(/<div class="v3x">\s*<section class="section wide endcta"[\s\S]*?<\/section>\s*<\/div>/, "CTA final");
  const symbols = [...new Set([...(header + footer + cta).matchAll(/<use href="#([\w-]+)"/g)].map((m) => m[1]))].map((id) => symbolOf(home, id));
  const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">\n${symbols.join("\n")}\n</svg>`;
  // Organização, site e produto da home vão no JSON-LD de cada página, para os @id citados resolverem ali mesmo
  const graph = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
  const entities = ["Organization", "WebSite", "SoftwareApplication"].map((type) => {
    const node = graph.find((n) => [].concat(n["@type"]).includes(type));
    if (!node) throw new Error(`index.html: ${type} não encontrado no JSON-LD da home`);
    return node;
  });
  return { header: `${sprite}\n${header}`, footer, cta, entities };
};
// O link do índice de guias só entra no rodapé da home (e, por ele, em todas as páginas) com o índice no ar.
const guidesLive = readdirSync(join(ROOT, "content")).includes("guias.md") && read("content/guias.md").match(/^publishAt: (.+)$/m)[1] <= UPDATED;
write("index.html", read("index.html").replace(/<!-- guias -->.*?<!-- \/guias -->/, `<!-- guias -->${guidesLive ? '<li><a href="/guias">Guias</a></li>' : ""}<!-- /guias -->`));
const chrome = { pt: chromeOf(read("index.html")) };

// Páginas estáticas: o build troca o que estiver entre <!-- chrome:header --> e <!-- /chrome:header --> (idem footer).
const syncStatic = (file) => {
  let html = read(file);
  for (const part of ["header", "footer"]) {
    const re = new RegExp(`<!-- chrome:${part} -->[\\s\\S]*?<!-- /chrome:${part} -->`);
    if (!re.test(html)) throw new Error(`${file}: faltam os marcadores <!-- chrome:${part} -->`);
    html = html.replace(re, () => `<!-- chrome:${part} -->\n${chrome.pt[part]}\n<!-- /chrome:${part} -->`);
  }
  write(file, html);
};

/* ---------- Versões no idioma: links, hreflang e seletor ---------- */
// ROUTES: caminho em PT -> caminho em cada idioma. Só as páginas traduzidas entram; o resto segue em PT.
const ROUTES = { "/": { pt: "/", en: "/en", es: "/es" }, "/support": { pt: "/support", en: LANGS.en.support, es: LANGS.es.support } };
// ANCHORS: id de cada ## da página em PT -> id do ## na mesma posição da tradução (#entrega-e-pos-venda -> #delivery-...).
const ANCHORS = {};
const target = (path, hash, lang) => `${ROUTES[path][lang]}${hash && `#${ANCHORS[path]?.[lang]?.[hash.slice(1)] ?? hash.slice(1)}`}`;
const localize = (html, lang) =>
  html.replace(/(href=")(\/[^"#?]*)(#[^"]*)?"/g, (m, pre, path, hash = "") => (ROUTES[path] ? `${pre}${target(path, hash, lang)}"` : m));
const localizeMd = (md, lang) => md.replace(/\]\((\/[^)#\s]*)(#[^)\s]*)?\)/g, (m, path, hash = "") => (ROUTES[path] ? `](${target(path, hash, lang)})` : m));
const localizeUrl = (lang) => (u) => {
  const m = u.match(/^https:\/\/www\.snappcheckout\.com(\/[^#]*)?(#.*)?$/);
  return m && ROUTES[m[1] || "/"] ? `${SITE}${ROUTES[m[1] || "/"][lang]}${m[2] ?? ""}` : u;
};
// O seletor do footer chega vazio (<details class="lang">) e é preenchido aqui com as versões da página.
const emptySwitch = (html) => html.replace(/(<details class="lang")[^>]*>[\s\S]*?<\/details>/g, "$1></details>");
const flag = (l) => `<img src="/images/flags/${l}.svg" width="20" height="14" alt="">`;
const FLAG = { pt: "br", en: "us", es: "es" };
const switcher = (lang, alts) =>
  `<summary aria-label="${UI[lang].language}: ${LANGS[lang].name}">${flag(FLAG[lang])}${LANGS[lang].name}<svg class="ico"><use href="#i-chevron-down"/></svg></summary>` +
  `<nav aria-label="${UI[lang].language}">` +
  Object.keys(LANGS)
    .map((l) => `<a href="${alts[l]}" hreflang="${LANGS[l].html}" lang="${LANGS[l].html}"${l === lang ? ' aria-current="page"' : ""}>${flag(FLAG[l])}${LANGS[l].name}</a>`)
    .join("") +
  "</nav>";
// alts = caminho da página em cada idioma; sem tradução (hreflang: false) o seletor leva às homes /en e /es.
const finalize = (html, lang, alts, hreflang = true) => {
  const L = LANGS[lang];
  const url = `${SITE}${alts[lang]}`;
  const tags = [["pt-BR", alts.pt], ["en", alts.en], ["es", alts.es], ["x-default", alts.en]]
    .map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${p}">`)
    .join("\n");
  if (lang !== "pt") html = localize(html, lang).replace(/(src="\/v4\/v3)(\.js)/g, `$1.${lang}$2`);
  return emptySwitch(html)
    .replace(/<html lang="[^"]*"/, `<html lang="${L.html}"`)
    .replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/?>/g, "")
    .replace(/(<link rel="canonical" href=")[^"]*("\s*\/?>)/, (m, a, b) => `${a}${url}${b}${hreflang ? `\n${tags}` : ""}`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:locale" content=")[^"]*"/, `$1${L.og}"`)
    .replace(/(<details class="lang")><\/details>/g, `$1>${switcher(lang, alts)}</details>`);
};
const ALL_HOMES = { pt: "/", en: "/en", es: "/es" };

/* ---------- Markdown (subconjunto usado em content/) ---------- */
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const inline = (s) =>
  esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
const plain = (s) => s.replace(/\*\*|`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
const anchor = (s) => plain(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const cells = (line) => line.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

const block = (text) => {
  const lines = text.split("\n");
  if (text.startsWith("### ")) return `<h3>${inline(text.slice(4))}</h3>`;
  if (text.startsWith("## ")) return `<h2 id="${anchor(text.slice(3))}">${inline(text.slice(3))}</h2>`;
  if (lines.every((l) => l.startsWith("- "))) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;
  if (lines.every((l) => /^\d+\. /.test(l))) return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>`;
  if (lines.every((l) => l.startsWith("|"))) {
    const [head, , ...rows] = lines.map(cells);
    return `<div class="tbl"><table><thead><tr>${head.map((c) => `<th scope="col">${inline(c)}</th>`).join("")}</tr></thead><tbody>${rows
      .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`)
      .join("")}</tbody></table></div>`;
  }
  return `<p>${inline(lines.join(" "))}</p>`;
};

/* ---------- Páginas no ar hoje ---------- */
const publishAt = (file) => read(`content/${file}`).match(/^---\n[\s\S]*?^publishAt: (.+)$[\s\S]*?^---$/m)?.[1];
const allFiles = readdirSync(join(ROOT, "content")).filter((f) => f.endsWith(".md") && !f.startsWith("_"));
for (const f of allFiles) if (publishAt(f) && !/^\d{4}-\d{2}-\d{2}$/.test(publishAt(f))) throw new Error(`content/${f}: publishAt deve ser AAAA-MM-DD`);
const files = allFiles.filter((f) => !publishAt(f) || publishAt(f) <= UPDATED);
// Guias publicados, do mais novo para o mais antigo. O índice é a página que tem o bloco {{guias}}.
const GUIDES = "{{guias}}";
const guideKeys = files
  .filter((f) => publishAt(f) && !read(`content/${f}`).includes(GUIDES))
  .sort((a, b) => publishAt(b).localeCompare(publishAt(a)))
  .map((f) => f.replace(/\.md$/, ""));

const FAQ_HEADING = "## Perguntas frequentes";
// key = slug em PT (liga as traduções da mesma página); slug = caminho publicado (en/payment-link).
const parse = (file, lang = "pt") => {
  const path = `content/${lang === "pt" ? "" : `${lang}/`}${file}`;
  const raw = read(path);
  const [, front, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = Object.fromEntries(front.split("\n").map((l) => [l.slice(0, l.indexOf(": ")), l.slice(l.indexOf(": ") + 2).trim()]));
  const blocks = body.trim().split(/\n{2,}/);
  const faqAt = blocks.indexOf(`## ${UI[lang].faq}`);
  if (faqAt === -1) throw new Error(`content/${lang}/${file}: falta o título "## ${UI[lang].faq}"`);
  const faq = [];
  for (const b of blocks.slice(faqAt + 1)) {
    if (b.startsWith("### ")) faq.push({ q: b.slice(4), a: [] });
    else faq.at(-1).a.push(b);
  }
  const key = file.replace(/\.md$/, "");
  return {
    ...meta,
    lang,
    key,
    slug: lang === "pt" ? key : `${lang}/${meta.slug}`,
    updated: modified(path, raw.includes(GUIDES) ? raw + guideKeys : raw), // guia novo muda o índice
    publishAt: publishAt(file),
    related: meta.related.split(",").map((s) => s.trim()),
    lead: blocks[0],
    blocks: blocks.slice(1, faqAt),
    faq,
    markdown: body.trim(),
  };
};

/* ---------- HTML ---------- */
const arrow = () =>
  `<span class="cta-btn__go"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>`;

// A primeira tabela do Markdown vira um exemplo interativo. A mesma informação
// continua disponível como tabela nos espelhos .md e no llms-full.txt.
const landing = (p) => {
  const u = UI[p.lang];
  const [caption, table, stepsTitle, steps, noteTitle, ...notes] = p.blocks;
  const [tabs, , title, first, second, result] = table.split("\n").map(cells);
  const icons = p.demo.split(",");
  if (icons.length !== 2 || [tabs, title, first, second, result].some(row => row?.length !== 2) ||
      !steps.startsWith("1. ") || !noteTitle.startsWith("## ") || !notes.length)
    throw new Error(`${p.slug}: confira a tabela de exemplo, os passos e a dica`);
  const heading = (text) => inline(text).replace(/\b[\w]+-[\w]+\b/g, '<span class="lp-word">$&</span>');
  const signup = `<a class="cta-btn cta-btn--yellow" href="${REGISTER}">${u.signup}${arrow()}</a>`;
  const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
  return `<header class="wrap lp-hero">
    <div>
      <nav aria-label="${u.here}"><ol class="crumb"><li><a href="/">${u.home}</a></li><li aria-current="page">${esc(p.nav)}</li></ol></nav>
      <h1>${heading(p.h1)}</h1>
      <p class="lead">${inline(p.lead)}</p>
      <div class="cta-row">${signup}<a class="lp-next" href="#${anchor(stepsTitle.slice(3))}">${u.how}${icon("chevron-down")}</a></div>
    </div>
    <figure class="lp-demo">
      <figcaption id="demo">${inline(caption.slice(3))}</figcaption>
      <fieldset aria-labelledby="demo">
        ${tabs.map((t, i) => `<input type="radio" name="demo" id="stage-${i}"${i === 0 ? " checked" : ""} aria-controls="panel-${i}"><label for="stage-${i}">${esc(t)}</label>`).join("")}
        <div class="lp-preview">
          ${tabs.map((_, i) => `<div class="lp-sheet" id="panel-${i}">
            <div class="lp-product">${icon(icons[i])}<b>${inline(title[i])}</b></div>
            <p>${inline(first[i])}</p><p>${inline(second[i])}</p>
            <div class="lp-result">${icon("check")}${inline(result[i])}</div>
          </div>`).join("")}
        </div>
      </fieldset>
    </figure>
  </header>
  <section class="wrap lp-steps">
    <div><h2 id="${anchor(stepsTitle.slice(3))}">${heading(stepsTitle.slice(3))}</h2><p>${u.fee} <a href="/precos">${u.pricing}</a></p></div>
    <div>${block(steps)}${signup}</div>
  </section>
  <div class="read prose lp-note">
    ${block(noteTitle)}
    ${notes.map(block).join("\n")}`;
};

const page = (p, all) => {
  const url = `${SITE}/${p.slug}`;
  const u = UI[p.lang];
  const c = chrome[p.lang];
  let header = c.header;
  if (p.demo) {
    const home = read("index.html");
    for (const icon of [...p.demo.split(","), "check", "chevron-down"]) {
      if (!header.includes(`id="i-${icon}"`)) header = header.replace("</svg>", () => symbolOf(home, "i-" + icon) + "</svg>");
    }
  }
  const bySlug = (key) => all.find((x) => x.key === key && x.lang === p.lang);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...c.entities,
      {
        "@type": [p.publishAt ? "Article" : "WebPage", "FAQPage"],
        "@id": `${url}#webpage`,
        url,
        name: p.title,
        headline: plain(p.h1),
        description: p.description,
        inLanguage: LANGS[p.lang].html,
        ...(p.publishAt && { datePublished: p.publishAt, author: { "@id": `${SITE}/#organization` }, image: { "@type": "ImageObject", url: OG, width: 1200, height: 630 } }),
        dateModified: p.updated,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#software` },
        publisher: { "@id": `${SITE}/#organization` },
        primaryImageOfPage: { "@type": "ImageObject", url: OG, width: 1200, height: 630 },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: p.faq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: plain(a.join(" ")) },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: u.home, item: `${SITE}${homePath(p.lang)}` },
          { "@type": "ListItem", position: 2, name: p.nav, item: url },
        ],
      },
    ],
  };

  return `<!doctype html>
<!-- Gerado por tools/build.mjs a partir de content/${p.lang === "pt" ? "" : `${p.lang}/`}${p.key}.md. Não edite este arquivo. -->
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="author" content="Snapp Checkout">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
<meta name="theme-color" content="#050505">
<meta name="color-scheme" content="dark">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="pt-BR" href="${url}">
<link rel="alternate" hreflang="x-default" href="${url}">
<link rel="alternate" type="text/markdown" href="${url}.md" title="${esc(plain(p.h1))} (Markdown)">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Snapp Checkout">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:image" content="${OG}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(u.ogAlt)}">
<meta property="article:modified_time" content="${p.updated}">
<meta property="article:publisher" content="${SITE}/">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.description)}">
<meta name="twitter:image" content="${OG}">
<meta name="twitter:image:alt" content="${esc(u.ogAlt)}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/outfit-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/pages.css">
<link rel="stylesheet" href="/v4/v3.css">${p.demo ? '\n<link rel="stylesheet" href="/landing.css">' : ""}
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
<script src="/attribution.js"${p.demo ? ` data-landing="${p.slug}"` : ""} defer></script>
<script src="/v4/v3.js" defer></script>
</head>
<body>
${header}

<main id="conteudo">
  <article>
  ${p.demo ? landing(p) : `<header class="read head">
    <nav aria-label="${u.here}"><ol class="crumb"><li><a href="/">${u.home}</a></li><li aria-current="page">${esc(p.nav)}</li></ol></nav>
    <h1>${inline(p.h1)}</h1>
    <p class="lead">${inline(p.lead)}</p>
    <div class="cta-row">
      <a class="cta-btn cta-btn--yellow" href="${REGISTER}">${u.signup}${arrow()}</a>
      <a class="cta-btn cta-btn--ghost" href="/precos">${u.pricing}${arrow()}</a>
    </div>
  </header>

  <div class="read prose">
${p.blocks.map((b) => (b === GUIDES ? `<ul class="cards">${guideKeys.map((key) => `<li><a href="/${key}"><b>${esc(bySlug(key).nav)}</b><span>${esc(bySlug(key).card)}</span></a></li>`).join("")}</ul>` : block(b))).join("\n")}`}
<section aria-labelledby="${anchor(u.faq)}">
<h2 id="${anchor(u.faq)}">${u.faq}</h2>
${p.faq.map(({ q, a }) => `<details><summary>${inline(q)}<i></i></summary>${a.map(block).join("")}</details>`).join("\n")}
</section>
  </div>
  </article>

  <nav class="more" aria-labelledby="${anchor(u.more)}">
    <div class="wide">
      <h2 id="${anchor(u.more)}">${u.more}</h2>
      <ul class="cards">
${p.related.map((slug) => `        <li><a href="/${slug}"><b>${esc(bySlug(slug).nav)}</b><span>${esc(bySlug(slug).card)}</span></a></li>`).join("\n")}
      </ul>
    </div>
  </nav>

${p.demo ? c.cta.replace(/(class="cta-btn cta-btn--yellow" href="[^"]+">)[^<]+/, `$1${u.signup}`) : c.cta}
</main>

${c.footer}
</body>
</html>
`;
};

/* ---------- Documentação técnica (content/docs/*.md → /docs/<slug>) ---------- */
// Referências para integradores e para IAs: aceitam bloco de código (```lang), têm sumário e o botão
// "Copiar para IA", que copia a página inteira em Markdown com uma instrução de uso no topo.
const parseDoc = (file) => {
  const raw = read(`content/docs/${file}`);
  const [, front, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = Object.fromEntries(front.split("\n").map((l) => [l.slice(0, l.indexOf(": ")), l.slice(l.indexOf(": ") + 2).trim()]));
  // Blocos separados por linha em branco, sem quebrar um bloco de código que tenha linhas em branco.
  const blocks = [];
  let text = [];
  const flush = () => text.join("\n").split(/\n{2,}/).filter((b) => b.trim()).forEach((b) => blocks.push(b.trim()));
  const lines = body.trim().split("\n");
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].startsWith("```")) { text.push(lines[i]); continue; }
    flush(); text = [];
    const lang = lines[i].slice(3).trim();
    const code = [];
    while (++i < lines.length && !lines[i].startsWith("```")) code.push(lines[i]);
    blocks.push({ lang, code: code.join("\n") });
  }
  flush();
  const faqAt = blocks.indexOf(FAQ_HEADING);
  const faq = [];
  for (const b of blocks.slice(faqAt + 1)) {
    if (typeof b === "string" && b.startsWith("### ")) faq.push({ q: b.slice(4), a: [] });
    else faq.at(-1).a.push(b);
  }
  return { ...meta, updated: modified(`content/docs/${file}`, raw), slug: `docs/${file.replace(/\.md$/, "")}`, lead: blocks[0], blocks: blocks.slice(1, faqAt), faq, markdown: body.trim() };
};

const docBlock = (b) => {
  if (typeof b !== "string")
    return `<div class="code"><div class="code__bar"><span>${esc(b.lang || "texto")}</span><button type="button" class="code__copy" data-copy>Copiar</button></div><pre><code>${esc(b.code)}</code></pre></div>`;
  if (b.startsWith("### ")) return `<h3 id="${anchor(b.slice(4))}">${inline(b.slice(4))}</h3>`;
  return block(b);
};

const docMirror = (d) =>
  `# ${d.h1}\n\n> ${d.description}\n\nPágina: ${SITE}/${d.slug}\nMarkdown: ${SITE}/${d.slug}.md\nAtualizado em ${d.updated}.\n\n${absolute(d.markdown)}\n`;

// Texto que vai na área de transferência: a instrução diz à IA para não inventar o que a referência não cobre.
const aiPrompt = (d) =>
  `Abaixo está a ${d.h1.toLowerCase()} do Snapp Checkout, a fonte oficial (${SITE}/${d.slug}). ` +
  `Use-a para me ajudar a integrar. Baseie cada resposta só no que está escrito nela: se algo não estiver descrito, diga isso em vez de supor um comportamento. ` +
  `Nomes de campos e de eventos são literais e diferenciam maiúsculas de minúsculas.\n\n<referencia>\n${docMirror(d)}</referencia>\n`;

const docPage = (d) => {
  const url = `${SITE}/${d.slug}`;
  const toc = d.blocks.filter((b) => typeof b === "string" && b.startsWith("## ")).map((b) => b.slice(3));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["TechArticle", "FAQPage"],
        "@id": `${url}#webpage`,
        url,
        name: d.title,
        headline: d.h1,
        description: d.description,
        inLanguage: "pt-BR",
        datePublished: d.published,
        dateModified: d.updated,
        author: { "@id": `${SITE}/#organization` },
        image: { "@type": "ImageObject", url: OG, width: 1200, height: 630 },
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#software` },
        publisher: { "@id": `${SITE}/#organization` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: d.faq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: plain(a.join(" ")) },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: d.nav, item: url },
        ],
      },
    ],
  };
  // JSON com "<" escapado: o Markdown tem código e não pode fechar a tag <script> por acidente.
  const aiJson = JSON.stringify(aiPrompt(d)).replace(/</g, "\\u003c");

  return `<!doctype html>
<!-- Gerado por tools/build.mjs a partir de content/${d.slug}.md. Não edite este arquivo. -->
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(d.title)}</title>
<meta name="description" content="${esc(d.description)}">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
<meta name="theme-color" content="#050505">
<link rel="canonical" href="${url}">
<link rel="alternate" type="text/markdown" href="${url}.md">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Snapp Checkout">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(d.title)}">
<meta property="og:description" content="${esc(d.description)}">
<meta property="og:image" content="${OG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(d.title)}">
<meta name="twitter:description" content="${esc(d.description)}">
<meta name="twitter:image" content="${OG}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/outfit-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/pages.css">
<link rel="stylesheet" href="/v4/v3.css">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
<script src="/attribution.js" defer></script>
<script src="/v4/v3.js" defer></script>
<script src="/docs.js" defer></script>
</head>
<body>
${chrome.pt.header}

<main id="conteudo" class="doc">
  <div class="doc__head">
    <nav aria-label="Você está aqui"><ol class="crumb"><li><a href="/">Início</a></li><li aria-current="page">${esc(d.nav)}</li></ol></nav>
    <h1>${inline(d.h1)}</h1>
    <p class="lead">${inline(d.lead)}</p>
    <div class="doc__actions">
      <button type="button" class="ai-copy" data-ai-copy>Copiar para IA</button>
      <a class="doc__md" href="/${d.slug}.md">Ver em Markdown</a>
      <span class="doc__status" role="status" aria-live="polite"></span>
    </div>
    <p class="doc__hint">O botão copia a referência inteira com uma instrução para a IA. Cole no ChatGPT, no Claude ou no assistente do seu editor e peça a integração.</p>
  </div>

  <div class="doc__body">
    <details class="toc" data-toc>
      <summary>Nesta página</summary>
      <ol>
${toc.map((h) => `        <li><a href="#${anchor(h)}">${inline(h)}</a></li>`).join("\n")}
        <li><a href="#perguntas-frequentes">Perguntas frequentes</a></li>
      </ol>
    </details>

    <article class="prose">
${d.blocks.map(docBlock).join("\n")}
<h2 id="perguntas-frequentes">Perguntas frequentes</h2>
${d.faq.map(({ q, a }) => `<details><summary>${inline(q)}<i></i></summary>${a.map(docBlock).join("")}</details>`).join("\n")}
      <p class="doc__updated">Atualizado em ${d.updated}.</p>
    </article>
  </div>
</main>
<script type="application/json" id="ai-doc">${aiJson}</script>

${chrome.pt.footer}
</body>
</html>
`;
};

/* ---------- Markdown para IAs, sitemap e llms ---------- */
const absolute = (md) => md.replace(/\]\(\//g, `](${SITE}/`);
const guideList = (lang) => guideKeys.map((key) => (lang === "pt" ? pages : translated[lang]).find((x) => x.key === key)).map((g) => `- [${g.nav}](/${g.key}): ${g.card}`).join("\n");
const mirror = (p) => `# ${plain(p.h1)}\n\n> ${p.description}\n\n${UI[p.lang].page}: ${SITE}/${p.slug}\n\n${absolute(localizeMd(p.markdown.replace(GUIDES, () => guideList(p.lang)), p.lang))}\n`;

// Cada URL traduzida leva as versões nos outros idiomas (xhtml:link), além do hreflang no <head>.
const sitemap = (keys, docs) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[
  ...keys.flatMap((path) =>
    Object.keys(LANGS).map((lang) => {
      const alts = ROUTES[path];
      const links = [...Object.keys(LANGS).map((l) => [LANGS[l].html, alts[l]]), ["x-default", alts.en]]
        .map(([l, href]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${href}"/>`)
        .join("");
      return `  <url><loc>${SITE}${alts[lang]}</loc><lastmod>${LASTMOD[alts[lang]]}</lastmod>${links}</url>`;
    })
  ),
  ...docs.map((d) => `  <url><loc>${SITE}/${d.slug}</loc><lastmod>${d.updated}</lastmod></url>`),
  // /marca leva os PNGs das logos, para o Google Imagens achar cada arquivo.
  `  <url><loc>${SITE}/marca</loc><lastmod>${LASTMOD["/marca"]}</lastmod>${brandImages().map((src) => `<image:image><image:loc>${SITE}${src}</image:loc></image:image>`).join("")}</url>`,
].join("\n")}
</urlset>
`;

const brandImages = () => [...read("marca/index.html").matchAll(/<img src="(\/brand\/[\w.-]+\.png)"/g)].map((m) => m[1]);

const llms = (all, docs, translated) => `${read("content/_llms.md").trim()}

## Páginas

${all.map((p) => `- [${p.nav}](${SITE}/${p.slug}.md): ${p.card}`).join("\n")}

## English

- [Home](${SITE}/en): Snapp Checkout overview in English
${translated.en.map((p) => `- [${p.nav}](${SITE}/${p.slug}.md): ${p.card}`).join("\n")}

## Español

- [Inicio](${SITE}/es): Snapp Checkout en español
${translated.es.map((p) => `- [${p.nav}](${SITE}/${p.slug}.md): ${p.card}`).join("\n")}

## Documentação técnica

${docs.map((d) => `- [${d.nav}](${SITE}/${d.slug}.md): ${d.description}`).join("\n")}

## Produto

- [Página inicial](${SITE}/): visão geral do Snapp Checkout
- [Criar conta](${REGISTER}): cadastro do vendedor
- [Entrar no painel](${LOGIN}): painel do vendedor
- [Servidor MCP](https://mcp.snappcheckout.com/mcp): endereço para conectar o Snapp ao Claude e ao ChatGPT

## Marca

- [Logo em PNG](${SITE}/brand/snapp-logo.png): logo para fundo claro, com transparência
- [Logo branca em PNG](${SITE}/brand/snapp-logo-white.png): logo para fundo escuro, com transparência
- [Ícone em PNG](${SITE}/brand/snapp-icon-1024.png): ícone quadrado de 1024 px
- [Logo em SVG](${SITE}/brand/snapp-logo.svg): vetor da logo
- [Símbolo S preto em PNG](${SITE}/brand/snapp-s-black.png): o S sozinho, com transparência
- [Símbolo S branco em PNG](${SITE}/brand/snapp-s-white.png): o S sozinho para fundo escuro, com transparência
- [Todas as logos](${SITE}/marca): S e logotipo em preto, branco e uma cor só, em PNG e SVG

## Opcional

- [Conteúdo completo](${SITE}/llms-full.txt): todas as páginas em um arquivo só
- [Suporte](${SITE}/support): canais de atendimento
- [Termos de uso](${SITE}/terms-of-use)
- [Política de privacidade](${SITE}/privacy-policy)
- [Proteção de dados](${SITE}/data-protection)
- [Instagram](https://www.instagram.com/snappcheckout/)
`;

const llmsFull = (all, docs) =>
  `${read("content/_llms.md").trim()}\n\nContato: support@snappcheckout.com · Site: ${SITE}/ · Painel: ${REGISTER}\nAtualizado em ${Object.values(dates).map((x) => x.date).sort().at(-1)}.\n\n` +
  [...all.map(mirror), ...docs.map(docMirror)].map((md) => `---\n\n${md.replace(/^(#+) /gm, "#$1 ")}`).join("\n");

/* ---------- Conferência ---------- */
const check = (all, docs) => {
  const errors = [];
  const fail = (where, what) => errors.push(`${where}: ${what}`);
  const slugs = new Set([...all.map((p) => p.key), ...docs.map((d) => d.slug)]);
  const seen = new Map();

  for (const d of docs) {
    if (d.title.length > 62) fail(d.slug, `title com ${d.title.length} caracteres (máx. 62)`);
    if (d.description.length < 110 || d.description.length > 160) fail(d.slug, `description com ${d.description.length} caracteres (110 a 160)`);
    if (d.faq.length < 3) fail(d.slug, "menos de 3 perguntas frequentes");
    if (typeof d.lead !== "string" || d.lead.startsWith("#")) fail(d.slug, "falta o parágrafo de abertura antes do primeiro título");
    if (/[—–]/.test(d.title + d.h1 + d.markdown.match(/^#+ .*$/gm).join(""))) fail(d.slug, "travessão em título");
    if (COMPETITORS.test(d.markdown + d.title + d.description)) fail(d.slug, "cita concorrente");
    if (!all.some((p) => p.markdown.includes(`](/${d.slug})`))) fail(d.slug, "nenhuma página de recurso aponta para esta referência");
    for (const [, href] of d.markdown.matchAll(/\]\((\/[^)#]*)/g)) {
      if (!slugs.has(href.slice(1)) && !STATIC_PATHS.includes(href)) fail(d.slug, `link interno quebrado: ${href}`);
    }
  }

  for (const p of all) {
    if (p.title.length > 62) fail(p.slug, `title com ${p.title.length} caracteres (máx. 62)`);
    if (p.description.length < 110 || p.description.length > 160) fail(p.slug, `description com ${p.description.length} caracteres (110 a 160)`);
    for (const field of ["title", "description", "h1"]) {
      if (seen.has(`${p.lang}|${p[field]}`)) fail(p.slug, `${field} repetido de ${seen.get(`${p.lang}|${p[field]}`)}`);
      seen.set(`${p.lang}|${p[field]}`, p.slug);
    }
    if (p.faq.length < 3) fail(p.slug, "menos de 3 perguntas frequentes");
    if (p.faq.some((f) => !f.a.length)) fail(p.slug, "pergunta sem resposta");
    if (p.lead.startsWith("#")) fail(p.slug, "falta o parágrafo de abertura antes do primeiro título");
    if (/[—–]/.test(p.title + p.h1 + p.markdown.match(/^#+ .*$/gm).join(""))) fail(p.slug, "travessão em título");
    if (COMPETITORS.test(p.markdown + p.title + p.description)) fail(p.slug, "cita concorrente");
    for (const slug of p.related) if (!slugs.has(slug)) fail(p.slug, `related aponta para página inexistente: ${slug}`);
    if (p.lang !== "pt" && !/^[a-z0-9-]+$/.test(p.slug.split("/")[1] ?? "")) fail(p.slug, "falta slug: no front matter da tradução");
    for (const [, href] of p.markdown.matchAll(/\]\((\/[^)#]*)/g)) {
      if (!slugs.has(href.slice(1)) && !STATIC_PATHS.includes(href)) fail(p.slug, `link interno quebrado: ${href}`);
    }
  }

  // Home (escrita à mão): dados estruturados válidos, FAQ visível igual ao declarado e links para as páginas.
  const home = read("index.html");
  const ld = home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  let graph = [];
  try {
    graph = JSON.parse(ld[1])["@graph"];
  } catch (e) {
    fail("home", `JSON-LD inválido: ${e.message}`);
  }
  const declared = (graph.find((n) => [].concat(n["@type"]).includes("FAQPage"))?.mainEntity ?? []).map((q) => q.name);
  const visible = [...home.matchAll(/<summary>(.*?)<i><\/i><\/summary>/g)].map((m) => m[1]);
  if (declared.join("|") !== visible.join("|")) fail("home", "FAQ do JSON-LD diferente do FAQ visível");
  if (/aggregateRating|"review"/.test(ld?.[1] ?? "")) fail("home", "avaliação nos dados estruturados sem estar visível na página");
  if (COMPETITORS.test(home.replace(/<style[\s\S]*?<\/style>/g, ""))) fail("home", "cita concorrente");
  // Guia é ligado pelo índice /guias, não pela home.
  for (const { slug } of all.filter((p) => p.lang === "pt" && !guideKeys.includes(p.key))) if (!home.includes(`href="/${slug}"`)) fail("home", `sem link para /${slug}`);

  if (errors.length) {
    console.error(errors.map((e) => `✗ ${e}`).join("\n"));
    process.exit(1);
  }
};

/* ---------- Execução ---------- */
const ORDER = ["link-de-pagamento", "checkout-para-infoprodutos", "checkout-stripe", "checkout-paypal", "formas-de-pagamento", "vender-no-exterior", "checkout-que-converte", "upsell-e-order-bump", "area-de-membros", "integracoes", "checkout-com-ia", "precos"];
const sortPages = (list) => list.sort((a, b) => (ORDER.indexOf(a.key) + 1 || 99) - (ORDER.indexOf(b.key) + 1 || 99));
const pages = sortPages(files.map((f) => parse(f)));
const translated = Object.fromEntries(OTHER.map((lang) => [lang, sortPages(files.map((f) => parse(f, lang)))]));
for (const p of pages) ROUTES[`/${p.key}`] = { pt: `/${p.key}`, ...Object.fromEntries(OTHER.map((l) => [l, `/${translated[l].find((x) => x.key === p.key).slug}`])) };
const alts = (p) => ROUTES[`/${p.key}`];
const h2s = (p) => p.blocks.filter((b) => b.startsWith("## ")).map((b) => anchor(b.slice(3)));
for (const p of pages)
  ANCHORS[`/${p.key}`] = Object.fromEntries(OTHER.map((l) => {
    const t = h2s(translated[l].find((x) => x.key === p.key));
    if (t.length !== h2s(p).length) throw new Error(`content/${l}/${p.key}.md: ${t.length} títulos ## e o PT tem ${h2s(p).length}`);
    return [l, Object.fromEntries(h2s(p).map((id, i) => [id, t[i]]))];
  }));

const docs = readdirSync(join(ROOT, "content/docs")).filter((f) => f.endsWith(".md")).map(parseDoc);

check([...pages, ...Object.values(translated).flat()], docs);
const STATIC_FILES = STATIC_PATHS.filter((p) => p !== "/").map((p) => `${p.slice(1)}/index.html`);
for (const file of STATIC_FILES) syncStatic(file);

// A home é escrita à mão: o dateModified dela sai do hash do próprio HTML (sem a data e sem os ?v= dos assets).
const homeSource = read("index.html").replace(HOME_DATE_RE, "").replace(/\?v=[0-9a-f]+/g, "");
const HOME_DATE = { pt: modified("index.html", homeSource) };
for (const lang of OTHER) HOME_DATE[lang] = modified(`home:${lang}`, homeSource + read(`content/i18n/${lang}.json`));
write("index.html", read("index.html").replace(HOME_DATE_RE, `"dateModified": "${HOME_DATE.pt}"`));

// Home, suporte e v3.js traduzidos pelo dicionário. Falha antes de gravar se faltar tradução ou se uma tag mudar.
const out = {};
for (const lang of OTHER) {
  const dict = JSON.parse(read(`content/i18n/${lang}.json`));
  const ctx = context(dict, lang, LANGS[lang].html, localizeUrl(lang));
  out[lang] = {
    home: translateHtml(emptySwitch(read("index.html")), ctx).replace(HOME_DATE_RE, `"dateModified": "${HOME_DATE[lang]}"`),
    support: translateHtml(emptySwitch(read("support/index.html")), ctx),
    js: translateJs(read("v4/v3.js"), ctx),
  };
  const problems = [
    ...[...ctx.missing].map((k) => `✗ content/i18n/${lang}.json: falta a tradução de ${JSON.stringify(k)}`),
    ...[...ctx.broken].map((k) => `✗ content/i18n/${lang}.json: a tradução de ${JSON.stringify(k)} não tem as mesmas tags`),
  ];
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  const unused = Object.keys(dict).filter((k) => !ctx.used.has(k));
  if (unused.length) console.warn(`! content/i18n/${lang}.json: ${unused.length} tradução(ões) sem uso, pode apagar: ${unused.map((k) => JSON.stringify(k)).join(", ")}`);
  chrome[lang] = chromeOf(out[lang].home);
}

for (const p of [...pages, ...Object.values(translated).flat()]) {
  write(`${p.slug}/index.html`, finalize(page(p, p.lang === "pt" ? pages : translated[p.lang]), p.lang, alts(p)));
  write(`${p.slug}.md`, mirror(p));
}
for (const d of docs) {
  write(`${d.slug}/index.html`, finalize(docPage(d), "pt", { ...ALL_HOMES, pt: `/${d.slug}` }, false));
  write(`${d.slug}.md`, docMirror(d));
}
// support é noindex: tem as versões no seletor, mas sem hreflang. Termos, privacidade e proteção de dados só existem em PT.
for (const file of STATIC_FILES) {
  const path = `/${dirname(file)}`;
  write(file, finalize(read(file), "pt", ROUTES[path] ?? { ...ALL_HOMES, pt: path }, false));
}
write("index.html", finalize(read("index.html"), "pt", ALL_HOMES));
const TRANSLATED_FILES = [];
for (const lang of OTHER) {
  const support = `${LANGS[lang].support.slice(1)}/index.html`;
  write(`${lang}/index.html`, finalize(out[lang].home, lang, ALL_HOMES));
  write(support, finalize(out[lang].support, lang, ROUTES["/support"], false));
  write(`v4/v3.${lang}.js`, out[lang].js);
  TRANSLATED_FILES.push(`${lang}/index.html`, support);
}
// Data da /marca: só o conteúdo dela conta, sem o header/footer copiados da home e sem os ?v= dos assets.
const marcaSource = read("marca/index.html").replace(/<!-- chrome:(\w+) -->[\s\S]*?<!-- \/chrome:\1 -->/g, "").replace(/\?v=[0-9a-f]+/g, "");
const LASTMOD = { "/": HOME_DATE.pt, "/marca": modified("marca/index.html", marcaSource), ...Object.fromEntries(OTHER.map((l) => [`/${l}`, HOME_DATE[l]])) };
for (const p of [...pages, ...Object.values(translated).flat()]) LASTMOD[`/${p.slug}`] = p.updated;
write("sitemap.xml", sitemap(["/", ...pages.map((p) => `/${p.key}`)], docs));
write("llms.txt", llms(pages, docs, translated));
write("llms-full.txt", llmsFull(pages, docs));
write(DATES_FILE, `${JSON.stringify(dates, null, 2)}\n`);

// Versão dos CSS/JS locais: ?v=<hash do conteúdo> em todo HTML (home inclusive), para o vercel.json cachear esses
// arquivos por 1 ano. Por isso rode o build também depois de mexer em qualquer .css/.js do site.
const hashes = new Map();
const version = (path) => {
  if (!hashes.has(path)) hashes.set(path, createHash("sha256").update(readFileSync(join(ROOT, path))).digest("hex").slice(0, 10));
  return hashes.get(path);
};
for (const file of ["index.html", ...[...pages, ...Object.values(translated).flat(), ...docs].map((p) => `${p.slug}/index.html`), ...STATIC_FILES, ...TRANSLATED_FILES])
  write(file, read(file).replace(/((?:href|src)=")(\/[\w/.-]+\.(?:css|js))(?:\?v=\w+)?"/g, (_, attr, path) => `${attr}${path}?v=${version(path.slice(1))}"`));
console.log(`✓ ${pages.length} páginas × ${Object.keys(LANGS).length} idiomas, ${docs.length} referência(s), home e suporte em ${OTHER.join("/")}, sitemap.xml, llms.txt e llms-full.txt (${UPDATED})`);

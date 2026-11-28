// Tradução das páginas escritas à mão (home, suporte) e dos textos dos scripts do site.
// Cada trecho de texto em PT é a chave de content/i18n/<lang>.json e o valor é a tradução. O build falha
// se faltar a tradução de algum trecho, então texto novo na home nunca vai para o ar em português no /en ou /es.
//
// Um "trecho" é o texto de um elemento junto das tags inline que ficam no meio dele
// ("Venda <span class="accent">globalmente</span> com"), para a tradução poder reordenar as palavras.
// A tradução precisa manter exatamente as mesmas tags (o build confere).

const INLINE = new Set(["a", "b", "strong", "em", "i", "span", "small", "br", "code", "sup", "sub", "mark", "s", "u", "abbr", "time"]);
const VOID = new Set(["br", "img", "input", "meta", "link", "source", "hr", "wbr", "use", "path", "circle", "rect"]);
const ATTRS = ["alt", "aria-label", "title", "placeholder"];
const META = /^(description|keywords|og:title|og:description|og:image:alt|twitter:title|twitter:description|twitter:image:alt|apple-mobile-web-app-title)$/;
const TOKEN = /<!--[\s\S]*?-->|<![^>]*>|<(\/?)([a-zA-Z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|[^<]+/g;
const LETTER = /\p{L}/u;
const PT_MARK = /[ãõçáàâéêíóôúÃÕÇÁÀÂÉÊÍÓÔÚ]/;

export const norm = (s) => s.replace(/\s+/g, " ").trim();
const tagsOf = (s) => (s.match(/<[^>]+>/g) ?? []).sort().join("");

// Traduz um texto. Guarda o que faltou em ctx.missing e marca o que foi usado em ctx.used.
const lookup = (ctx, key) => {
  ctx.used.add(key);
  if (Object.hasOwn(ctx.dict, key)) return ctx.dict[key];
  ctx.missing.add(key);
  return key;
};

/* ---------- HTML ---------- */
const tokenize = (html) => {
  const out = [];
  for (const m of html.matchAll(TOKEN)) {
    const t = { raw: m[0], start: m.index, end: m.index + m[0].length };
    if (m[0].startsWith("<!")) t.type = "comment";
    else if (m[2]) Object.assign(t, { type: m[1] ? "close" : "open", name: m[2].toLowerCase(), attrs: m[3] });
    else t.type = "text";
    out.push(t);
  }
  return out;
};

// Divide uma sequência de texto + tags inline em trechos: a tag sem par fecha um trecho, e um trecho que
// é só um elemento envolvendo outros (sem texto solto no nível de cima) desce para os filhos.
const pieces = (tokens) => {
  const pair = new Map();
  const stack = [];
  tokens.forEach((t, i) => {
    if (t.type === "open" && !VOID.has(t.name) && !t.attrs.trim().endsWith("/")) stack.push(i);
    else if (t.type === "close") {
      const j = stack.findLastIndex((k) => tokens[k].name === t.name);
      if (j !== -1) { pair.set(stack[j], i); pair.set(i, stack[j]); stack.splice(j); }
    }
  });
  const isBreak = (t, i) => (t.type === "open" || t.type === "close") && !VOID.has(t.name) && !pair.has(i);
  const runs = [];
  let cur = [];
  tokens.forEach((t, i) => (isBreak(t, i) ? (runs.push(cur), (cur = [])) : cur.push(i)));
  runs.push(cur);

  const result = [];
  const visit = (idx) => {
    while (idx.length && (tokens[idx[0]].type === "text" ? !tokens[idx[0]].raw.trim() : tokens[idx[0]].name === "br")) idx = idx.slice(1);
    while (idx.length && (tokens[idx.at(-1)].type === "text" ? !tokens[idx.at(-1)].raw.trim() : tokens[idx.at(-1)].name === "br")) idx = idx.slice(0, -1);
    if (!idx.length) return;
    // Texto solto no nível de cima: o trecho inteiro é uma chave só.
    let depth = 0, loose = false;
    for (const i of idx) {
      const t = tokens[i];
      if (t.type === "open" && pair.has(i)) depth++;
      else if (t.type === "close" && pair.has(i)) depth--;
      else if (t.type === "text" && depth === 0 && t.raw.trim()) loose = true;
    }
    if (loose) return result.push(idx);
    // Só elementos: desce para dentro de cada um.
    for (let k = 0; k < idx.length; k++) {
      const i = idx[k];
      if (tokens[i].type !== "open" || !pair.has(i)) continue;
      const end = idx.indexOf(pair.get(i));
      visit(idx.slice(k + 1, end));
      k = end;
    }
  };
  runs.forEach(visit);
  return result.map((idx) => ({ start: tokens[idx[0]].start, end: tokens[idx.at(-1)].end }));
};

// Atributos de texto (alt, aria-label...) e <meta content> de SEO dentro de uma tag.
const translateTag = (ctx, t) => {
  let raw = t.raw;
  for (const a of ATTRS) {
    raw = raw.replace(new RegExp(`(\\s${a}=")([^"]*)"`), (m, pre, v) => (LETTER.test(v) ? `${pre}${lookup(ctx, norm(v))}"` : m));
  }
  if (t.name === "meta") {
    const key = raw.match(/\s(?:name|property)="([^"]+)"/)?.[1];
    if (key && META.test(key)) raw = raw.replace(/(\scontent=")([^"]*)"/, (m, pre, v) => `${pre}${lookup(ctx, norm(v))}"`);
  }
  return raw;
};

export const translateHtml = (html, ctx) => {
  const tokens = tokenize(html);
  const edits = [];
  let run = [];
  const flush = () => {
    for (const p of pieces(run)) {
      const text = html.slice(p.start, p.end);
      if (LETTER.test(text.replace(/<[^>]+>/g, ""))) edits.push({ ...p, text: lookup(ctx, norm(text)), key: norm(text) });
    }
    run = [];
  };
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.type === "open" || t.type === "close") {
      const raw = translateTag(ctx, t);
      if (raw !== t.raw) edits.push({ start: t.start, end: t.end, text: raw });
    }
    if (t.type === "open" && (t.name === "script" || t.name === "style" || t.name === "svg")) {
      flush();
      const close = tokens.findIndex((u, k) => k > i && u.type === "close" && u.name === t.name);
      if (t.name === "script" && !/\ssrc=/.test(t.attrs)) {
        const body = html.slice(t.end, tokens[close].start);
        const out = /application\/ld\+json/.test(t.attrs) ? translateJsonLd(body, ctx) : translateJs(body, ctx);
        if (out !== body) edits.push({ start: t.end, end: tokens[close].start, text: out });
      }
      i = close;
      continue;
    }
    if (t.type === "text" || ((t.type === "open" || t.type === "close") && INLINE.has(t.name))) run.push(t);
    else flush();
  }
  flush();
  for (const e of edits) if (e.key && tagsOf(e.key) !== tagsOf(e.text)) ctx.broken.add(e.key);
  return edits.sort((a, b) => b.start - a.start).reduce((s, e) => s.slice(0, e.start) + e.text + s.slice(e.end), html);
};

/* ---------- JavaScript: só os textos entre aspas que estão no dicionário ---------- */
// Lexer mínimo: pula comentários e devolve cada string literal. Texto com acento de PT fora do
// dicionário conta como faltando; o resto (seletores, classes, URLs) fica como está.
export const translateJs = (src, ctx) => {
  let out = "", i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === "/" && src[i + 1] === "/") { const j = src.indexOf("\n", i); const e = j === -1 ? src.length : j; out += src.slice(i, e); i = e; continue; }
    if (c === "/" && src[i + 1] === "*") { const e = src.indexOf("*/", i + 2) + 2; out += src.slice(i, e); i = e; continue; }
    if (c === '"' || c === "'" || c === "`") {
      let j = i + 1;
      while (j < src.length && src[j] !== c) j += src[j] === "\\" ? 2 : 1;
      const body = src.slice(i + 1, j);
      // "js:<texto>" vence a chave comum quando a mesma palavra muda de sentido no script ("Preço" do card × do menu)
      const key = Object.hasOwn(ctx.dict, `js:${body}`) ? `js:${body}` : body;
      if (Object.hasOwn(ctx.dict, key)) { ctx.used.add(key); out += c + ctx.dict[key] + c; }
      else { if (PT_MARK.test(body)) ctx.missing.add(body); out += src.slice(i, j + 1); }
      i = j + 1;
      continue;
    }
    out += c;
    i++;
  }
  return out;
};

/* ---------- JSON-LD: textos traduzidos, URLs das páginas trocadas para as do idioma ---------- */
const NO_TEXT = /^@|^(url|item|logo|image|sameAs|email|telephone|priceCurrency|price|inLanguage|contentUrl|contactType|dateModified|datePublished|applicationCategory|operatingSystem)$/;
const translateJsonLd = (body, ctx) => {
  // Organização, site, produto e logo são a mesma entidade em todo idioma: @id e url deles não mudam.
  const ENTITY = /#(organization|website|software|logo)$/;
  const walk = (v, key, entity) => {
    if (Array.isArray(v)) return v.map((x) => walk(x, key));
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x, k, ENTITY.test(v["@id"] ?? ""))]));
    if (typeof v !== "string") return v;
    if (key === "inLanguage") return ctx.htmlLang;
    if (/^(url|item|@id)$/.test(key)) return entity || ENTITY.test(v) ? v : ctx.url(v);
    if (NO_TEXT.test(key) || !LETTER.test(v) || /^https?:/.test(v)) return v;
    if (!v.includes(" ") && !Object.hasOwn(ctx.dict, v)) return v; // nome próprio de uma palavra (Stripe, Pix)
    return lookup(ctx, v);
  };
  const lead = body.match(/^\s*/)[0];
  return lead + JSON.stringify(walk(JSON.parse(body)), null, 1) + "\n";
};

export const context = (dict, lang, htmlLang, url) => ({ dict, lang, htmlLang, url, used: new Set(), missing: new Set(), broken: new Set() });

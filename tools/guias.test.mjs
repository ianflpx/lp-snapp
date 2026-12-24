// Monta o site como ele estará em cada data de publicação: um guia que quebre o build precisa falhar aqui,
// antes de ir para o ar, e não na terça-feira da publicação.
import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const front = (file, field) => readFileSync(join(root, "content", file), "utf8").match(new RegExp(`^${field}: (.+)$`, "m"))?.[1];
const scheduled = readdirSync(join(root, "content"))
  .filter((file) => file.endsWith(".md") && front(file, "publishAt"))
  .map((file) => ({ key: file.slice(0, -3), date: front(file, "publishAt"), en: front(`en/${file}`, "slug"), es: front(`es/${file}`, "slug") }));
const guides = scheduled.filter((page) => page.key !== "guias");
const dates = [...new Set(scheduled.map((page) => page.date))].sort();
const eve = new Date(Date.parse(dates[0]) - 86_400_000).toISOString().slice(0, 10);

for (const date of [eve, ...dates]) {
  test(`o site monta em ${date} só com os guias já publicados`, () => {
    const dir = mkdtempSync(join(tmpdir(), "lp-"));
    try {
      const skip = new Set([".git", "images", "fonts", "public", ...scheduled.map((page) => page.key)]);
      cpSync(root, dir, { recursive: true, filter: (src) => !skip.has(relative(root, src).split(sep)[0]) });
      execFileSync(process.execPath, ["tools/build.mjs"], { cwd: dir, env: { ...process.env, LP_DATE: date }, stdio: "pipe" });
      const read = (path) => readFileSync(join(dir, path), "utf8");
      const [sitemap, llms, home] = ["sitemap.xml", "llms.txt", "index.html"].map(read);
      const indexLive = date >= front("guias.md", "publishAt");
      assert.equal(home.includes('href="/guias"'), indexLive);
      for (const page of scheduled) {
        const live = page.date <= date;
        for (const path of [page.key, `en/${page.en}`, `es/${page.es}`]) {
          assert.equal(sitemap.includes(`<loc>https://www.snappcheckout.com/${path}</loc>`), live, path);
          assert.equal(llms.includes(`/${path}.md)`), live, path);
          if (live) assert(existsSync(join(dir, path, "index.html")), path);
        }
      }
      if (!indexLive) return;
      const order = guides.filter((page) => page.date <= date).sort((a, b) => b.date.localeCompare(a.date));
      for (const [path, slug] of [["guias", (p) => p.key], ["en/guides", (p) => `en/${p.en}`], ["es/guias", (p) => `es/${p.es}`]]) {
        const list = read(`${path}/index.html`).split('<ul class="cards">')[1].split("</ul>")[0];
        assert.deepEqual([...list.matchAll(/href="\/([^"]+)"/g)].map((m) => m[1]), order.map(slug), path);
        assert(!read(`${path}.md`).includes("{{"), path);
      }
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
}

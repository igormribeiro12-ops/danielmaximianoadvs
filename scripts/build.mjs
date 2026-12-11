/**
 * Monta o site para publicação. Rode com: npm run montar
 *
 * 1. Compila src/main.ts (menu do celular) em dist/main.js.
 * 2. Gera o HTML de todas as seções (src/page.ts) e grava dentro do <body> do index.html.
 * 3. Gera o CSS final com o Tailwind (src/styles.css) e grava dentro do <head> do index.html.
 * 4. Atualiza o número de versão do dist/main.js no index.html (o navegador baixa o novo).
 * 5. Gera as páginas internas (sobre/, contato/, termos-de-uso/, politica-de-privacidade/),
 *    as versões em Markdown (index.md de cada página), o llms.txt e o dados/escritorio.json,
 *    todos a partir de src/site.ts.
 * 6. Se algo mudou, gera o sitemap.xml com a data de hoje.
 *
 * No index.html, só altera o que está entre os marcadores <!-- build:... -->.
 *
 * As ferramentas (esbuild e Tailwind) ficam em scripts/package.json, e não no
 * package.json principal: assim a Hostinger e a Vercel não precisam instalá-las
 * (o site já vai pronto). Na primeira vez, este script as instala sozinho.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const tools = dirname(fileURLToPath(import.meta.url));
const root = join(tools, "..");
const file = (name) => join(root, name);
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

// 0. Instala as ferramentas na primeira vez
if (!existsSync(join(tools, "node_modules/esbuild")) || !existsSync(join(tools, "node_modules/.bin/tailwindcss"))) {
  console.log("Instalando as ferramentas em scripts/node_modules (só na primeira vez)...");
  execFileSync(npm, ["ci", "--no-audit", "--no-fund"], { cwd: tools, stdio: "inherit", shell: process.platform === "win32" });
}
const { build } = await import("esbuild");

// 1. Script do navegador
await build({
  entryPoints: [file("src/main.ts")],
  outfile: file("dist/main.js"),
  bundle: true,
  format: "iife",
  target: "es2020",
  minify: true,
  logLevel: "warning",
});

// 2. HTML da página e das páginas internas
const pageBundle = await build({
  entryPoints: [file("src/site.ts")],
  bundle: true,
  format: "esm",
  platform: "neutral",
  write: false,
  logLevel: "warning",
});
const site = await import(`data:text/javascript;base64,${Buffer.from(pageBundle.outputFiles[0].text).toString("base64")}`);
const pageHtml = site.renderPage();

// 3. CSS do Tailwind
// A entrada fica temporariamente em scripts/, para o `@import "tailwindcss"` achar o
// Tailwind em scripts/node_modules; as classes são lidas dos arquivos .ts de src/.
const tailwind = join(tools, `node_modules/.bin/tailwindcss${process.platform === "win32" ? ".cmd" : ""}`);
const tailwindInput = join(tools, ".entrada-tailwind.css");
writeFileSync(tailwindInput, `@import "tailwindcss" source(none);\n@source "../src/**/*.ts";\n${readFileSync(file("src/styles.css"), "utf8")}`);
let css;
try {
  css = execFileSync(tailwind, ["--input", tailwindInput, "--minify"], {
    cwd: tools,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
    shell: process.platform === "win32",
  }).trim();
} finally {
  rmSync(tailwindInput, { force: true });
}
if (!css.includes(".hidden{") || !css.includes("--color-gold")) {
  throw new Error("O CSS gerado pelo Tailwind parece incompleto. Nada foi alterado.");
}

// 4. Grava no index.html
function replaceBetween(html, name, content) {
  const start = `<!-- build:${name} -->`;
  const end = `<!-- /build:${name} -->`;
  const from = html.indexOf(start);
  const to = html.indexOf(end);
  if (from === -1 || to === -1 || to < from) {
    throw new Error(`Marcadores ${start} ... ${end} não encontrados no index.html. Nada foi alterado.`);
  }
  return html.slice(0, from + start.length) + "\n" + content + "\n" + html.slice(to);
}

const scriptVersion = createHash("sha256").update(readFileSync(file("dist/main.js"))).digest("hex").slice(0, 8);
const script = `dist/main.js?v=${scriptVersion}`;
const oldIndex = readFileSync(file("index.html"), "utf8");
let index = replaceBetween(oldIndex, "estilos", `<style>${css}</style>`);
index = replaceBetween(index, "conteudo", pageHtml);
index = index.replace(/dist\/main\.js(\?v=[\w-]*)?"/, () => `${script}"`);

// 5. Arquivos gerados: grava só o que mudou
const outputs = new Map([
  ["index.html", index],
  ["index.md", site.renderHomeMarkdown()],
  ["llms.txt", site.renderLlmsTxt()],
  ["dados/escritorio.json", site.renderFirmJson()],
]);
for (const page of site.subpages) {
  outputs.set(`${page.path}index.html`, site.renderSubpage(page, css, script));
  outputs.set(`${page.path}index.md`, page.markdown());
}

const changed = [];
for (const [name, content] of outputs) {
  const target = file(name);
  if (existsSync(target) && readFileSync(target, "utf8") === content) continue;
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
  changed.push(name);
}

// 6. sitemap.xml com todas as páginas (data local, AAAA-MM-DD, só muda quando algo mudou)
const oldSitemap = existsSync(file("sitemap.xml")) ? readFileSync(file("sitemap.xml"), "utf8") : "";
const lastmod = changed.length ? new Date().toLocaleDateString("sv-SE") : (oldSitemap.match(/<lastmod>([^<]*)<\/lastmod>/)?.[1] ?? new Date().toLocaleDateString("sv-SE"));
const sitemap = site.renderSitemap(lastmod);
if (sitemap !== oldSitemap) {
  writeFileSync(file("sitemap.xml"), sitemap);
  changed.push("sitemap.xml");
}

if (changed.length === 0) {
  console.log("Tudo já estava atualizado.");
} else {
  console.log(`Atualizados: ${changed.join(", ")} (conteúdo ${Math.round(pageHtml.length / 1024)} KB, CSS ${Math.round(css.length / 1024)} KB).`);
}

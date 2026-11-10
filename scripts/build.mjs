/**
 * Monta o site para publicação. Rode com: npm run montar
 *
 * 1. Compila src/main.ts (menu do celular) em dist/main.js.
 * 2. Gera o HTML de todas as seções (src/page.ts) e grava dentro do <body> do index.html.
 * 3. Gera o CSS final com o Tailwind (src/styles.css) e grava dentro do <head> do index.html.
 * 4. Atualiza o número de versão do dist/main.js no index.html (o navegador baixa o novo).
 * 5. Se o index.html mudou, atualiza a data no sitemap.xml.
 *
 * Só altera o que está entre os marcadores <!-- build:... --> do index.html.
 *
 * As ferramentas (esbuild e Tailwind) ficam em scripts/package.json, e não no
 * package.json principal: assim a Hostinger e a Vercel não precisam instalá-las
 * (o site já vai pronto). Na primeira vez, este script as instala sozinho.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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

// 2. HTML da página
const pageBundle = await build({
  entryPoints: [file("src/page.ts")],
  bundle: true,
  format: "esm",
  platform: "neutral",
  write: false,
  logLevel: "warning",
});
const pageModule = await import(`data:text/javascript;base64,${Buffer.from(pageBundle.outputFiles[0].text).toString("base64")}`);
const pageHtml = pageModule.renderPage();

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
const oldIndex = readFileSync(file("index.html"), "utf8");
let index = replaceBetween(oldIndex, "estilos", `<style>${css}</style>`);
index = replaceBetween(index, "conteudo", pageHtml);
index = index.replace(/dist\/main\.js(\?v=[\w-]*)?"/, () => `dist/main.js?v=${scriptVersion}"`);

if (index === oldIndex) {
  console.log("index.html já estava atualizado.");
} else {
  writeFileSync(file("index.html"), index);
  // 5. Data da última alteração no sitemap.xml (data local, AAAA-MM-DD)
  const today = new Date().toLocaleDateString("sv-SE");
  const sitemap = readFileSync(file("sitemap.xml"), "utf8");
  writeFileSync(file("sitemap.xml"), sitemap.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${today}</lastmod>`));
  console.log(`index.html atualizado (conteúdo ${Math.round(pageHtml.length / 1024)} KB, CSS ${Math.round(css.length / 1024)} KB). sitemap.xml: ${today}.`);
}

// Monta o site: páginas (conteudo/*.mjs) + molde (partes/) + CSS e JS (esbuild) → docs/ (GitHub Pages).
// Uso: node construir.mjs [--ver]   (--ver abre um servidor em http://localhost:4173)
import { build } from "esbuild";
import { createHash } from "node:crypto";
import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { pagina, SITE_URL } from "./partes/molde.mjs";

const RAIZ = path.dirname(fileURLToPath(import.meta.url));
const SAIDA = path.join(RAIZ, "docs");
const em = (...p) => path.join(RAIZ, ...p);

await rm(SAIDA, { recursive: true, force: true });
await mkdir(path.join(SAIDA, "fontes"), { recursive: true });

// Fontes na própria página: nenhum pedido vai para fora do site.
for (const [pacote, arq] of [
  ["red-hat-display", "red-hat-display-latin-wght-normal.woff2"],
  ["red-hat-text", "red-hat-text-latin-wght-normal.woff2"],
]) await cp(em("node_modules/@fontsource-variable", pacote, "files", arq), path.join(SAIDA, "fontes", arq));
await cp(em("publico"), SAIDA, { recursive: true });

const comum = { bundle: true, minify: true, write: false, legalComments: "none", target: ["es2022", "chrome111", "safari16.4", "firefox115"] };
const css = (await build({ ...comum, entryPoints: [em("estilo/site.css")], external: ["*.woff2", "*.webp", "*.svg"] })).outputFiles[0].text;
const js = await build({ ...comum, entryPoints: [em("codigo/site.js")], format: "esm", splitting: true, outdir: path.join(SAIDA, "js"), entryNames: "[name]-[hash]", chunkNames: "[name]-[hash]" });
await mkdir(path.join(SAIDA, "js"), { recursive: true });
for (const f of js.outputFiles) await writeFile(f.path, f.contents);
const jsEntrada = path.basename(js.outputFiles.find((f) => /site-[A-Z0-9]+\.js$/i.test(f.path)).path);
const nomeCss = `site-${createHash("sha256").update(css).digest("hex").slice(0, 8)}.css`;
await writeFile(path.join(SAIDA, nomeCss), css);

const paginas = [];
for (const arq of (await readdir(em("conteudo"))).filter((f) => f.endsWith(".mjs")).sort()) {
  const m = await import(pathToFileURL(em("conteudo", arq)).href);
  paginas.push(...(Array.isArray(m.default) ? m.default : [m.default]));
}
for (const p of paginas) {
  // Endereços relativos: o site funciona em qualquer domínio ou pasta. A 404 é servida em qualquer
  // profundidade, então usa o endereço completo.
  const fundo = p.rota === "404" ? 0 : p.rota.split("/").filter(Boolean).length;
  const base = p.rota === "404" ? new URL(SITE_URL).pathname : fundo ? "../".repeat(fundo) : "./";
  const html = pagina(p, { base, css: nomeCss, js: jsEntrada }).replace(/\n\s+/g, "\n");
  const destino = p.rota === "404" ? path.join(SAIDA, "404.html") : path.join(SAIDA, p.rota, "index.html");
  await mkdir(path.dirname(destino), { recursive: true });
  await writeFile(destino, html);
}

const noMapa = paginas.filter((p) => p.rota !== "404" && !p.semIndice);
await writeFile(path.join(SAIDA, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${noMapa.map((p) => `<url><loc>${SITE_URL}${p.rota ? `${p.rota}/` : ""}</loc></url>`).join("\n")}\n</urlset>\n`);
await writeFile(path.join(SAIDA, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}sitemap.xml\n`);
await writeFile(path.join(SAIDA, ".nojekyll"), "");
console.log(`${paginas.length} páginas | css ${(css.length / 1024).toFixed(0)} kB | js ${js.outputFiles.map((f) => `${path.basename(f.path)} ${(f.contents.length / 1024).toFixed(0)} kB`).join(", ")}`);

if (process.argv.includes("--ver")) {
  const TIPOS = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json" };
  const pasta = new URL(SITE_URL).pathname; // o mesmo caminho do GitHub Pages
  http.createServer(async (req, res) => {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (!p.startsWith(pasta)) { res.writeHead(302, { Location: pasta }); return res.end(); }
    p = p.slice(pasta.length - 1);
    const alvo = path.join(SAIDA, p.endsWith("/") ? `${p}index.html` : p);
    if (!alvo.startsWith(SAIDA)) { res.writeHead(403); return res.end(); }
    try { const c = await readFile(alvo); res.writeHead(200, { "Content-Type": TIPOS[path.extname(alvo)] ?? "application/octet-stream" }); res.end(c); }
    catch { res.writeHead(404, { "Content-Type": TIPOS[".html"] }); res.end(await readFile(path.join(SAIDA, "404.html")).catch(() => "404")); }
  }).listen(4173, "0.0.0.0", () => console.log(`http://localhost:4173${pasta}`));
}

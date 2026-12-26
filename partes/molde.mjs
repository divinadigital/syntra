// Molde de todas as páginas: cabeçalho, rodapé, dados para busca e a chamada final.
import { ico } from "./icones.mjs";

export const SITE_URL = "https://divinadigital.github.io/syntra/";
export const FONE = "5548996225170";
export const FONE_TEXTO = "(48) 99622-5170";
/** Entrada de quem já é cliente: a tela de login do sistema. */
export const ENTRAR = "https://app.syntrabrasil.tech/login";
export const zap = (texto) => `https://wa.me/${FONE}?text=${encodeURIComponent(texto)}`;
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

const MENU = [
  ["plataforma", "Plataforma"],
  ["para-quem", "Para quem é"],
  ["gestao", "Gestão"],
  ["seguranca", "Segurança"],
  ["implantacao", "Implantação"],
  ["planos", "Planos"],
];
const RODAPE = [
  ["O sistema", [["plataforma", "Plataforma"], ["gestao", "Gestão"], ["integracoes", "Integrações"], ["seguranca", "Segurança e LGPD"]]],
  ["Para quem é", [["para-quem/consultorios", "Consultórios"], ["para-quem/exames-de-imagem", "Imagem e endoscopia"], ["para-quem/estetica", "Estética"], ["para-quem/hospital-dia", "Hospital-dia"]]],
  ["Contratar", [["planos", "Planos"], ["implantacao", "Implantação e migração"], ["demonstracao", "Pedir demonstração"]]],
  ["Antes de decidir", [["como-escolher", "Como escolher um sistema"], ["perguntas", "Perguntas frequentes"], ["privacidade", "Privacidade"]]],
];

/** O símbolo: cinco nós ligados. `vivo` deixa o pulso correr pelas ligações. */
export const simbolo = (cls = "", vivo = false) => `<svg class="simbolo ${cls}" viewBox="0 0 48 48" aria-hidden="true">
<g class="s-fios" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M24 24 13 13"/><path d="M24 24 36 15"/><path d="M24 24 14 36"/><path d="M24 24 35 35"/></g>
${vivo ? `<g class="s-pulso" fill="none" stroke-width="2.6" stroke-linecap="round"><path d="M13 13 24 24"/><path d="M24 24 36 15"/><path d="M14 36 24 24"/><path d="M24 24 35 35"/></g>` : ""}
<g class="s-nos" fill="currentColor"><circle cx="24" cy="24" r="5.4"/><circle cx="13" cy="13" r="3.6"/><circle cx="36" cy="15" r="3.6"/><circle cx="14" cy="36" r="3.6"/><circle cx="35" cy="35" r="3.6"/></g></svg>`;

/** Botão-link. tipo: "cheio" | "vazado" | "zap". */
export const botao = (href, texto, tipo = "cheio", extra = "") => `<a class="botao ${tipo}" href="${href}" ${/^https?:/.test(href) ? 'target="_blank" rel="noopener"' : ""} ${extra}>${tipo === "zap" ? ico("zap") : ""}<span>${texto}</span></a>`;

/** Chamada final, escura, com a rede acesa. */
export const chamadaFinal = (b, { titulo = "Traga um dia real da sua clínica. Mostramos esse dia no Syntra.", texto = "Conte pelo WhatsApp quantos médicos atendem, com quais convênios e qual sistema vocês usam hoje. A demonstração é montada em cima disso.", mensagem = "Olá! Quero uma demonstração do Syntra para a minha clínica." } = {}) => `
<section class="final escuro" data-cena="final">
  <canvas class="rede" data-rede="final" aria-hidden="true"></canvas>
  <div class="caixa final-texto">
    <h2>${titulo}</h2>
    <p>${texto}</p>
    <div class="acoes">${botao(zap(mensagem), "Chamar no WhatsApp", "zap")}${botao(`${b}planos/#montar`, "Montar minha assinatura", "vazado")}</div>
  </div>
</section>`;

/** Topo das páginas internas. */
export const topo = ({ titulo, texto, acoes = "", lado = "", classe = "" }) => `
<section class="topo escuro ${classe}">
  <div class="caixa topo-grade${lado ? " com-lado" : ""}">
    <div class="topo-texto"><h1>${titulo}</h1><p class="chapeu">${texto}</p>${acoes ? `<div class="acoes">${acoes}</div>` : ""}</div>
    ${lado ? `<div class="topo-lado">${lado}</div>` : simbolo("topo-simbolo", true)}
  </div>
</section>`;

export function pagina(p, { base: b, css, js }) {
  const url = `${SITE_URL}${p.rota === "404" ? "" : p.rota ? `${p.rota}/` : ""}`;
  const migalhas = p.rota && p.rota !== "404" ? p.rota.split("/").map((_, i, a) => ({ "@type": "ListItem", position: i + 2, name: i === a.length - 1 ? p.nome : "Para quem é", item: `${SITE_URL}${a.slice(0, i + 1).join("/")}/` })) : null;
  const dados = [
    ...(p.rota === "" ? [
      { "@context": "https://schema.org", "@type": "Organization", name: "Syntra", url: SITE_URL, logo: `${SITE_URL}icone-512.png`, contactPoint: { "@type": "ContactPoint", telephone: "+55 48 99622-5170", contactType: "sales", availableLanguage: "pt-BR" } },
      { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Syntra", applicationCategory: "BusinessApplication", operatingSystem: "Navegador", description: p.descricao, url: SITE_URL, inLanguage: "pt-BR" },
    ] : []),
    ...(migalhas ? [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Início", item: SITE_URL }, ...migalhas] }] : []),
    ...(p.dados ?? []),
  ];
  const atual = (r) => (p.rota === r || p.rota.startsWith(`${r}/`) ? ' aria-current="page"' : "");
  const corpo = typeof p.corpo === "function" ? p.corpo(b) : p.corpo;
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.titulo)}</title>
<meta name="description" content="${esc(p.descricao)}">
${p.semIndice || p.rota === "404" ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#06233c">
<meta property="og:type" content="website"><meta property="og:site_name" content="Syntra"><meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(p.titulo)}"><meta property="og:description" content="${esc(p.descricao)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE_URL}compartilhar.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Syntra, sistema de gestão para clínicas">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${b}favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${b}apple-touch-icon.png">
<link rel="preload" href="${b}fontes/red-hat-display-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${b}fontes/red-hat-text-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${b}${css}">
<script>document.documentElement.classList.add("js")</script>
${dados.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`).join("\n")}
</head>
<body class="${p.classe ?? "interna"}">
<a class="pular" href="#conteudo">Ir para o conteúdo</a>
<header class="cabeca" data-cabeca>
  <div class="caixa cabeca-linha">
    <a class="marca" href="${b}" aria-label="Syntra, página inicial">${simbolo("marca-simbolo")}<span>Syntra</span></a>
    <nav class="menu" aria-label="Principal">${MENU.map(([r, t]) => `<a href="${b}${r}/"${atual(r)}>${t}</a>`).join("")}</nav>
    <a class="entrar" href="${ENTRAR}">Entrar</a>
    <a class="botao cheio pequeno" href="${b}demonstracao/"><span>Pedir demonstração</span></a>
    <button class="abre-menu" type="button" aria-expanded="false" aria-controls="gaveta"><span class="abre-traco"></span><span class="so-leitor">Menu</span></button>
  </div>
  <nav class="gaveta" id="gaveta" aria-label="Menu no celular" inert>${MENU.map(([r, t], i) => `<a style="--i:${i}" href="${b}${r}/"${atual(r)}>${t}</a>`).join("")}<a style="--i:6" class="botao cheio" href="${b}demonstracao/"><span>Pedir demonstração</span></a><a style="--i:7" class="entrar" href="${ENTRAR}">Já sou cliente: entrar no sistema</a></nav>
</header>
<main id="conteudo">
${corpo}
</main>
<footer class="rodape escuro">
  <div class="caixa rodape-grade">
    <div class="rodape-marca"><a class="marca" href="${b}">${simbolo("marca-simbolo")}<span>Syntra</span></a>
      <p>Sistema de gestão para clínicas.</p>
      <a class="rodape-fone" href="${zap("Olá! Quero falar sobre o Syntra.")}" target="_blank" rel="noopener">${ico("zap")}${FONE_TEXTO}</a>
      <a class="rodape-entrar" href="${ENTRAR}">Já sou cliente: entrar no sistema</a></div>
    ${RODAPE.map(([t, l]) => `<nav aria-label="${t}"><h2>${t}</h2>${l.map(([r, n]) => `<a href="${b}${r}/">${n}</a>`).join("")}</nav>`).join("")}
  </div>
  <div class="caixa rodape-fim"><p>Telas do sistema com pacientes, profissionais e valores fictícios. Fotos de ambientes são ilustrativas.</p></div>
</footer>
<div class="barra-celular" data-barra inert><a class="botao zap" href="${zap(p.mensagem ?? "Olá! Quero uma demonstração do Syntra para a minha clínica.")}" target="_blank" rel="noopener">${ico("zap")}<span>Pedir demonstração</span></a></div>
<script type="module" src="${b}js/${js}"></script>
</body>
</html>
`;
}

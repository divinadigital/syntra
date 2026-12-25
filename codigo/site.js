const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lim = (x) => Math.max(0, Math.min(1, x)), suave = (x) => x * x * (3 - 2 * x);
const reais = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const zap = (texto) => `${$(".rodape-fone").href.split("?")[0]}?text=${encodeURIComponent(texto)}`;

/* Cabeçalho, gaveta e barra do celular */
const raiz = document.documentElement, cabeca = $("[data-cabeca]"), barra = $("[data-barra]"), abre = $(".abre-menu"), gaveta = $("#gaveta"), historia = $("[data-historia]");
let antes = scrollY, fimVisivel = false;
function topo() {
  const y = scrollY, h = historia?.getBoundingClientRect(), naHistoria = h && h.top < innerHeight * .5 && h.bottom > innerHeight * .6;
  cabeca.classList.toggle("rolou", y > 24);
  if (Math.abs(y - antes) > 6) { raiz.classList.toggle("sem-cabeca", cabeca.classList.toggle("some", y > 420 && y > antes)); antes = y; }
  const sobe = y > innerHeight * .9 && !fimVisivel && !naHistoria;
  barra.classList.toggle("sobe", sobe); barra.inert = !sobe;
}
const olhoFim = new IntersectionObserver((es) => { es.forEach((e) => { e.target.dataset.vis = e.isIntersecting ? "1" : ""; }); fimVisivel = $$(".final, .rodape, .topo, .montador, .resultado").some((e) => e.dataset.vis); topo(); });
$$(".final, .rodape, .topo, .montador, .resultado").forEach((e) => olhoFim.observe(e));
const atras = $$(".pular, main, .rodape");
function menu(aberto) {
  const dentro = gaveta.contains(document.activeElement);
  abre.setAttribute("aria-expanded", aberto); raiz.classList.toggle("menu-aberto", aberto); gaveta.inert = !aberto;
  atras.forEach((e) => { e.inert = aberto; }); barra.inert = aberto || !barra.classList.contains("sobe");
  if (aberto) $("a", gaveta).focus(); else if (dentro) abre.focus();
}
addEventListener("pageshow", (e) => e.persisted && menu(false));
abre.addEventListener("click", () => menu(abre.getAttribute("aria-expanded") !== "true"));
addEventListener("keydown", (e) => { if (e.key === "Escape" && abre.getAttribute("aria-expanded") === "true") { menu(false); abre.focus(); } });
matchMedia("(min-width: 1061px)").addEventListener("change", (e) => e.matches && menu(false));

/* Cenas: cada peça toca uma vez, quando chega à vista */
const olho = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("vista"); olho.unobserve(e.target); } }), { threshold: .3, rootMargin: "0px 0px -6% 0px" });
$$("[data-cena]").forEach((e) => olho.observe(e));
const repetir = (el) => { if (!el || calmo) return; el.style.transition = "none"; el.classList.remove("vista"); void el.offsetWidth; el.style.transition = ""; requestAnimationFrame(() => el.classList.add("vista")); };

/* O dia da Helena: a rolagem conduz o palco */
let passo = () => {};
if (historia && !calmo) {
  const palco = $(".palco", historia), paradas = $$(".parada", historia), botoes = $$(".eixo button", historia), n = paradas.length;
  historia.style.setProperty("--n", n); historia.classList.add("presa");
  // A peça de cada cena cabe na tela que houver: encolhe no celular baixo, cresce no tablet em pé.
  const caber = () => paradas.forEach((el) => {
    const [texto, lugar] = el.children, peca = lugar.firstElementChild, deitada = innerWidth > 820, vao = parseFloat(getComputedStyle(el).rowGap) || 0;
    const livre = el.clientHeight - (deitada ? 0 : texto.offsetHeight + vao), escala = lugar.getBoundingClientRect().width / lugar.offsetWidth;
    let z = innerWidth > 600 && !deitada && innerHeight >= 800 ? 1.25 : 1; peca.style.zoom = z;
    while (z > .6 && peca.getBoundingClientRect().height / escala > livre) peca.style.zoom = z = +(z - .04).toFixed(2);
  });
  caber(); addEventListener("resize", caber); document.fonts?.ready.then(caber);
  passo = () => {
    const r = historia.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return;
    const p = lim(-r.top / (r.height - innerHeight)) * n;
    paradas.forEach((el, i) => {
      const t = p - i, entra = i ? lim((t + .02) / .16) : 1, sai = i === n - 1 ? 1 : 1 - lim((t - .86) / .12);
      el.style.setProperty("--v", Math.min(entra, sai).toFixed(3));
      el.style.setProperty("--s", (t < .5 ? entra - 1 : 1 - sai).toFixed(3));
      el.style.setProperty("--l", (i ? lim((t - .06) / .45) : lim((innerHeight * .5 - r.top) / (innerHeight * .95))).toFixed(3));
    });
    let e = 0; for (let j = 0; j < n - 1; j++) e += suave(lim((p - j - .78) / .34));
    palco.style.setProperty("--e", (e / (n - 1)).toFixed(4)); palco.style.setProperty("--luz", suave(lim((p - 1.93) / .17)).toFixed(3)); palco.classList.toggle("dia", p >= 1.98);
    const atual = Math.min(n - 1, Math.floor(p + .1));
    botoes.forEach((b, i) => { b.classList.toggle("passou", i <= e + .02); if (i === atual) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
  };
  botoes.forEach((b, i) => b.addEventListener("click", () => scrollTo({ top: historia.offsetTop + (historia.offsetHeight - innerHeight) * ((i + .72) / n), behavior: "smooth" })));
}
let pedido = 0; const rolar = () => { if (!pedido) pedido = requestAnimationFrame(() => { pedido = 0; topo(); passo(); }); };
addEventListener("scroll", rolar, { passive: true }); addEventListener("resize", rolar); rolar();

/* A rede em 3D só entra onde há WebGL; sem ele fica o símbolo desenhado */
const redes = $$("[data-rede]");
const temGl = () => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } };
if (redes.length && temGl()) {
  const chega = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; chega.unobserve(e.target); import("./rede.js").then((m) => m.acender(e.target, { parado: calmo })).catch(() => {}); }), { rootMargin: "500px" });
  redes.forEach((c) => chega.observe(c));
}

/* Abas (problemas e telas): setas do teclado também trocam */
$$("[data-abas]").forEach((grupo) => {
  const abas = $$("[role=tab]", grupo);
  const troca = (aba, foco) => {
    abas.forEach((a) => { const sim = a === aba; a.setAttribute("aria-selected", sim); a.tabIndex = sim ? 0 : -1; const p = document.getElementById(a.getAttribute("aria-controls")); p.hidden = !sim; if (sim) { repetir(p.matches("[data-cena]") ? p : $("[data-cena]", p)); const x = $("[data-comparar]", p); if (x) mostrar(x); } });
    if (foco) aba.focus(); if (grupo.scrollWidth > grupo.clientWidth) grupo.scrollTo({ left: aba.offsetLeft - 24, behavior: "smooth" });
  };
  abas.forEach((a, i) => { a.addEventListener("click", () => troca(a)); a.addEventListener("keydown", (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); troca(abas[(i + d + abas.length) % abas.length], true); } }); });
});

/* Claro e escuro: arrastar mostra as duas versões da mesma tela */
function mostrar(fig) {
  const faixa = $("input", fig), por = (v) => fig.style.setProperty("--x", `${v}%`); if (calmo) return por(faixa.value);
  const fim = 62, t0 = performance.now(); faixa.value = fim;
  (function anda(t) { const k = lim((t - t0) / 900); por(100 - (100 - fim) * (1 - (1 - k) ** 3)); if (k < 1 && !fig.dataset.mao) requestAnimationFrame(anda); })(t0);
}
$$("[data-comparar]").forEach((fig) => { const f = $("input", fig); f.addEventListener("input", () => { fig.dataset.mao = "1"; fig.style.setProperty("--x", `${f.value}%`); }); });
const olhoFig = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { olhoFig.unobserve(e.target); mostrar(e.target); } }), { threshold: .45 });
$$("[data-comparar]").forEach((f) => olhoFig.observe(f));

/* Plataforma: filtro por setor e abertura pelo endereço (#laudos) */
const filtro = $("[data-filtro]");
if (filtro) filtro.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  const aplica = () => { $$("button", filtro).forEach((x) => x.setAttribute("aria-pressed", x === b)); let q = 0; $$("[data-setor]").forEach((m) => { m.hidden = !!b.value && m.dataset.setor !== b.value; q += !m.hidden; }); $("[data-quantos]").textContent = `${q} módulos`; };
  if (document.startViewTransition && !calmo) document.startViewTransition(aplica); else aplica();
});
/* Abrir um módulo: a tela dele chega antes, e os vizinhos deslizam para o lugar novo */
$$(".modulos details").forEach((d) => {
  const foto = $("img", d), busca = () => { if (foto) foto.loading = "eager"; }, s = $("summary", d);
  s.addEventListener("pointerenter", busca); s.addEventListener("focus", busca);
  s.addEventListener("click", async (e) => {
    if (!document.startViewTransition || calmo) return;
    e.preventDefault(); if (!d.open && foto) { busca(); await Promise.race([foto.decode().catch(() => {}), new Promise((r) => setTimeout(r, 350))]); }
    document.startViewTransition(() => { d.open = !d.open; });
  });
});
const abreHash = () => { let id = location.hash.slice(1); try { id = decodeURIComponent(id); } catch { /* endereço cortado: procura como veio */ } const d = id && document.getElementById(id); if (d?.tagName === "DETAILS") d.open = true; };
abreHash(); addEventListener("hashchange", abreHash);

/* Gestão: gráfico de doze meses */
const meses = $("[data-meses]");
if (meses) {
  const alvo = Object.fromEntries($$("[data-q]").map((e) => [e.dataset.q, e])), atual = {};
  const conta = (k, ate, fmt) => { const de = atual[k] ?? ate, t0 = performance.now(); atual[k] = ate; if (calmo || de === ate) { alvo[k].textContent = fmt(ate); return; } (function f(t) { const x = lim((t - t0) / 520); if (atual[k] !== ate) return; alvo[k].textContent = fmt(de + (ate - de) * (1 - (1 - x) ** 3)); if (x < 1) requestAnimationFrame(f); })(t0); };
  const escolhe = (b) => { $$("button", meses).forEach((x) => x.setAttribute("aria-pressed", x === b)); const { r, d, f, a, nome } = b.dataset; conta("r", +r, reais); conta("s", r - d, reais); conta("f", +f, (v) => `${v.toLocaleString("pt-BR", { maximumFractionDigits: 1, minimumFractionDigits: 1 })}%`); conta("a", +a, (v) => Math.round(v).toLocaleString("pt-BR")); $("[data-mes]").textContent = nome; };
  $$("button", meses).forEach((b) => b.addEventListener("click", () => escolhe(b))); escolhe($("button[aria-pressed=true]", meses));
}
const conta = $("[data-conta]");
if (conta) {
  const faz = () => {
    const v = Object.fromEntries($$("input", conta).map((i) => [i.name, Math.min(+i.max || Infinity, Math.max(0, +i.value || 0))])); $$("output", conta).forEach((o) => { o.textContent = `${v[o.htmlFor].toLocaleString("pt-BR")}%`; });
    const faltas = v.atendimentos * v.falta / 100 * v.valor, glosa = v.convenio * v.glosa / 100, por = (k, x) => { $(`[data-r="${k}"]`).textContent = reais(x); };
    por("falta", faltas); por("glosa", glosa); por("ano", (faltas + glosa) * 12);
    $("[data-envia-conta]").href = zap(`Olá! Fiz a conta no site do Syntra.\nAtendimentos por mês: ${v.atendimentos.toLocaleString("pt-BR")}\nFaltas: ${v.falta.toLocaleString("pt-BR")}% (${reais(faltas)} por mês)\nConvênio por mês: ${reais(v.convenio)}\nGlosa: ${v.glosa.toLocaleString("pt-BR")}% (${reais(glosa)} por mês)\nQuero ver como o sistema trata faltas e glosas.`);
  };
  conta.addEventListener("input", faz); faz();
  conta.addEventListener("change", ({ target: i }) => { if (i.max && +i.value > +i.max) i.value = i.max; else if (+i.value < 0) i.value = 0; faz(); });
}

/* Planos: monta a mensagem da assinatura */
const montador = $("[data-montador]");
if (montador) {
  let mexeu = false; const marcados = (n) => $$(`[name="${n}"]:checked`, montador).map((i) => i.value);
  const sugere = () => { const s = ($("[name=porte]:checked", montador)?.dataset.mods ?? "").split("|"); $$("[name=modulo]", montador).forEach((i) => { i.checked = s.includes(i.value); }); };
  const faz = () => {
    const f = new FormData(montador), mods = marcados("modulo");
    const texto = ["Olá! Quero assinar o Syntra.", "", `Porte: ${f.get("porte")}`, f.get("profissionais") && `Profissionais que atendem: ${f.get("profissionais")}`, `Módulos: ${mods.length ? mods.join(", ") : "quero ajuda para escolher"}`, `Convênios: ${f.get("convenio")}`, `Sistema atual: ${f.get("atual")}`, `Onde rodar: ${f.get("onde")}`, "", "Pode me enviar a proposta?"].filter((l) => l !== false && l !== null && l !== "" || l === "").join("\n");
    $("[data-mensagem]").textContent = texto; $$("[data-envia-plano]").forEach((a) => { a.href = zap(texto); });
  };
  const pedido = new URLSearchParams(location.search).get("plano"); if (pedido) { const r = $(`[data-chave="${CSS.escape(pedido)}"]`, montador); if (r) r.checked = true; }
  sugere(); faz();
  montador.addEventListener("change", (e) => { if (e.target.name === "modulo") mexeu = true; if (e.target.name === "porte" && !mexeu) sugere(); faz(); }); montador.addEventListener("input", faz); montador.addEventListener("submit", (e) => e.preventDefault());
  $$("[data-plano]").forEach((a) => a.addEventListener("click", () => { const r = $(`[data-chave="${a.dataset.plano}"]`, montador); r.checked = true; mexeu = false; sugere(); faz(); }));
}

/* Como escolher: marca, conta, imprime e envia */
const lista = $("[data-checklist]");
if (lista) {
  const faz = () => { const c = $$("input", lista), s = c.filter((i) => i.checked); $("[data-marcadas]").textContent = `${s.length} de ${c.length} respondidas`; $("[data-envia-lista]").href = zap(`Olá! Estou comparando sistemas e quero falar destes pontos:\n${(s.length ? s : c.slice(0, 5)).map((i) => `• ${i.value}`).join("\n")}`); };
  lista.addEventListener("change", faz); faz(); $("[data-imprime]").addEventListener("click", () => print());
}

/* Demonstração: o que a pessoa quer ver vira a mensagem */
const demo = $("[data-demo]");
if (demo) {
  const faz = () => { const f = new FormData(demo), v = f.getAll("ver"); const t = `Olá! Quero uma demonstração do Syntra.\nTipo de clínica: ${f.get("tipo")}\nQuero ver: ${v.length ? v.join(", ") : "o sistema completo"}\nMelhor horário: ${f.get("hora")}`; $("[data-mensagem]").textContent = t; $("[data-envia-demo]").href = zap(t); };
  demo.addEventListener("change", faz); demo.addEventListener("submit", (e) => e.preventDefault()); faz();
}

// A sinapse do Syntra em 3D: cada nó é um setor da clínica e o ponto de luz é o paciente passando por eles.
import { Camera, Geometry, Mesh, Program, Renderer, Transform, Vec3 } from "ogl";

const NOMES = ["Agenda", "Recepção", "Exame", "Laudo", "Guia", "Caixa", "Repasse"];
const ABERTA = [[-4.1, 2.05, -1.4], [-1.95, 1.5, .4], [.1, 1.86, .7], [1.55, .95, -.3], [3.5, 1.75, .6], [2.85, -.45, -.5], [4.35, -1.75, .3]];
const ANEL = NOMES.map((_, i) => { const g = (i / 7) * Math.PI * 2 - 2.2; return [Math.cos(g) * 5.4, Math.sin(g) * 2.5, Math.sin(g * 2) * .9]; });

/** Sorteio com semente: a rede é a mesma em toda visita. */
function sorteio(s) { return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; }
const catmull = (a, b, c, d, t) => a.map((_, i) => .5 * (2 * b[i] + (c[i] - a[i]) * t + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * t * t + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * t ** 3));
function caminho(nos, fechado) {
  const n = nos.length, trechos = fechado ? n : n - 1;
  const no = (i) => (fechado ? nos[(i + n) % n] : nos[Math.max(0, Math.min(n - 1, i))]);
  return (s) => { const u = Math.min(s * trechos, trechos - 1e-4), i = Math.floor(u); return catmull(no(i - 1), no(i), no(i + 1), no(i + 2), u - i); };
}

const BALANCO = "vec3 bal(vec3 p){return p+.07*sin(uT*.55+p.yzx*1.6);}";
const LINHA_V = `attribute vec3 position,outro;attribute vec4 dado;attribute float ponta;uniform mat4 modelViewMatrix,projectionMatrix;uniform vec2 uTela;uniform float uT;varying vec4 vD;varying float vZ;${BALANCO}
void main(){vec4 a=projectionMatrix*modelViewMatrix*vec4(bal(position),1.),b=projectionMatrix*modelViewMatrix*vec4(bal(outro),1.);vec2 d=normalize((b.xy/b.w-a.xy/a.w)*uTela*ponta+1e-5);a.xy+=vec2(-d.y,d.x)*dado.x*dado.y*70./uTela*2.;vD=dado;vZ=a.w;gl_Position=a;}`;
const LINHA_F = `precision highp float;varying vec4 vD;varying float vZ;uniform float uP,uFecha,uForca;
void main(){float borda=smoothstep(1.,.35,abs(vD.x));float atras=uP-vD.w;float rastro=atras>0.?exp(-atras*15.):exp(atras*90.);float eixo=step(vD.z,0.);
float luz=eixo*rastro+(1.-eixo)*rastro*.55*(1.-vD.z);vec3 c=mix(vec3(.13,.42,.66),vec3(.35,.78,1.),luz);c=mix(c,vec3(1.),luz*luz*eixo*.7);
float a=mix(.85*(1.-vD.z*.9)*smoothstep(.05,.24,vD.z),.75,eixo)*borda;a=(a+luz*1.4*borda)*clamp(1.55-vZ*.052,.12,1.);a*=smoothstep(uFecha+.02,uFecha-.02,vD.w);gl_FragColor=vec4(c,a*uForca);}`;
const PONTO_V = `attribute vec3 position;attribute vec3 dado;uniform mat4 modelViewMatrix,projectionMatrix;uniform float uT,uP,uEscala,uFecha;varying float vLuz,vA,vCentro;${BALANCO}
void main(){vec4 m=modelViewMatrix*vec4(bal(position),1.);gl_Position=projectionMatrix*m;float d=uP-dado.y;vLuz=d>0.?exp(-d*13.):exp(d*70.);vCentro=dado.z;gl_PointSize=dado.x*uEscala*(1.+vLuz*.55*dado.z)/gl_Position.w;vA=clamp(1.55-gl_Position.w*.052,.15,1.)*smoothstep(uFecha+.02,uFecha-.02,dado.y);}`;
const PONTO_F = `precision highp float;varying float vLuz,vA,vCentro;uniform float uForca;
void main(){float r=length(gl_PointCoord-.5)*2.;float nucleo=smoothstep(.33,.27,r);float halo=exp(-r*r*4.)*.62*smoothstep(1.,.5,r);vec3 base=mix(vec3(.2,.56,.86),mix(vec3(.9,.97,1.),vec3(.45,.77,.95),smoothstep(.0,.32,length(gl_PointCoord-vec2(.42,.4))*2.)),nucleo);vec3 c=mix(base,vec3(.6,.9,1.),vLuz);
float a=vCentro>.5?nucleo+halo*(.6+vLuz*1.9):smoothstep(.9,.5,r)*(.55+vLuz);gl_FragColor=vec4(c,a*vA*uForca);}`;
const PULSO_V = `attribute vec3 position;uniform mat4 modelViewMatrix,projectionMatrix;uniform vec3 uOnde;uniform float uT,uEscala;${BALANCO}void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(bal(uOnde)+position*.0001,1.);gl_PointSize=2.3*uEscala/gl_Position.w;}`;
const PULSO_F = `precision highp float;uniform float uForca;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(.13,.09,r)+exp(-r*r*16.)*.85+exp(-r*r*3.4)*.28*smoothstep(1.,.5,r);gl_FragColor=vec4(mix(vec3(.22,.74,.97),vec3(1.),smoothstep(.3,0.,r)),a*uForca);}`;

export function acender(tela, { parado = false } = {}) {
  const final = tela.dataset.rede === "final";
  const dpr = Math.min(devicePixelRatio || 1, innerWidth < 760 ? 1.75 : 2);
  const render = new Renderer({ canvas: tela, alpha: true, antialias: true, dpr, premultipliedAlpha: false });
  const gl = render.gl; gl.clearColor(0, 0, 0, 0);
  const camera = new Camera(gl, { fov: 30 }), cena = new Transform(), grupo = new Transform(); grupo.setParent(cena);
  const nos = final ? ANEL : ABERTA, onde = caminho(nos, final), n = nos.length, sDoNo = (i) => i / (final ? n : n - 1);

  // Fitas (eixo principal + ramos) numa malha só.
  const pos = [], outro = [], dado = [], ponta = [], indice = [];
  const fita = (a, b, larguraA, larguraB, ramoA, ramoB, sA, sB) => {
    const i = pos.length / 3;
    for (const [p, q, w, r, s, z] of [[a, b, larguraA, ramoA, sA, 1], [b, a, larguraB, ramoB, sB, -1]]) for (const lado of [-1, 1]) { pos.push(...p); outro.push(...q); dado.push(lado, w, r, s); ponta.push(z); }
    indice.push(i, i + 1, i + 2, i + 2, i + 1, i + 3);
  };
  const P = 230;
  for (let i = 0; i < P; i++) { const a = i / P, b = (i + 1) / P; fita(onde(a), onde(b), .36, .36, 0, 0, a, b); }
  const r = sorteio(final ? 77 : 41), pPos = [], pDado = [];
  nos.forEach((no, i) => {
    pPos.push(...no); pDado.push(1.25, sDoNo(i), 1);
    for (let j = 0; j < 9; j++) {
      const g = r() * 6.283, e = (r() - .5) * 2.4, tam = .7 + r() * 1.5, dir = [Math.cos(g) * tam, Math.sin(g) * tam * .85, e * .8 * tam * .6], torto = [(r() - .5) * .9, (r() - .5) * .9, (r() - .5) * .9];
      const ponto = (t) => no.map((v, c) => v + dir[c] * t + torto[c] * Math.sin(t * 3.1) * t * .8), PASSO = 14;
      for (let q = 0; q < PASSO; q++) { const a = q / PASSO, b = (q + 1) / PASSO; fita(ponto(a), ponto(b), .3 * (1 - a * .7), .3 * (1 - b * .7), .02 + a * .98, .02 + b * .98, sDoNo(i), sDoNo(i)); }
      pPos.push(...ponto(1)); pDado.push(.13 + r() * .12, sDoNo(i), 0);
    }
  });
  const uT = { value: 0 }, uP = { value: 0 }, uTela = { value: [1, 1] }, uEscala = { value: 1 }, uFecha = { value: final ? 0 : 1.1 }, uForca = { value: 1 }, uOnde = { value: new Vec3() };
  const material = (vertex, fragment) => { const p = new Program(gl, { vertex, fragment, transparent: true, depthTest: false, depthWrite: false, cullFace: null, uniforms: { uT, uP, uTela, uEscala, uFecha, uForca, uOnde } }); p.setBlendFunc(gl.SRC_ALPHA, gl.ONE); return p; };
  const f32 = (a, size) => ({ size, data: new Float32Array(a) });
  new Mesh(gl, { geometry: new Geometry(gl, { position: f32(pos, 3), outro: f32(outro, 3), dado: f32(dado, 4), ponta: f32(ponta, 1), index: { data: new Uint16Array(indice) } }), program: material(LINHA_V, LINHA_F), frustumCulled: false }).setParent(grupo);
  new Mesh(gl, { mode: gl.POINTS, geometry: new Geometry(gl, { position: f32(pPos, 3), dado: f32(pDado, 3) }), program: material(PONTO_V, PONTO_F), frustumCulled: false }).setParent(grupo);
  const pulso = new Mesh(gl, { mode: gl.POINTS, geometry: new Geometry(gl, { position: f32([0, 0, 0], 3) }), program: material(PULSO_V, PULSO_F), frustumCulled: false }); pulso.setParent(grupo);

  const nomes = tela.parentElement.querySelector(".rede-nomes");
  const placas = nomes ? NOMES.map((t) => { const s = document.createElement("span"); s.textContent = t; nomes.append(s); return s; }) : [];
  let L = 1, A = 1, retrato = false, titulo = null, foge = 0;
  const h1 = nomes && tela.parentElement.querySelector("h1"), escala = () => Math.min(1.08, L / A / 1.5);
  const medir = () => {
    L = tela.parentElement.clientWidth; A = tela.parentElement.clientHeight; retrato = L < 820;
    render.setSize(L, A); tela.style.width = tela.style.height = ""; // o OGL fixa o tamanho em px; quem manda é o CSS
    camera.perspective({ aspect: L / A }); uTela.value = [L, A]; uEscala.value = A * dpr * 1.05;
    if (!h1) return;
    const faixa = document.createRange(); faixa.selectNodeContents(h1);
    const c = tela.parentElement.getBoundingClientRect(), t = faixa.getBoundingClientRect(); titulo = { direita: t.right - c.left, topo: t.top - c.top };
    // Janela larga e baixa: a rede vai para a direita até o segundo nó sair de trás do título.
    const u = A / 6.645, k = escala(), nome = A / 2 - 1.5 * k * u + 56, folga = L / 2 / u - 4.35 * k - .15 - 70 / u, precisa = (titulo.direita + 60 - L / 2) / u + 1.95 * k - .15;
    foge = retrato ? 0 : Math.max(0, Math.min(1, (nome + 40 - titulo.topo) / 60)) * Math.max(0, Math.min(folga, precisa));
  };
  medir(); document.fonts?.ready.then(medir); const olho = new ResizeObserver(() => { medir(); if (parado) quadro(0); }); olho.observe(tela.parentElement);

  let px = 0, py = 0, ax = 0, ay = 0, desce = 0, visivel = true, ultimo = 0, relogio = 0, fecha = 0;
  if (!parado && matchMedia("(hover: hover)").matches) addEventListener("pointermove", (e) => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; }, { passive: true });
  const v = new Vec3(), ease = (t) => (t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2), trechos = final ? n : n - 1;
  function quadro(dt) {
    relogio += dt; ax += (px - ax) * Math.min(1, dt * 3); ay += (py - ay) * Math.min(1, dt * 3);
    const caixa = tela.parentElement.getBoundingClientRect(); desce = Math.max(0, Math.min(1, -caixa.top / caixa.height));
    uT.value = relogio;
    // O impulso acelera entre os setores e quase para em cada um.
    const volta = trechos + (final ? 0 : 1.6), u = parado ? 3.02 : (relogio / 1.55) % volta, i = Math.min(trechos, Math.floor(u)), s = Math.min(1, (i + (i < trechos ? ease(u - i) : 0)) / trechos);
    uP.value = parado ? s : i >= trechos ? 1 + (u - trechos) * .35 : s;
    if (final) { fecha += ((parado || caixa.top < innerHeight * .65 ? 1.1 : 0) - fecha) * Math.min(1, dt * 1.1 + (parado ? 1 : 0)); uFecha.value = fecha; }
    uOnde.value.set(...onde(s)); pulso.visible = i < trechos || parado; if (final) pulso.visible = fecha > .9;
    grupo.rotation.set(ay * .16 + (final ? .12 : .06), ax * .3 + Math.sin(relogio * .13) * .06, final && retrato ? Math.PI / 2 : 0);
    const k = final ? (retrato ? .74 : 1) : retrato ? .335 : escala(); grupo.scale.set(k);
    grupo.position.set(final ? 0 : retrato ? -.1 : .15 + foge, final ? 0 : retrato ? 1.72 : 0, 0);
    camera.position.set(0, 0, (final ? 13.2 : 12.4) - (final ? 0 : desce * 5.5)); camera.updateMatrixWorld(); uForca.value = final ? .8 : 1 - desce * .75;
    render.render({ scene: cena, camera, sort: false, frustumCull: false });
    placas.forEach((el, j) => {
      const p = nos[j], b = (a, c) => a + .07 * Math.sin(relogio * .55 + c * 1.6);
      v.set(b(p[0], p[1]), b(p[1], p[2]), b(p[2], p[0])).applyMatrix4(grupo.worldMatrix); camera.project(v);
      const perto = Math.max(0, 1 - Math.abs(uP.value - sDoNo(j)) * 9);
      const x = ((v.x + 1) / 2) * L, y = ((1 - v.y) / 2) * A + (retrato ? 20 + perto * 14 : 32 + perto * 12), atras = titulo && x < titulo.direita + 74 && y > titulo.topo - 26;
      el.style.transform = `translate(${x}px, ${y}px) translateX(-50%) scale(${1 + perto * .16})`;
      el.style.opacity = atras ? 0 : (retrato ? perto : .72 + perto * .28) * (1 - desce * 2.2);
    });
  }
  tela.classList.add("acesa");
  if (parado) return quadro(0);
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel) requestAnimationFrame(anda); }).observe(tela);
  let girando = false;
  function anda(t) {
    if (!visivel || document.hidden) { girando = false; ultimo = 0; return; }
    if (girando && ultimo === t) return; girando = true;
    quadro(Math.min(.05, ultimo ? (t - ultimo) / 1000 : .016)); ultimo = t; requestAnimationFrame(anda);
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden && visivel && !girando) requestAnimationFrame(anda); });
}

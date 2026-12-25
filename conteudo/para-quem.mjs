import { botao, chamadaFinal, topo, zap } from "../partes/molde.mjs";
import { foto, linhasPublicos, PUBLICOS } from "../partes/publicos.mjs";

const indice = {
  rota: "para-quem", nome: "Para quem é",
  titulo: "Para quem é o Syntra: consultório, imagem, estética e hospital-dia",
  descricao: "O Syntra atende consultórios, clínicas de imagem e endoscopia, estética e hospital-dia. Veja o que cada tipo de clínica usa no dia a dia.",
  corpo: (b) => `${topo({ titulo: "Quatro tipos de clínica, a mesma base.", texto: "O paciente é cadastrado uma vez. O que muda de uma clínica para outra são os módulos ligados e as telas que cada pessoa abre." })}
<section class="secao"><div class="caixa"><h2 class="so-leitor">Tipos de clínica</h2>${linhasPublicos(b, PUBLICOS)}<p class="nota" style="margin-top:32px">O Syntra não atende pronto-socorro, UTI nem laboratório de análises clínicas completo.</p></div></section>${chamadaFinal(b)}`,
};
const paginas = PUBLICOS.map((p) => {
  const msg = `Olá! Quero uma demonstração do Syntra para ${p.nome.toLowerCase()}.`;
  return {
    rota: `para-quem/${p.rota}`, nome: p.nome, titulo: `Syntra para ${p.nome.toLowerCase()}`, descricao: p.descricao, mensagem: msg,
    corpo: (b) => `${topo({ titulo: p.h1, texto: p.chapeu, acoes: `${botao(zap(msg), "Pedir demonstração", "zap")}${botao(`${b}planos/?plano=${p.plano}#montar`, "Montar minha assinatura", "vazado")}`, lado: foto(b, p, "foto", "eager") })}
${p.blocos.map(([t, x, peca], i) => `<section class="secao${i % 2 ? " nevoa" : ""}"><div class="caixa dupla${i % 2 ? " vira" : ""}"><div class="lado"><h2>${t}</h2><p>${x}</p></div><div data-cena>${peca}</div></div></section>`).join("")}
<section class="secao"><div class="caixa dupla torta"><h2>O que costuma entrar primeiro.</h2><div class="lado"><ol class="etapas" style="width:100%">${p.primeiro.map((m) => `<li style="grid-template-columns:64px 1fr;align-items:center"><h3>${m.replace(/ (\S+)$/, "&nbsp;$1")}</h3></li>`).join("")}</ol><a class="ligado" href="${b}plataforma/">Ver todos os módulos</a>${p.aviso ? `<p class="nota">${p.aviso}</p>` : ""}</div></div></section>
${chamadaFinal(b, { mensagem: msg })}`,
  };
});
export default [indice, ...paginas];

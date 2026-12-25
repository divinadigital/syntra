import { botao, zap } from "./molde.mjs";

/** Planos por porte. Sem preço: a proposta sai pelo WhatsApp. `mods` já marca os módulos no montador. */
export const PLANOS = [
  { chave: "consultorio", nome: "Consultório", para: "Para um ou poucos profissionais que atendem com agenda própria.", tem: ["Agenda e portal do paciente", "Recepção e chamada", "Prontuário, receita e atestado", "Caixa, contas a pagar e a receber", "Recibo e fechamento do caixa"], mods: ["Agenda e portal", "Recepção e totem", "Prontuário e prescrição", "Financeiro e repasse"] },
  { chave: "clinica", nome: "Clínica", para: "Para vários médicos, convênios e exames no mesmo endereço ou em filiais.", tem: ["Tudo do Consultório", "Laudos com as fotos do aparelho", "Faturamento TISS, glosa e recurso", "Repasse médico com simulador", "Farmácia, estoque e compras", "Mais de 180 relatórios e os painéis da gestão"], mods: ["Agenda e portal", "Recepção e totem", "Prontuário e prescrição", "Laudos e imagens", "Faturamento TISS", "Financeiro e repasse", "Farmácia e compras", "Relatórios e painéis"] },
  { chave: "hospital-dia", nome: "Hospital-dia", para: "Para quem opera, interna ou controla mais de uma unidade.", tem: ["Tudo da Clínica", "Mapa e checklist do centro cirúrgico", "Internação e leitos", "Enfermagem e esterilização", "Qualidade e incidentes"], mods: ["Agenda e portal", "Recepção e totem", "Prontuário e prescrição", "Laudos e imagens", "Faturamento TISS", "Financeiro e repasse", "Farmácia e compras", "Relatórios e painéis", "Centro cirúrgico", "Internação", "Enfermagem e esterilização (CME)", "Qualidade"] },
];
export const MODULOS_VENDA = ["Agenda e portal", "Recepção e totem", "Prontuário e prescrição", "Laudos e imagens", "Faturamento TISS", "Financeiro e repasse", "Farmácia e compras", "Enfermagem e esterilização (CME)", "Centro cirúrgico", "Internação", "Estética", "Saúde integrativa", "Qualidade", "CRM e funil", "Relatórios e painéis"];

export const cartoesPlanos = (b, naPagina = false) => `<div class="planos">${PLANOS.map((p, i) => `
<article class="plano${i === 1 ? " meio" : ""}"><h3>${p.nome}</h3><p>${p.para}</p><ul class="lista">${p.tem.map((t) => `<li>${t}</li>`).join("")}</ul>
${naPagina ? `<a class="botao cheio" href="#montar" data-plano="${p.chave}"><span>Assinar ${p.nome}</span></a>` : botao(`${b}planos/?plano=${p.chave}#montar`, `Assinar ${p.nome}`)}</article>`).join("")}</div>`;
export const pedirPlano = (nome) => zap(`Olá! Quero assinar o Syntra, plano ${nome}.`);

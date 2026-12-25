import { botao, chamadaFinal, topo, zap } from "../partes/molde.mjs";
import * as P from "../partes/pecas.mjs";

// Doze meses fictícios: nome, receita, despesa, faltas (%), atendimentos.
const MESES = [["Janeiro", 186, 141, 14.2, 612], ["Fevereiro", 178, 138, 13.8, 588], ["Março", 204, 149, 12.9, 671], ["Abril", 199, 151, 12.1, 654], ["Maio", 213, 153, 11.4, 702], ["Junho", 208, 156, 11.0, 689], ["Julho", 231, 160, 10.2, 748], ["Agosto", 226, 163, 9.7, 733], ["Setembro", 239, 164, 9.1, 771], ["Outubro", 244, 169, 8.8, 786], ["Novembro", 252, 171, 8.3, 809], ["Dezembro", 218, 166, 9.4, 702]];
const max = 260;
const numero = (nome, rotulo, valor, passo, ate, dica) => `<label for="${nome}">${rotulo}<input type="number" inputmode="numeric" id="${nome}" name="${nome}" value="${valor}" min="0" max="${ate}" step="${passo}">${dica ? `<small class="nota">${dica}</small>` : ""}</label>`;
const faixa = (nome, rotulo, valor, ate) => `<div class="campo"><span class="campo-faixa"><label for="${nome}">${rotulo}</label><output for="${nome}">${valor}%</output></span><input class="faixa" type="range" id="${nome}" name="${nome}" min="0" max="${ate}" step="0.5" value="${valor}"></div>`;

export default {
  rota: "gestao", nome: "Gestão",
  titulo: "Gestão da clínica: indicadores, glosa, faltas e repasse",
  descricao: "Receita, faltas, glosa, laudos parados e repasse médico nos painéis do Syntra. Faça a conta do que a sua clínica perde por mês.",
  mensagem: "Olá! Sou da gestão da clínica e quero ver os painéis do Syntra.",
  corpo: (b) => `
${topo({ titulo: "A clínica inteira em números que você confere.", texto: "Os gráficos abrem a lista de atendimentos, guias ou contas por trás de cada barra. A reunião começa pela decisão." })}
<section class="secao">
  <div class="caixa">
    <div class="abre"><h2>Clique em um mês.</h2><p>É assim que o painel responde no sistema. Os valores são fictícios.</p></div>
    <div class="painel" data-cena>
      <dl class="quadros"><div><dt>Receita de <span data-mes>novembro</span></dt><dd data-q="r">R$ 252.000</dd></div><div><dt>Resultado</dt><dd data-q="s">R$ 81.000</dd></div><div><dt>Faltas</dt><dd data-q="f">8,3%</dd></div><div><dt>Atendimentos</dt><dd data-q="a">809</dd></div></dl>
      <div class="meses" data-meses role="group" aria-label="Receita e despesa por mês">${MESES.map(([n, r, d, f, a], i) => `<button type="button" aria-pressed="${i === 10}" aria-label="${n}: receita de ${r} mil reais" data-nome="${n.toLowerCase()}" data-r="${r * 1000}" data-d="${d * 1000}" data-f="${f}" data-a="${a}" style="--a:${(i * .045).toFixed(3)}"><i style="--h:${(r / max * 100).toFixed(1)}"></i><i style="--h:${(d / max * 100).toFixed(1)}"></i><span>${n.slice(0, 3).toLowerCase()}</span></button>`).join("")}</div>
      <p class="nota">Azul: receita. Cinza: despesa.</p>
    </div>
  </div>
</section>
<section class="secao nevoa" id="conta">
  <div class="caixa">
    <div class="abre"><h2>Quanto a sua clínica perde por mês?</h2><p>Troque os valores de exemplo pelos seus. A conta é feita aqui no navegador e nada é enviado.</p></div>
    <form class="conta" data-conta>
      <div class="campos">${numero("atendimentos", "Atendimentos marcados por mês", 600, 10, 100000)}${faixa("falta", "Pacientes que faltam", 10, 40)}${numero("valor", "Valor médio de um atendimento, em reais", 250, 10, 100000)}${numero("convenio", "Faturado aos convênios por mês, em reais", 120000, 1000, 100000000)}${faixa("glosa", "Parte que volta glosada", 8, 40)}</div>
      <div class="resultado"><dl><div><dt>Horários vazios por falta</dt><dd data-r="falta">R$ 15.000</dd></div><div><dt>Glosa a recorrer</dt><dd data-r="glosa">R$ 9.600</dd></div><div><dt>Somados em 12 meses</dt><dd data-r="ano">R$ 295.200</dd></div></dl>
        <p>A conta usa só o que você digitou. Quanto disso volta depende da operação da sua clínica.</p>
        ${botao(zap("Olá! Quero conversar sobre as faltas e as glosas da minha clínica."), "Falar sobre esta conta", "zap", "data-envia-conta")}</div>
    </form>
  </div>
</section>
<section class="secao"><div class="caixa dupla"><div class="lado"><h2>Glosa com dono e com prazo.</h2><p>O demonstrativo do convênio entra no sistema e dá baixa no que foi pago. Cada item glosado mostra o motivo, o valor e quantos dias restam. O recurso fica registrado com justificativa, protocolo e prazo.</p></div><div data-cena>${P.glosas()}</div></div></section>
<section class="secao junta"><div class="caixa dupla vira"><div class="lado"><h2>Repasse que o médico consegue conferir.</h2><p>Percentual, valor fixo, regra por convênio ou por procedimento. Antes de salvar, o simulador calcula uma guia e um particular de exemplo e compara os modelos de repasse.</p></div><div data-cena>${P.extrato()}</div></div></section>
<section class="secao escuro"><div class="caixa dupla torta"><div class="lado"><h2>No celular, antes da reunião.</h2><p>O resultado do mês, o que cada convênio ainda deve e a fila de exames do dia abrem no navegador do celular, com o mesmo acesso do computador.</p><p>O painel para a TV da diretoria está em homologação.</p></div>
  <div class="celulares" data-cena>${[["bi", "Relatórios e BI no celular, com receita, despesa e resultado do mês"], ["cobranca", "Cobrança no celular, com as guias por tempo de espera"], ["painel-medico", "Painel do médico no celular, com a fila de exames do dia"]].map(([n, a], i) => `<img class="k desce" style="--a:${i * .18};--d:.4" src="${b}telas/${n}-cel.webp" width="780" height="1600" loading="lazy" decoding="async" alt="${a}">`).join("")}</div></div></section>
${chamadaFinal(b, { titulo: "Leve um número da sua clínica para a demonstração.", texto: "Glosa, falta ou repasse: escolha um e veja onde ele aparece no Syntra e o que a equipe faz com ele.", mensagem: "Olá! Sou da gestão da clínica e quero ver os painéis do Syntra." })}`,
};

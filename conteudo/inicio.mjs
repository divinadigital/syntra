import { botao, chamadaFinal, simbolo, zap } from "../partes/molde.mjs";
import * as P from "../partes/pecas.mjs";
import { DUVIDAS } from "../partes/duvidas.mjs";
import { cartoesPlanos } from "../partes/planos.mjs";
import { PUBLICOS, linhasPublicos } from "../partes/publicos.mjs";

const PARADAS = [
  ["06:40", "Agenda", "A agenda abre com o preparo da Helena confirmado.", "Ao marcar a endoscopia, a recepção já viu o convênio, o preparo e o termo que o exame pede. Quem falta confirmar aparece separado.", P.agenda()],
  ["07:52", "Chegada", "Ela digita o CPF no totem e senta.", "A senha sai impressa, o nome aparece para a recepção e a TV chama para a sala certa. O termo é assinado no tablet.", P.bilhete()],
  ["08:15", "Exame", "As fotos do aparelho entram no exame dela.", "O Syntra lê a pasta do equipamento, o XML ou o DICOM e liga cada imagem à paciente pelo número do exame.", P.exame()],
  ["08:41", "Laudo", "A médica revisa o texto e libera.", "As frases da casa já estão prontas, as fotos entram com um toque e os exames anteriores ficam ao lado.", P.laudo()],
  ["08:42", "Guia", "A guia do convênio nasce do atendimento.", "Procedimento, médica e materiais já vêm preenchidos. Se faltar algo, a guia não fecha e o campo que falta abre com um clique.", P.guia()],
  ["12:10", "Caixa", "Os particulares da manhã já estão no caixa.", "A taxa do cartão é descontada na hora, e cada recebimento cai na data em que o dinheiro entra na conta.", P.caixa()],
  ["18:30", "Repasse", "O repasse do dia está calculado.", "Percentual, valor fixo ou regra por convênio. O extrato de cada médico mostra de onde saiu cada linha.", P.repasse()],
];

const PROBLEMAS = [
  ["glosa", "Glosa sem recurso", "Cada glosa com motivo, valor e prazo", "O demonstrativo do convênio dá baixa nas guias pagas. O que veio glosado entra em uma lista com os dias que restam para recorrer.", P.glosas(), "gestao"],
  ["faltas", "Paciente que falta", "A vaga volta para a agenda no mesmo minuto", "Quem cancela libera o horário, e a lista de espera mostra quem pediu aquele exame. A falta vira um cartão para a equipe remarcar.", P.faltas(), "plataforma/#agenda"],
  ["laudo", "Laudo atrasado", "O laudo parado aparece antes da reclamação", "O painel separa o que falta escrever, o que espera a revisão do médico e há quantos dias. Biópsia sem resultado entra no mesmo aviso.", P.atraso(), "para-quem/exames-de-imagem"],
  ["repasse", "Repasse contestado", "O médico confere linha por linha", "O extrato mostra o atendimento, o que foi recebido e a regra usada. Antes de salvar uma regra nova, o simulador faz a conta de um atendimento de exemplo.", P.extrato(), "plataforma/#financeiro"],
  ["estoque", "Material vencido", "O lote que vence primeiro sai primeiro", "O estoque avisa o lote que vai vencer e o item abaixo do mínimo. O kit do procedimento é baixado quando o atendimento termina.", P.validade(), "plataforma/#farmacia"],
];

export const TELAS = [
  ["bi", "Painel de 12 meses", "Relatórios e BI com receita, despesa e atendimentos de 12 meses", "Clique em um mês do gráfico e os indicadores mudam junto."],
  ["agenda", "Agenda", "Agenda do dia com três profissionais lado a lado", "A linha vermelha é a hora de agora. Cada cor diz em que etapa o paciente está."],
  ["recepcao", "Recepção", "Recepção com pacientes separados por etapa", "Cada coluna é uma etapa, e o cartão leva guia, pagamento e termo."],
  ["consultorio", "Consultório", "Fila do médico com quem está em atendimento, quem espera e quem ainda vai chegar", "O paciente em atendimento fica no alto. Um clique em Atender abre o prontuário de quem espera."],
  ["laudos", "Laudos", "Lista de laudos com situação de cada exame", "O médico abre, escreve, revisa e libera na mesma tela."],
  ["cirurgico", "Centro cirúrgico", "Mapa do centro cirúrgico com três salas", "O mapa compara o horário previsto com o tempo real de sala."],
];
export const vitrine = (b, telas = TELAS) => `<div class="telas-abas" role="tablist" aria-label="Telas do sistema" data-abas>${telas.map(([n, t], i) => `<button type="button" role="tab" id="aba-${n}" aria-controls="tela-${n}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">${t}</button>`).join("")}</div>
${telas.map(([n, , alt, leg], i) => `<div role="tabpanel" id="tela-${n}" aria-labelledby="aba-${n}"${i ? " hidden" : ""}>${P.comparar(b, n, alt)}<p class="legenda"><span>${leg}</span><span>Arraste para comparar o tema claro com o escuro.</span></p></div>`).join("")}`;

export default {
  rota: "", nome: "Início", classe: "inicio",
  titulo: "Syntra, sistema de gestão para clínicas",
  descricao: "Agenda, recepção, laudo, faturamento TISS, financeiro e repasse médico no mesmo sistema. Conheça o Syntra e peça uma demonstração pelo WhatsApp.",
  corpo: (b) => `
<section class="heroi escuro">
  <canvas class="rede" data-rede="abertura" aria-hidden="true"></canvas>
  <div class="rede-nomes" aria-hidden="true"></div>
  ${simbolo("heroi-reserva")}
  <div class="caixa">
    <div class="heroi-texto">
      <h1>Da agenda ao repasse, um sistema só.</h1>
      <p>O Syntra acompanha o paciente por toda a clínica. O que a recepção digita às 7h52 chega pronto ao laudo, à guia do convênio, ao caixa e ao repasse do médico.</p>
      <div class="acoes">${botao(zap("Olá! Quero uma demonstração do Syntra para a minha clínica."), "Pedir demonstração", "zap")}${botao(`${b}planos/#montar`, "Montar minha assinatura", "vazado")}</div>
    </div>
  </div>
</section>

<section class="historia" data-historia aria-labelledby="dia">
  <div class="palco escuro">
    <div class="caixa">
      <h2 id="dia" class="so-leitor">Um dia da Helena na clínica</h2>
      <ol class="paradas">${PARADAS.map(([h, , t, p, peca], i) => `
        <li class="parada" id="parada-${i + 1}"><div class="parada-texto"><time>${h}</time><h3>${t}</h3><p>${p}</p></div><div class="parada-peca">${peca}</div></li>`).join("")}
      </ol>
      <div class="eixo"><div class="caixa eixo-linha">${PARADAS.map(([h, n], i) => `<button type="button" style="--x:${(i / 6).toFixed(4)}" aria-label="Ir para ${h}, ${n}">${n}</button>`).join("")}<span class="impulso"></span></div></div>
    </div>
  </div>
</section>

<section class="secao">
  <div class="caixa">
    <div class="abre"><h2>O que mais pesa na sua clínica hoje?</h2><p>Escolha um problema e veja o que o Syntra faz com ele.</p></div>
    <div class="escolha">
      <div class="escolha-lista" role="tablist" aria-label="Problemas da clínica" data-abas>${PROBLEMAS.map(([id, t], i) => `<button type="button" role="tab" id="aba-${id}" aria-controls="painel-${id}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">${t}</button>`).join("")}</div>
      <div>${PROBLEMAS.map(([id, , t, p, peca, r], i) => `<div class="escolha-painel" role="tabpanel" id="painel-${id}" aria-labelledby="aba-${id}" data-cena${i ? " hidden" : ""}><div><h3>${t}</h3><p>${p}</p><a class="ligado" href="${b}${r}${r.includes("#") ? "" : "/"}">Ver como funciona</a></div>${peca}</div>`).join("")}</div>
    </div>
  </div>
</section>

<section class="secao nevoa">
  <div class="caixa">
    <div class="abre"><h2>As telas que a sua equipe vai usar.</h2><p>Fotos do sistema em funcionamento, com dados fictícios. Ele abre no navegador do computador, do tablet e do celular, e a sua equipe não instala nada.</p></div>
    ${vitrine(b)}
  </div>
</section>

<section class="secao">
  <div class="caixa">
    <div class="abre"><h2>Quatro tipos de clínica, a mesma base.</h2><p>O cadastro do paciente é um só. Os módulos entram conforme o que a clínica faz.</p></div>
    ${linhasPublicos(b, PUBLICOS)}
  </div>
</section>

<section class="secao escuro">
  <div class="caixa dupla">
    <div class="lado"><h2>O servidor pode ficar dentro da clínica.</h2>
      <p>Assim a recepção, o laudo e o caixa continuam abertos quando a internet cai. Se preferir, o Syntra roda em nuvem.</p>
      <ul class="lista"><li><strong>Dados pessoais cifrados</strong> no banco, com a chave guardada fora dele.</li><li><strong>Registro de leitura e de gravação:</strong> quem abriu, quem mudou e a que horas.</li><li><strong>Cópia todo dia,</strong> com uma segunda cópia fora do servidor e restauração testada.</li></ul>
      ${botao(`${b}seguranca/`, "Ver a segurança por dentro", "vazado")}</div>
    <div data-cena>${P.auditoria()}</div>
  </div>
</section>

<section class="secao">
  <div class="caixa dupla vira">
    <div class="lado"><h2>A troca de sistema tem ensaio.</h2>
      <p>Pacientes, laudos com foto, agenda e contas em aberto entram primeiro em um ambiente de teste. A sua equipe confere tabela por tabela antes do dia da virada, e o sistema antigo fica aberto para consulta.</p>
      ${botao(`${b}implantacao/`, "Ver as sete etapas")}</div>
    <div data-cena>${P.migracao()}</div>
  </div>
</section>

<section class="secao nevoa">
  <div class="caixa">
    <div class="abre"><h2>Assine pelo tamanho da sua clínica.</h2><p>O valor depende do número de profissionais e dos módulos escolhidos. A proposta chega pelo WhatsApp.</p></div>
    ${cartoesPlanos(b)}
  </div>
</section>

<section class="secao">
  <div class="caixa dupla torta">
    <div class="lado"><h2>Perguntas de quem está decidindo.</h2><a class="ligado" href="${b}perguntas/">Ler todas as perguntas</a></div>
    <div class="duvidas">${DUVIDAS.filter((d) => d.inicio).map((d) => `<details name="duvidas"><summary>${d.p}</summary><div class="dentro"><p>${d.r}</p></div></details>`).join("")}</div>
  </div>
</section>
${chamadaFinal(b)}`,
};

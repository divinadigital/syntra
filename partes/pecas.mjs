// Pedaços do sistema desenhados em HTML. Pessoas, valores e números fictícios.
import { ico } from "./icones.mjs";

const k = (a, classe = "desce", d) => `class="k ${classe}" style="--a:${a}${d ? `;--d:${d}` : ""}"`;
const peca = (rotulo, titulo, lado, corpo, classe = "") => `<div class="peca ${classe}" role="img" aria-label="${rotulo}">${titulo ? `<div class="peca-topo"><strong>${titulo}</strong><span>${lado}</span></div>` : ""}${corpo}</div>`;
const corpo = (x) => `<div class="peca-corpo">${x}</div>`;
const selo = (t, tipo, a, icone) => `<em ${k(a, `salta selo ${tipo}`)}>${icone ? ico(icone) : ""}${t}</em>`;
const fila = (itens) => `<ul class="fila">${itens.join("")}</ul>`;
const li = (a, esq, meio, dir, classe = "desce", mais = "") => `<li ${k(a, classe)}><span class="num">${esq}</span><b>${meio}</b>${dir}${mais}</li>`;
const pe = (t, sub) => `${t}<small>${sub}</small>`;

export const agenda = () => peca("Agenda da terça-feira, com Helena Prado às 8 horas", "Terça, 8 de dezembro", "Dra. Marina Telles", corpo(fila([
  li(.02, "07:20", "Breno Quintela", selo("Chegou", "", .1)),
  li(.14, "08:00", pe("Helena Prado", "Endoscopia digestiva alta"), selo("Confirmada", "certo", .3, "feito"), "desce foco", `<span class="selos">${selo("Preparo confirmado", "certo", .46, "feito")}${selo("Convênio autorizado", "certo", .58, "feito")}${selo("Termo: assinar na chegada", "aviso", .7, "lapis")}</span>`),
  li(.22, "08:40", "Vicente Amaral", selo("Confirmado", "certo", .4, "feito")),
  li(.3, "09:20", "Lívia Azevedo", selo("Falta confirmar", "aviso", .84, "relogio")),
])));

export const bilhete = () => peca("Totem: Helena digita o CPF e recebe a senha A014", "", "", `<div class="totem"><strong>Digite o seu CPF</strong><div class="casas">${Array.from({ length: 11 }, (_, i) => `<i style="--a:${(.04 + i * .035).toFixed(3)}"></i>`).join("")}</div><div class="fenda"></div><div class="bilhete"><span>Olá, Helena</span><b>A014</b><span>Endoscopia, sala 3</span><br><span>Aguarde a chamada na TV</span></div></div>`);

export const exame = () => peca("Seis fotos do aparelho ligadas ao exame de Helena Prado", "Helena Prado", "Exame 08:15", corpo(`<div class="fotos">${[[46, 52], [58, 44], [40, 60], [52, 38], [62, 58], [44, 46]].map(([x, y], i) => `<i ${k((.04 + i * .11).toFixed(2), "salta").replace('style="', `style="--x:${x}%;--y:${y}%;`)}></i>`).join("")}</div>${fila([
  li(.74, ico("clipe"), pe("6 fotos recebidas do aparelho", "Ligadas pelo número do exame"), selo("No laudo", "certo", .86, "feito")),
])}`));

export const laudo = () => peca("Laudo de Helena Prado revisado e liberado às 8h41", "Endoscopia digestiva alta", "Dra. Marina Telles", corpo(`<div class="carta">${["Esôfago de calibre e distensibilidade normais.", "Estômago com enantema leve no antro.", "Duodeno sem alterações até a segunda porção.", "Biópsias de antro e corpo enviadas."].map((t, i) => `<span ${k((.04 + i * .15).toFixed(2), "escreve", .15)}>${t}</span>`).join("")}</div>
  <div class="assina">${`<span ${k(.7)}><b>Helena Prado</b><br><span style="color:var(--texto-2)">Exame anterior: 03/2025</span></span>`}${selo("Liberado às 08:41", "certo", .82, "feito")}</div>`));

export const guia = () => peca("Guia do convênio conferida e pronta para o lote", "Guia do convênio", "Convênio Aurora", corpo(`${fila([
  ["Carteirinha dentro da validade", .04], ["Procedimento no código da tabela", .18], ["CID do laudo", .32], ["Autorização anexada", .46], ["Materiais usados na sala", .6],
].map(([t, a]) => li(a, ico("documento"), t, selo("Certo", "certo", a + .1, "feito"))))}<div class="soma"><span ${k(.78)}>Sem pendência</span>${selo("Pronta para o lote", "certo", .86, "enviar")}</div>`));

const recebimentos = (rotulo, linhas, liquido) => peca(rotulo, "Caixa da manhã", "12:10", corpo(`${fila(linhas.map(([hora, oque, forma, valor], i) => li((.04 + i * .16).toFixed(2), hora, pe(oque, forma), `<span class="valor">${valor}</span>`, "entra")))}<div class="soma"><span>Líquido</span><b ${k(.72, "salta")}>${liquido}</b></div>`));
export const caixa = () => recebimentos("Caixa do dia com quatro recebimentos", [
  ["08:05", "Consulta particular", "Pix", "R$ 380,00"], ["09:12", "Endoscopia particular", "Crédito em 2 vezes, taxa R$ 24,65", "R$ 825,35"],
  ["10:47", "Retorno com teste", "Débito, taxa R$ 2,38", "R$ 187,62"], ["11:30", "Sinal de cirurgia", "Pix", "R$ 1.200,00"],
], "R$ 2.592,97");
export const caixaConsultorio = () => recebimentos("Caixa do consultório com quatro recebimentos", [
  ["08:05", "Consulta particular", "Pix", "R$ 380,00"], ["09:12", "Primeira consulta", "Crédito em 2 vezes, taxa R$ 13,05", "R$ 436,95"],
  ["10:47", "Retorno com teste", "Débito, taxa R$ 2,38", "R$ 187,62"], ["11:30", "Consulta particular", "Dinheiro", "R$ 380,00"],
], "R$ 1.384,57");

export const evolucao = () => peca("Consulta de Caio Barreto com alergia, consulta e exame anteriores à vista", "Caio Barreto, 46 anos", "Consulta 14:20", corpo(fila([
  li(.04, ico("alerta"), pe("Alergia a dipirona", "Visível para todos os setores"), selo("Atenção", "erro", .16)),
  li(.22, "03/09", pe("Consulta anterior", "Retorno em 90 dias, com exame de sangue"), selo("Assinada", "certo", .34, "feito")),
  li(.4, "21/10", pe("Exame de sangue", "Arquivo anexado à ficha"), selo("Abrir", "", .52, "clipe")),
  li(.58, "Hoje", pe("Evolução em andamento", "Queixa, exame físico e conduta"), selo("Escrevendo", "aviso", .72, "lapis"), "desce foco"),
])));

export const repasse = () => peca("Repasse do dia por profissional", "Repasse do dia", "18:30", corpo(`${fila([
  ["Dra. Marina Telles", "60% do exame, 70% da consulta", "R$ 2.184,00", 88, .04], ["Dr. Otávio Linhares", "Valor fixo por procedimento", "R$ 1.650,00", 66, .24], ["Dr. Renato Salles", "Regra própria para o Convênio Vale", "R$ 1.127,50", 45, .44],
].map(([n, r, v, w, a]) => li(a, ico("estetoscopio"), pe(n, r), `<span class="valor">${v}</span>`, "desce", `<span class="barra"><i ${k(a + .08, "enche", .24).replace('style="', `style="--v:${w}%;`)}></i></span>`)))}<div class="soma"><span ${k(.78)}>Extrato pronto para cada médico</span>${selo("Conferido", "certo", .86, "feito")}</div>`));

export const glosas = () => peca("Lista de glosas com prazo de recurso", "Glosas em aberto", "Convênio Vale", corpo(fila([
  ["Guia 1.204", "Falta de documentação", "R$ 236,08", "4 dias", 86, "var(--erro)", "erro", .04], ["Guia 1.187", "Procedimento não autorizado", "R$ 218,04", "11 dias", 62, "#d97706", "aviso", .24], ["Guia 1.171", "Divergência de valor", "R$ 551,65", "23 dias", 24, "var(--azul)", "", .44],
].map(([g, m, v, d, w, c, t, a]) => li(a, ico("alerta"), pe(g, m), `<span class="valor">${v}</span>`, "desce", `<span class="selos">${selo(`Restam ${d}`, t, a + .12, "relogio")}</span><span class="barra"><i ${k(a + .08, "enche", .24).replace('style="', `style="--v:${w}%;--c:${c};`)}></i></span>`)))));

export const faltas = () => peca("Vaga das 9h20 cancelada e preenchida pela lista de espera", "Vaga das 09:20", "Dra. Marina Telles", corpo(fila([
  li(.02, "08:52", pe("Lívia Azevedo cancelou", "O horário voltou para a agenda"), selo("Vaga aberta", "aviso", .14)),
  li(.3, "08:53", pe("Lista de espera", "3 pessoas pediram este exame de manhã"), selo("3 podem vir", "", .42, "pessoas")),
  li(.56, "09:20", pe("Caio Barreto", "Encaixado pela recepção"), selo("Confirmado", "certo", .7, "feito"), "entra foco"),
  li(.8, ico("celular"), pe("Lívia Azevedo", "Cartão no funil para remarcar"), selo("Recuperar", "", .9)),
])));

export const atraso = () => peca("Laudos parados por tempo de espera", "Laudos que pedem atenção", "Hoje", corpo(`${fila([
  ["Sem laudo", "Exame feito, texto não começado", 6, 46, .04, "var(--erro)"], ["Para liberar", "Texto pronto, falta a revisão do médico", 4, 31, .22, "#d97706"], ["Biópsia sem resultado", "Material enviado há mais de 15 dias", 2, 16, .4, "var(--azul)"],
].map(([t, s, n, w, a, c]) => li(a, ico("documento"), pe(t, s), `<span class="valor">${n}</span>`, "desce", `<span class="barra"><i ${k(a + .08, "enche", .24).replace('style="', `style="--v:${w * 2}%;--c:${c};`)}></i></span>`)))}<div class="soma"><span ${k(.72)}>Mais antigo: 3 dias, Dr. Renato Salles</span>${selo("Abrir o laudo", "", .84, "documento")}</div>`));

export const extrato = () => peca("Extrato de repasse com a regra de cada linha", "Extrato de repasse", "Dra. Marina Telles", corpo(`${fila([
  li(.04, "02/12", pe("Colonoscopia, Convênio Aurora", "Pago pelo convênio R$ 640,00, regra 60%"), `<span class="valor">R$ 384,00</span>`),
  li(.2, "02/12", pe("Consulta particular", "Recebido R$ 380,00, regra 70%"), `<span class="valor">R$ 266,00</span>`),
  li(.36, "03/12", pe("Endoscopia, Convênio Vale", "Glosa em recurso, entra quando for paga"), selo("Aguardando", "aviso", .48, "relogio")),
])}<div class="soma"><span>A pagar</span><b ${k(.66, "salta")}>R$ 650,00</b></div>`));

const lotes = (rotulo, produto, sala, [primeiro, ...outros], [quem, como, saida]) => peca(rotulo, produto, sala, corpo(fila([
  li(.04, ico("alvo"), pe(...primeiro), selo("Usar primeiro", "aviso", .18), "desce foco"),
  ...outros.map(([lote, vence, saldo], i) => li((.24 + i * .16).toFixed(2), ico("arquivo"), pe(lote, vence), `<span class="valor">${saldo}</span>`)),
  li(.6, ico("feito"), pe(quem, como), selo(saida, "certo", .74)),
])));
export const validade = () => lotes("Lotes do estoque em ordem de vencimento", "Pinça de biópsia", "Sala de exames",
  [["Lote 4471", "Vence em 19 dias"], ["Lote 5102", "Vence em 7 meses", "12 un."], ["Lote 5230", "Vence em 11 meses", "20 un."]], ["Exame de Helena Prado", "Kit baixado ao encerrar o atendimento", "1 un. do 4471"]);
export const loteEstetica = () => lotes("Lotes do preenchedor em ordem de vencimento", "Ácido hialurônico, seringa", "Sala de procedimentos",
  [["Lote 2281", "Vence em 26 dias"], ["Lote 2340", "Vence em 8 meses", "6 un."], ["Lote 2352", "Vence em 14 meses", "10 un."]], ["Sessão de Lorena Moura", "Lote e pontos registrados na ficha", "1 un. do 2281"]);

export const auditoria = () => peca("Registro de quem abriu e alterou prontuários", "Registro de acessos", "Hoje", corpo(fila([
  ["08:41", "Dra. Marina Telles", "Liberou o laudo de Helena Prado", "Gravação", "certo"], ["08:44", "Recepção 2", "Abriu a ficha de Helena Prado", "Leitura", ""], ["09:03", "Faturamento", "Fechou a guia de Helena Prado", "Gravação", "certo"], ["09:10", "Médico visitante", "Tentou abrir o laudo de outro médico", "Negado", "erro"],
].map(([h, q, o, t, s], i) => li((.04 + i * .2).toFixed(2), h, pe(q, o), selo(t, s, .16 + i * .2), "entra")))));

export const migracao = () => peca("Relatório do ensaio da migração, tabela por tabela", "Ensaio da migração", "2ª rodada", corpo(fila([
  ["Pacientes", "38 repetidos viraram um cadastro só", "4.812", 100, .04], ["Laudos em PDF", "Numeração antiga mantida", "9.406", 100, .22], ["Agenda futura", "Conferida com a recepção", "327", 100, .4], ["Títulos em aberto", "2 fornecedores sem CNPJ para resolver", "61 de 63", 97, .58],
].map(([t, s, n, w, a]) => li(a, ico(w === 100 ? "feito" : "alerta"), pe(t, s), `<span class="valor">${n}</span>`, "desce", `<span class="barra"><i ${k(a + .06, "enche", .3).replace('style="', `style="--v:${w}%;--c:${w === 100 ? "var(--certo)" : "#d97706"};`)}></i></span>`)))));

export const kitSala = () => peca("Cirurgia com checklist em três momentos", "Sala 1", "Cirurgia das 09:30", corpo(`${fila([
  ["Antes da anestesia", "Identidade, lado, alergia e oxímetro", "09:33", .04], ["Antes da incisão", "Equipe, antibiótico e exames na sala", "09:48", .26], ["Antes de sair da sala", "Contagem de compressas e peças", "", .48],
].map(([t, s, h, a]) => li(a, ico("bisturi"), pe(t, s), h ? selo(h, "certo", a + .12, "feito") : selo("Agora", "aviso", a + .12, "relogio"), h ? "desce" : "desce foco")))}<div class="soma"><span ${k(.74)}>Consumo da sala</span>${selo("Vai para a conta e a guia", "", .84, "recibo")}</div>`));

export const pacote = () => peca("Pacote de sessões com fotos antes e depois", "Pacote de 6 sessões", "Lorena Moura", corpo(`${fila([
  li(.04, "1ª", pe("Avaliação e fotos iniciais", "Mapa facial com os pontos marcados"), selo("Feita", "certo", .14, "feito")),
  li(.22, "2ª", pe("Aplicação", "Lote e validade registrados"), selo("Feita", "certo", .32, "feito")),
  li(.4, "3ª", pe("Aplicação", "Quinta, 10 de dezembro, 14:00"), selo("Marcada", "", .5, "calendario"), "desce foco"),
])}<div class="soma"><span ${k(.64)}>Saldo do pacote</span><b ${k(.72, "salta")}>4 sessões</b></div>`));

/** Tela real do sistema em claro e escuro, com arrastador. */
export const comparar = (b, nome, alt) => `<figure class="moldura" data-comparar><img src="${b}telas/${nome}.webp" width="1600" height="1000" loading="lazy" decoding="async" alt="${alt}"><img class="tela-escura" src="${b}telas/${nome}-escuro.webp" width="1600" height="1000" loading="lazy" decoding="async" alt=""><input type="range" min="0" max="100" value="62" aria-label="Comparar a tela clara com a escura"><span class="puxador"></span></figure>`;

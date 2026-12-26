import { chamadaFinal, topo } from "../partes/molde.mjs";
import { ico } from "../partes/icones.mjs";
import { TELAS, vitrine } from "./inicio.mjs";

const H = '<em class="selo aviso">Em homologação</em>';
const SETORES = [["", "Todos"], ["atendimento", "Atendimento"], ["clinico", "Clínico"], ["dinheiro", "Dinheiro"], ["gestao", "Gestão"]];
const MODULOS = [
  ["agenda", "atendimento", "calendario", "Agenda e portal do paciente", "Agenda por profissional e por sala, com duração própria para cada procedimento.", ["Escala semanal, intervalos e bloqueios.", "Lista de espera que oferece a vaga de quem cancela.", "Cota diária por convênio, e cada profissional só aparece para os convênios que atende.", "Portal público onde o paciente marca dentro das regras da clínica.", `${H} Regras que se repetem toda semana, reserva da vaga pelo portal e encaixe com liberação do supervisor.`, `${H} Próximos horários livres em botões. “Marcar igual” repete o exame e o profissional da última vez.`, `${H} Lista de espera com os próximos horários de quem faz o exame e a oferta pronta para o WhatsApp.`]],
  ["recepcao", "atendimento", "pessoas", "Recepção e totem", "Quem chegou, quem espera e o que falta para entrar na sala.", ["Totem por CPF ou senha de um toque, em tablet travado.", "Chamada na TV por guichê e por sala.", "Termo de consentimento assinado no tablet.", "Impressão de senha e etiqueta.", `${H} Digitar o nome e apertar Enter abre o atendimento de quem chegou.`]],
  ["crm", "atendimento", "conversa", "CRM e funil", "Falta e retorno viram cartões para a equipe chamar.", ["Etapas do funil configuradas pela clínica.", "Busca ativa com mensagens modelo.", `${H} Conversa do WhatsApp dentro do sistema, com a agenda ao lado.`]],
  ["prontuario", "clinico", "estetoscopio", "Prontuário e prescrição", "Consulta com histórico, alergias e receitas na mesma página.", ["Evolução assinada só muda com motivo, e a versão anterior fica guardada.", "Alerta de alergia e de interação entre medicamentos.", "Receita comum, controle especial em duas vias, atestado e declaração.", `${H} Receita com certificado digital pela Memed.`, `${H} Fila do dia na ordem do trabalho. Ao concluir uma consulta, o prontuário do próximo paciente já abre.`]],
  ["laudos", "clinico", "documento", "Laudos", "Texto e fotos no papel da clínica, com frases e modelos da casa.", ["Fotos do aparelho ligadas ao exame.", "Texto em uma tela e imagens na outra.", "Biópsia acompanhada do envio ao aviso do resultado.", "Achado crítico com aviso ao médico solicitante.", "Assinatura com o certificado A1 do médico, quando a clínica liga essa opção.", `${H} Laudo falado durante o exame.`, `${H} O nome do paciente acha o exame em qualquer data, sem escolher período.`, `${H} Nos laudos por fazer, quem espera há mais tempo vem primeiro.`]],
  ["imagens", "clinico", "imagem", "Imagens e PACS", "Servidor DICOM próprio, com lista de trabalho para o aparelho.", ["Visualizador dentro do sistema, com anotação e recorte.", "A imagem encontra o laudo pelo pedido da agenda.", "Uso para consulta e documentação. Não se destina a diagnóstico primário por imagem."]],
  ["enfermagem", "clinico", "seringa", "Enfermagem e sala de exames", "Reprocessamento de endoscópios conforme a RDC 6/2013.", ["Cada aparelho ligado ao paciente e ao ciclo de limpeza.", "Dupla checagem por senha e etiqueta com QR.", "Manutenção que vira ordem de serviço e conta a pagar."]],
  ["cirurgico", "clinico", "bisturi", "Centro cirúrgico", "Mapa por sala, equipe e horário, com aviso de conflito.", ["Checklist da OMS nos três momentos.", "Ficha anestésica, recuperação e descrição assinada.", "OPME com rastreio.", "Conta da cirurgia que vira guia e repasse."]],
  ["internacao", "clinico", "clinica", "Internação", "Leitos por setor, censo e prescrição do dia.", ["Evolução de médicos, enfermagem e equipe.", "Administração dose a dose.", "Alta com sumário, feita pelo médico.", "Diárias que viram receita."]],
  ["estetica", "clinico", "estrela", "Estética", "Pacotes de sessões com mapa facial e fotos antes e depois.", ["Produto aplicado por lote.", "Anamnese com bloqueios e alertas.", "Saldo do pacote ligado ao financeiro."]],
  ["integrativa", "clinico", "folha", "Saúde integrativa", "Matriz, linha do tempo e plano terapêutico.", ["Anamnese ampliada.", "Escalas aplicadas ao longo do acompanhamento."]],
  ["faturamento", "dinheiro", "recibo", "Faturamento TISS", "A guia nasce do atendimento e só fecha sem pendência.", ["Checklist antes do envio e lote em XML.", "Demonstrativo do convênio com baixa automática.", "Glosa com motivo, prazo e recurso.", "Tabela de preços por convênio com vigência e coparticipação.", `${H} BPA do SUS.`]],
  ["financeiro", "dinheiro", "dinheiro", "Financeiro e repasse", "Contas, caixa, bancos e maquininhas com saldo.", ["Taxa de cartão descontada na hora do recebimento.", "Fluxo de caixa projetado.", "Repasse médico por regra, com simulador de exemplo antes de salvar.", "Fechamento do mês que vira conta a pagar."]],
  ["farmacia", "dinheiro", "remedio", "Farmácia e estoque", "Lote e validade por local, com o que vence antes saindo primeiro.", ["Kit do procedimento baixado no atendimento.", "Livro de controlados da Portaria 344.", "Nota de entrada lida do PDF."]],
  ["compras", "dinheiro", "nota", "Compras", "Solicitação, cotação, pedido e recebimento.", ["Aprovação por valor.", "O recebimento entra direto no estoque."]],
  ["relatorios", "gestao", "valor", "Relatórios e BI", "Mais de 180 relatórios, com busca, período e favoritos.", ["Gráfico que abre os registros por trás do número.", "Cada pessoa vê as áreas liberadas para ela.", `${H} Painel de TV com os indicadores da gestão.`]],
  ["qualidade", "gestao", "alvo", "Qualidade e segurança do paciente", "Incidente registrado, analisado e com plano de ação.", ["Notificação com ou sem identificação.", "Aviso do que precisa ir para a vigilância e o número da notificação guardado.", "Ouvidoria com prazo de resposta."]],
  ["administracao", "gestao", "cadeado", "Administração", "Unidades, usuários, permissões e aparelhos.", ["Filiais no mesmo cadastro.", "Permissão por função e por ação.", "Registro de tudo o que foi lido e gravado.", "Manual dentro do sistema."]],
];
// A tela de cada módulo: arquivo, o que ela mostra e, quando o assunto é uma janela aberta, "janela" (foto sem corte em cima e embaixo).
const TELA = {
  agenda: ["agendar", "Janela de agendar com a última visita do paciente e os próximos horários livres em botões", "janela"],
  recepcao: ["recepcao", "Recepção com os pacientes separados por etapa do atendimento"],
  crm: ["crm", "Funil com faltas e retornos para a equipe chamar"],
  prontuario: ["consultorio", "Fila do médico com quem está em atendimento, quem espera e quem ainda vai chegar"],
  laudos: ["laudos", "Lista de exames com a situação de cada laudo"],
  cirurgico: ["cirurgico", "Linha do tempo das salas e as pendências de cada cirurgia"],
  internacao: ["internacao", "Censo dos leitos por setor, com alergias e previsão de alta"],
  faturamento: ["cobranca", "Cobrança dos convênios por tempo de atraso e lotes aguardando retorno"],
  financeiro: ["dre", "Resultado do mês com receita, custos e margem"],
  farmacia: ["farmacia", "Painel da farmácia com o que pede ação e os números do estoque"],
  compras: ["compras", "Compras da solicitação ao recebimento"],
  relatorios: ["bi", "Indicadores do mês e gráficos de doze meses"],
};
export default {
  rota: "plataforma", nome: "Plataforma",
  titulo: "Plataforma: os 18 módulos do Syntra para clínicas",
  descricao: "Conheça os 18 módulos do Syntra: agenda, recepção, laudos, prontuário, faturamento TISS, financeiro, farmácia, centro cirúrgico, internação e BI.",
  mensagem: "Olá! Vi os módulos do Syntra e quero uma demonstração.",
  corpo: (b) => `
${topo({ titulo: "Dezoito módulos, um cadastro de paciente.", texto: "Cada módulo é contratado separado. A clínica usa o que precisa e liga os outros depois, com os mesmos dados." })}
<section class="secao">
  <div class="caixa">
    <div class="filtro" role="group" aria-label="Filtrar por setor" data-filtro>${SETORES.map(([v, t], i) => `<button type="button" value="${v}" aria-pressed="${i === 0}">${t}</button>`).join("")}<span class="so-leitor" aria-live="polite" data-quantos></span></div>
    <div class="modulos">${MODULOS.map(([id, s, i, n, r, l]) => `<details id="${id}" data-setor="${s}" style="view-transition-name:m-${id}"><summary>${ico(i)}<span>${n}</span><small>${r}</small></summary><div class="dentro"><ul class="lista">${l.map((x) => `<li>${x}</li>`).join("")}</ul>${TELA[id] ? `<div class="recorte ${TELA[id][2] ?? ""}"><img src="${b}telas/${TELA[id][0]}.webp" width="1600" height="1000" loading="lazy" decoding="async" alt="${TELA[id][1]}"></div>` : ""}</div></details>`).join("")}</div>
    <p class="nota" style="margin-top:28px">Em homologação: pronto e testado, à espera da próxima atualização nas clínicas. Perguntamos o que você precisa no primeiro dia e dizemos o que já está liberado.</p>
  </div>
</section>
<section class="secao nevoa"><div class="caixa"><div class="abre"><h2>Veja por dentro.</h2><p>Telas do sistema com dados fictícios, no tema claro e no escuro.</p></div>${vitrine(b, TELAS)}</div></section>
${chamadaFinal(b, { titulo: "Diga por qual setor quer começar.", texto: "A ordem mais comum é agenda e recepção, depois laudos, faturamento e financeiro. A sua pode ser outra.", mensagem: "Olá! Vi os módulos do Syntra e quero uma demonstração." })}`,
};

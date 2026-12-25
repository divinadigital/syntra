import * as P from "./pecas.mjs";

/** Os quatro públicos. A mesma lista alimenta a página inicial, "Para quem é" e cada página própria. */
export const PUBLICOS = [
  {
    rota: "consultorios", nome: "Consultórios", foto: "consultorio", alt: "Consultório médico claro, com mesa, duas cadeiras e maca",
    resumo: "Agenda, prontuário, receita e caixa para quem atende com equipe pequena.",
    h1: "O consultório inteiro na mesma tela.", chapeu: "Da marcação ao recibo, cada etapa abre a próxima. Quem atende sozinho não precisa de um programa para cada tarefa.",
    descricao: "Sistema para consultório médico: agenda com portal do paciente, prontuário, receita, atestado e caixa. Peça uma demonstração do Syntra.",
    blocos: [
      ["O paciente pede o horário e você confirma.", "Pelo portal, ele marca dentro da antecedência e da janela que você definiu. O pedido aparece na agenda para a recepção confirmar.", P.agenda()],
      ["O histórico abre junto com a consulta.", "Evoluções, exames, alergias e receitas anteriores ficam ao lado do texto de hoje. A evolução assinada só é corrigida com motivo, e o texto anterior fica guardado.", P.evolucao()],
      ["O recibo sai com o pagamento.", "Pix, cartão e dinheiro entram no caixa do dia. A taxa da maquininha é descontada na hora e o fechamento mostra a diferença, se houver.", P.caixaConsultorio()],
    ],
    primeiro: ["Agenda e portal do paciente", "Prontuário, receita e atestado", "Caixa e contas"], plano: "consultorio",
  },
  {
    rota: "exames-de-imagem", nome: "Imagem e endoscopia", foto: "exames", alt: "Sala de exames com monitor, aparelho e maca",
    resumo: "Foto do aparelho, laudo com frases da casa e entrega com o papel da clínica.",
    h1: "A foto sai do aparelho e entra no laudo.", chapeu: "Ultrassom, endoscopia e colonoscopia com as imagens ligadas ao paciente certo, laudo na mesma tela e guia pronta no fim do exame.",
    descricao: "Sistema para clínica de imagem e endoscopia: fotos por pasta, XML ou DICOM, laudo, biópsias e guia TISS. Conheça o Syntra.",
    blocos: [
      ["Cada imagem no exame certo.", "O Syntra lê a pasta do equipamento, o XML ou o DICOM. Foto que chega sem exame vai para uma fila de conferência e ninguém perde a captura.", P.exame()],
      ["O que está parado aparece no painel.", "Sem laudo, para liberar e biópsia sem resultado, com os dias de espera de cada um. O paciente com vigilância vencida entra na lista de contato.", P.atraso()],
      ["A guia fecha com o laudo.", "O procedimento feito, o CID e os materiais seguem para a guia TISS. O checklist confere a tabela do convênio antes do lote.", P.guia()],
    ],
    aviso: "As imagens exibidas destinam-se a consulta e documentação; o diagnóstico é realizado no equipamento de origem e pela avaliação do profissional. Não se destina a diagnóstico primário por imagem.",
    primeiro: ["Laudos e imagens", "Agenda com preparo por exame", "Faturamento TISS"], plano: "clinica",
  },
  {
    rota: "estetica", nome: "Estética", foto: "estetica", alt: "Sala de procedimentos estéticos com cadeira e armário claro",
    resumo: "Pacotes de sessões, mapa facial, fotos antes e depois e lote de cada produto.",
    h1: "Cada sessão do pacote com data, foto e lote.", chapeu: "A equipe sabe quantas sessões restam, onde foi aplicado e qual produto foi usado. O antes e o depois ficam na mesma ficha.",
    descricao: "Sistema para clínica de estética: pacotes de sessões, mapa facial, fotos antes e depois, lote e validade. Veja o Syntra em uma demonstração.",
    blocos: [
      ["O saldo do pacote não depende de caderno.", "Cada sessão feita desconta do pacote vendido. O sistema sugere a data da próxima, e a venda do pacote já entra no financeiro.", P.pacote()],
      ["O produto aplicado fica registrado.", "Lote, validade e quantidade entram na ficha e saem do estoque. O lote que vence antes é o primeiro da lista.", P.loteEstetica()],
      ["Quem sumiu volta para a agenda.", "A falta vira um cartão no funil, com telefone, procedimento e a data. A equipe sabe quem chamar hoje.", P.faltas()],
    ],
    primeiro: ["Agenda e recepção", "Estética com pacotes e fotos", "Farmácia e estoque"], plano: "clinica",
  },
  {
    rota: "hospital-dia", nome: "Hospital-dia e centro cirúrgico", foto: "hospital-dia", alt: "Corredor de hospital-dia com porta de centro cirúrgico ao fundo",
    resumo: "Mapa de salas, checklist da OMS, OPME, leitos e conta que vira guia.",
    h1: "Da sala de cirurgia para a conta, sem redigitar.", chapeu: "O que a equipe registra na sala segue para a farmácia, para a guia e para o repasse. A direção acompanha ocupação, atraso e cancelamento no mesmo dia.",
    descricao: "Sistema para hospital-dia e centro cirúrgico: mapa de salas, checklist de cirurgia segura, OPME, leitos e faturamento. Conheça o Syntra.",
    blocos: [
      ["O checklist acontece na hora da cirurgia.", "Os três momentos da OMS são marcados na sala, com nome e horário. A alergia aparece em destaque, e o jejum é conferido ainda no preparo.", P.kitSala()],
      ["O consumo da sala chega à guia.", "O kit do procedimento, a OPME e o que foi usado a mais saem do estoque e entram na conta. A guia sai com os códigos do convênio.", P.guia()],
      ["Cada médico vê o que tem a receber.", "Cirurgião, auxiliar e anestesista têm regra própria. O extrato mostra o que o convênio pagou e o que ainda está em recurso.", P.extrato()],
    ],
    primeiro: ["Centro cirúrgico e internação", "Farmácia e enfermagem", "Faturamento e repasse"], plano: "hospital-dia",
  },
];

export const foto = (b, p, cls = "foto", carga = "lazy") => `<img class="${cls}" src="${b}fotos/${p.foto}.webp" width="1200" height="960" loading="${carga}" decoding="async" alt="${p.alt}">`;
export const linhasPublicos = (b, l) => `<div class="publicos">${l.map((p) => `<a href="${b}para-quem/${p.rota}/"><h3>${p.nome.replace(/ (\S+)$/, "&nbsp;$1")}</h3><p>${p.resumo}</p><img src="${b}fotos/${p.foto}-p.webp" width="800" height="500" loading="lazy" decoding="async" alt=""></a>`).join("")}</div>`;

import { botao, chamadaFinal, topo, zap } from "../partes/molde.mjs";
import * as P from "../partes/pecas.mjs";

const H = '<em class="selo aviso">Em homologação</em>', OK = '<em class="selo certo">Pronto</em>';
const seguranca = {
  rota: "seguranca", nome: "Segurança e LGPD",
  titulo: "Segurança e LGPD no Syntra: acesso, registro, cifra e cópias",
  descricao: "Dados pessoais cifrados no banco, registro de quem abriu cada prontuário, permissão por função e cópia diária testada. Veja a segurança do Syntra.",
  mensagem: "Olá! Quero entender a segurança e a LGPD no Syntra.",
  corpo: (b) => `
${topo({ titulo: "Quem abriu, quando abriu e o que mudou.", texto: "Prontuário é dado sensível. No Syntra, leitura e gravação deixam registro, e ninguém consegue editar esse registro.", lado: `<div data-cena style="width:100%">${P.auditoria()}</div>` })}
<section class="secao"><div class="caixa dupla torta"><h2>Cada pessoa vê o que a função permite.</h2><ul class="lista">
  <li><strong>Permissão por função e por ação.</strong> A recepção marca e recebe, e o faturamento fecha guias sem abrir a evolução.</li>
  <li><strong>Médico restrito aos próprios pacientes,</strong> quando a clínica quiser assim.</li>
  <li><strong>Bloqueio depois de cinco senhas erradas</strong> e saída automática com 30 minutos parado.</li>
  <li><strong>Segunda etapa no acesso.</strong> Cada pessoa liga na própria conta, com o aplicativo de códigos do celular.</li>
  <li><strong>PIN em ações delicadas,</strong> como dupla checagem e liberação.</li>
  <li><strong>Acesso encerrado na hora</strong> quando alguém sai da equipe.</li></ul></div></section>
<section class="secao nevoa"><div class="caixa dupla torta"><h2>Os dados pessoais ficam cifrados no banco.</h2><div class="lado"><p>CPF, telefone, endereço, carteirinha do convênio, alergias e respostas da anamnese são gravados cifrados, e a chave fica fora do banco. Com o servidor na clínica, quem guarda a chave é a clínica. Na nuvem, ela fica no servidor que hospeda o sistema. O próprio banco separa uma clínica da outra: uma consulta fora da permissão volta vazia.</p><p>A inteligência artificial que sugere texto vem desligada. Se a clínica quiser usar, escolhe entre um modelo no próprio servidor e um serviço externo, que recebe o texto sem nome, documento nem contato. O médico revisa e assina, e o uso fica registrado.</p></div></div></section>
<section class="secao"><div class="caixa dupla torta"><h2>Cópia todo dia, com volta testada.</h2><ul class="lista"><li><strong>Uma cópia no servidor e outra fora dele,</strong> com restauração ensaiada.</li><li><strong>Verificação de saúde a cada cinco minutos,</strong> com aviso quando algo para.</li><li><strong>Atualização só com autorização da clínica,</strong> cópia antes e caminho de volta.</li><li><strong>Saída livre.</strong> Se o contrato acabar, a clínica leva o banco em formato aberto, com fotos e arquivos.</li></ul></div></section>
<section class="secao nevoa"><div class="caixa"><div class="abre"><h2>O que a lei pede e onde está.</h2><p>O sistema cobre a parte dele. A conformidade depende também dos processos da clínica.</p></div><div class="quadro-rola" tabindex="0" role="region" aria-label="Exigências da lei e recursos do Syntra"><table><thead><tr><th>Exigência</th><th>No Syntra</th></tr></thead><tbody>
  <tr><td>LGPD, art. 37: registro das operações com dados</td><td>Registro de leitura e de gravação, com pessoa, hora e computador</td></tr>
  <tr><td>LGPD, art. 46: medidas de segurança</td><td>Cifra, permissão por ação, segunda etapa e bloqueio por tentativas</td></tr>
  <tr><td>LGPD, art. 11: dados sensíveis de saúde</td><td>Termos assinados no tablet e guardados na ficha</td></tr>
  <tr><td>Lei 13.787: guarda do prontuário por 20 anos</td><td>Evolução assinada e versão de laudo não se apagam, e a cópia diária vai para fora do servidor</td></tr>
  <tr><td>RDC 6/2013: reprocessamento de endoscópios</td><td>Aparelho ligado ao paciente e ao ciclo, com dupla checagem</td></tr></tbody></table></div></div></section>
${chamadaFinal(b, { titulo: "Traga as perguntas do seu jurídico.", texto: "Mostramos o registro de acessos, as permissões e a cópia de segurança funcionando.", mensagem: "Olá! Quero entender a segurança e a LGPD no Syntra." })}`,
};
const ETAPAS = [["Levantamento", "Ouvimos cada setor: quem faz o quê, com quais convênios, em quais aparelhos."], ["Ambiente", "O servidor é preparado na clínica ou na nuvem, com endereço próprio e cópia diária ligada."], ["Cadastros e regras", "Agendas, tabelas de preço, modelos de laudo, permissões e regras de repasse entram antes dos dados."], ["Ensaio da migração", "Os dados do sistema atual são carregados em um ambiente separado. Sai um relatório por tabela, e a carga é repetida até fechar."], ["Treinamento por função", "Recepção, enfermagem, médicos, faturamento e gestão treinam cada um na própria tela."], ["Virada", "Entram os dados mais recentes e a clínica passa a atender no Syntra. O sistema antigo fica aberto para consulta."], ["Ajuste fino", "Nas duas primeiras semanas acertamos modelos, atalhos e regras com a equipe usando de verdade."]];
const implantacao = {
  rota: "implantacao", nome: "Implantação e migração",
  titulo: "Implantação e migração de dados para o Syntra",
  descricao: "Como a clínica troca de sistema: levantamento, ensaio da migração, treinamento por função e virada. Veja o que vem do sistema antigo para o Syntra.",
  mensagem: "Olá! Quero saber como migrar o meu sistema atual para o Syntra.",
  corpo: (b) => `
${topo({ titulo: "Trocar de sistema com ensaio antes da estreia.", texto: "A carga dos dados é repetida em um ambiente separado até a sua equipe aprovar. A clínica segue atendendo no sistema atual.", lado: `<div data-cena style="width:100%">${P.migracao()}</div>` })}
<section class="secao"><div class="caixa"><div class="abre"><h2>As sete etapas.</h2></div><ol class="etapas">${ETAPAS.map(([t, x]) => `<li><h3>${t}</h3><p>${x}</p></li>`).join("")}</ol></div></section>
<section class="secao nevoa"><div class="caixa"><div class="abre"><h2>O que vem do sistema antigo.</h2><p>Já existe leitura para SQL Server, Firebird, XML e pasta de aparelho. Outro banco é avaliado antes da proposta.</p></div><div class="dupla" style="align-items:start"><ul class="lista"><li><strong>Pacientes,</strong> com os repetidos unidos em um cadastro.</li><li><strong>Laudos com o PDF original e o texto,</strong> mantendo o número antigo.</li><li><strong>Agenda futura e histórico de atendimentos.</strong></li><li><strong>Médicos, convênios e tabelas de preço.</strong></li><li><strong>Guias, contas em aberto e estoque por lote.</strong></li></ul><div class="lado"><h3>O que fica no sistema antigo</h3><p>Configurações de tela, registros técnicos e documentos que não pertencem a nenhum paciente. Eles continuam acessíveis na consulta ao sistema antigo.</p>${botao(zap("Olá! Quero saber se o Syntra lê os dados do meu sistema atual. Uso o sistema: "), "Perguntar sobre o meu sistema", "zap")}</div></div></div></section>
${chamadaFinal(b, { titulo: "Conte qual sistema vocês usam hoje.", texto: "Com o nome do sistema e o tipo de banco, dizemos o que dá para trazer antes de você decidir.", mensagem: "Olá! Quero saber como migrar o meu sistema atual para o Syntra." })}`,
};
const GRUPOS = [
  ["Aparelhos de exame", [["Pasta do equipamento", "A foto salva pelo aparelho entra no exame do paciente.", OK], ["XML", "O pedido e o resultado trocados por arquivo.", OK], ["DICOM", "Servidor de imagens e lista de trabalho próprios. Confirmamos com o seu aparelho na implantação.", OK], ["Laudos em Word e RTF", "O texto do arquivo entra no exame do paciente certo.", OK]]],
  ["Convênios, prefeitura e SUS", [["TISS", "Lote em XML e demonstrativo com baixa. O envio é direto quando o convênio oferece.", OK], ["Nota fiscal de serviço", "Padrão nacional ou intermediário, conforme a prefeitura. Precisa ser homologada com o certificado da clínica.", '<em class="selo">Depende da prefeitura</em>'], ["BPA do SUS", "Arquivo no leiaute oficial, com a tabela SIGTAP.", H]]],
  ["Paciente e receita", [["Portal do paciente", "Marcação pela internet dentro das regras da clínica.", OK], ["WhatsApp", "Conversa dentro do sistema, com agenda e funil ao lado.", H], ["Memed", "Receita com certificado digital.", H]]],
  ["Gestão e avisos", [["Planilha e PDF", "Os relatórios saem em PDF e em planilha.", OK], ["Telegram", "Aviso para o responsável quando algo para.", OK], ["Nota do fornecedor", "A entrada do estoque lê o PDF da nota.", OK], ["Aplicativo Android", "Trava o tablet no totem e liga as TVs de chamada.", OK]]],
];
const integracoes = {
  rota: "integracoes", nome: "Integrações",
  titulo: "Integrações do Syntra: aparelhos, TISS, nota fiscal e WhatsApp",
  descricao: "Veja com o que o Syntra se conecta: aparelhos por pasta, XML e DICOM, convênios por TISS, nota fiscal, portal do paciente, WhatsApp e Memed.",
  mensagem: "Olá! Quero saber se o Syntra se conecta com os meus aparelhos e convênios.",
  corpo: (b) => `
${topo({ titulo: "O Syntra conversa com o que você já tem.", texto: "Aparelho, convênio, prefeitura e fornecedor. Cada conexão mostra em que pé está hoje." })}
${GRUPOS.map(([t, l], i) => `<section class="secao${i % 2 ? " nevoa" : ""}"${i % 2 ? "" : ""}><div class="caixa dupla torta" style="align-items:start"><h2>${t}</h2><div class="publicos ligacoes">${l.map(([n, x, s]) => `<div><h3>${n}</h3><p>${x}</p>${s}</div>`).join("")}${i ? "" : `<p class="nota" style="margin-top:20px">As imagens exibidas destinam-se a consulta e documentação; o diagnóstico é realizado no equipamento de origem e pela avaliação do profissional. Não se destina a diagnóstico primário por imagem.</p>`}</div></div></section>`).join("")}
${chamadaFinal(b, { titulo: "Mande a marca e o modelo do seu aparelho.", texto: "Respondemos por qual caminho a imagem entra no laudo.", mensagem: "Olá! Quero saber se o Syntra se conecta com os meus aparelhos. Tenho: " })}`,
};
export default [seguranca, implantacao, integracoes];

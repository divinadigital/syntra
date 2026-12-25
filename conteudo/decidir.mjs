import { botao, chamadaFinal, SITE_URL, topo, zap } from "../partes/molde.mjs";
import { ico } from "../partes/icones.mjs";
import { DUVIDAS } from "../partes/duvidas.mjs";
import { cartoesPlanos, MODULOS_VENDA, PLANOS } from "../partes/planos.mjs";

const opcao = (tipo, nome, valor, marcado, extra = "") => `<label class="opcao"><input type="${tipo}" name="${nome}" value="${valor}"${marcado ? " checked" : ""} ${extra}><span>${valor}</span></label>`;
const grupo = (titulo, itens) => `<fieldset><legend>${titulo}</legend><div class="opcoes">${itens}</div></fieldset>`;
const planos = {
  rota: "planos", nome: "Planos",
  titulo: "Planos do Syntra: assine pelo tamanho da sua clínica",
  descricao: "Consultório, clínica ou hospital-dia: escolha o porte, marque os módulos e receba a proposta do Syntra pelo WhatsApp.",
  mensagem: "Olá! Quero uma proposta para assinar o Syntra.",
  corpo: (b) => `
${topo({ titulo: "Assine pelo tamanho da sua clínica.", texto: "O valor depende do número de profissionais e dos módulos escolhidos. Monte a assinatura e receba a proposta pelo WhatsApp." })}
<section class="secao"><div class="caixa"><h2 class="so-leitor">Os três planos</h2>${cartoesPlanos(b, true)}</div></section>
<section class="secao nevoa" id="montar"><div class="caixa"><div class="abre"><h2>Monte a sua assinatura.</h2><p>Já marcamos o que costuma entrar em cada porte. Tire ou acrescente à vontade.</p></div>
  <form class="montador" data-montador><div>
    ${grupo("Qual é o porte?", PLANOS.map((p, i) => opcao("radio", "porte", p.nome, i === 1, `data-chave="${p.chave}" data-mods="${p.mods.join("|")}"`)).join(""))}
    ${grupo("Quantos profissionais atendem?", ["1", "2 a 5", "6 a 15", "16 ou mais"].map((v, i) => opcao("radio", "profissionais", v, i === 1)).join(""))}
    ${grupo("Quais módulos?", MODULOS_VENDA.map((m) => opcao("checkbox", "modulo", m)).join(""))}
    ${grupo("Atende convênio?", ["Convênio e particular", "Só particular", "Também SUS"].map((v, i) => opcao("radio", "convenio", v, i === 0)).join(""))}
    ${grupo("O que usa hoje?", ["Um sistema", "Vários sistemas", "Planilha e papel", "Clínica nova"].map((v, i) => opcao("radio", "atual", v, i === 0)).join(""))}
    ${grupo("Onde quer rodar?", ["Servidor na clínica", "Nuvem", "Ainda não sei"].map((v, i) => opcao("radio", "onde", v, i === 2)).join(""))}
  </div><div class="resultado"><h3>A sua mensagem</h3><div class="conversa" data-mensagem aria-live="polite"></div>${botao(zap("Olá! Quero assinar o Syntra. Pode me enviar a proposta?"), "Pedir a proposta", "zap", "data-envia-plano")}<p>O botão abre o WhatsApp com esse texto. Você revisa e envia.</p></div></form></div></section>
<section class="secao"><div class="caixa"><div class="abre"><h2>O que cada porte costuma ligar.</h2><p>É um ponto de partida: qualquer módulo entra em qualquer porte.</p></div><div class="quadro-rola" tabindex="0" role="region" aria-label="Módulos de cada porte"><table><thead><tr><th>Módulo</th>${PLANOS.map((p) => `<th>${p.nome}</th>`).join("")}</tr></thead><tbody>${MODULOS_VENDA.map((m) => `<tr><td>${m}</td>${PLANOS.map((p) => `<td>${p.mods.includes(m) ? `${ico("feito")}<span class="so-leitor">Costuma entrar</span>` : "Se precisar"}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div></section>
${chamadaFinal(b, { titulo: "Prefere falar antes de montar?", texto: "Diga quantos profissionais atendem e o que mais incomoda hoje. Ajudamos a escolher por onde começar.", mensagem: "Olá! Quero ajuda para escolher os módulos do Syntra." })}`,
};

const CHECK = [
  ["Dados", [["De quem são os dados e em que formato saem?", "Sem uma resposta escrita, trocar de sistema de novo pode custar o histórico.", "São da clínica e saem em banco aberto, com fotos e arquivos."], ["O sistema registra quem abriu cada prontuário?", "Saber quem mudou é diferente de saber quem leu.", "Registra leitura e gravação, com pessoa e hora."], ["Onde fica a cópia de segurança, e quando foi restaurada?", "Cópia que nunca foi restaurada é só uma esperança.", "Cópia diária, outra fora do servidor e restauração ensaiada."], ["Quem guarda a chave dos dados cifrados?", "Quem tem a chave consegue ler os dados.", "Com o servidor na clínica, a própria clínica. Na nuvem, ela fica no servidor que hospeda o sistema."]]],
  ["Dia a dia", [["O que acontece quando a internet cai?", "A recepção não pode parar com a sala cheia.", "Com servidor na clínica, agenda, recepção, laudo e caixa continuam."], ["O paciente é cadastrado quantas vezes?", "Cada cadastro repetido vira erro na guia.", "Uma vez, para todos os módulos."], ["As fotos do aparelho entram sozinhas no laudo?", "Peça para ver com o modelo do seu equipamento.", "Entram por pasta, XML ou DICOM."], ["Funciona no tablet e no celular?", "Médico e gestor raramente estão na mesma mesa.", "Abre no navegador dos três."]]],
  ["Dinheiro", [["A guia fecha com pendência?", "Guia incompleta volta como glosa.", "Não fecha enquanto o checklist tiver pendência."], ["Como a glosa é acompanhada?", "Recurso tem prazo, e planilha não avisa.", "Lista com motivo, valor e dias restantes."], ["O médico consegue conferir o repasse?", "Repasse sem extrato vira discussão todo mês.", "O extrato mostra o atendimento e a regra de cada linha."], ["A taxa do cartão é descontada sozinha?", "O saldo do sistema precisa bater com o do banco.", "Sim, por bandeira e parcela."]]],
  ["Troca", [["Existe ensaio da migração?", "O primeiro teste não pode ser no dia da virada.", "A carga é repetida em ambiente separado até fechar."], ["O número antigo dos laudos é mantido?", "Paciente volta com o papel antigo na mão.", "É mantido."], ["O sistema antigo fica disponível?", "Sempre falta conferir alguma coisa.", "Fica em modo de consulta."], ["O treinamento é por função?", "Uma aula única não serve para recepção e médico.", "É dividido por função, com manual dentro do sistema."]]],
  ["Contrato", [["Posso contratar por módulo?", "Pagar pelo que não usa encarece o começo.", "Cada módulo é contratado separado."], ["Quem autoriza as atualizações?", "Mudança de tela em dia cheio atrapalha a equipe.", "A clínica autoriza, com cópia antes e caminho de volta."], ["O que está pronto e o que é promessa?", "Peça a lista por escrito.", "O site marca o que está em homologação."], ["O que o sistema não faz?", "Um fornecedor que não sabe responder também não vai avisar.", "Pronto-socorro, UTI, teleconsulta e diagnóstico primário por imagem."]]],
];
const comoEscolher = {
  rota: "como-escolher", nome: "Como escolher um sistema",
  titulo: "Como escolher um sistema para clínica: 20 perguntas antes de assinar",
  descricao: "Vinte perguntas para comparar sistemas de gestão para clínicas: dados, internet, glosa, migração e contrato. Marque, imprima e leve para a reunião.",
  mensagem: "Olá! Estou comparando sistemas para a minha clínica.",
  corpo: (b) => `
${topo({ titulo: "Vinte perguntas para fazer antes de assinar qualquer sistema.", texto: "Valem para o Syntra e para os outros. Marque as que já foram respondidas e leve a lista impressa para a reunião." })}
<section class="secao" data-checklist><div class="caixa"><p class="so-impressao">Syntra, sistema de gestão para clínicas. WhatsApp (48) 99622-5170. ${SITE_URL}</p><div class="progresso"><span data-marcadas aria-live="polite">0 de 20 respondidas</span><span class="acoes"><button type="button" class="botao vazado pequeno" data-imprime><span>Imprimir<span class="so-largo"> a lista</span></span></button>${botao(zap("Olá! Estou comparando sistemas para a minha clínica."), "Enviar as marcadas", "zap pequeno", "data-envia-lista").replace('class="botao zap pequeno"', 'class="botao zap pequeno"')}</span></div>
${CHECK.map(([g, l]) => `<div class="dupla torta" style="align-items:start;padding-top:56px"><h2>${g}</h2><div class="perguntas-lista">${l.map(([p, q, s]) => `<label><input type="checkbox" value="${p}"><span>${p}</span><small>${q}</small><small><b>No Syntra:</b> ${s}</small></label>`).join("")}</div></div>`).join("")}</div></section>
${chamadaFinal(b, { titulo: "Faça as vinte perguntas para nós.", texto: "A demonstração serve para isso: você pergunta, e a resposta aparece na tela.", mensagem: "Olá! Quero fazer as 20 perguntas do site na demonstração do Syntra." })}`,
};
const grupos = [...new Set(DUVIDAS.map((d) => d.g))];
const perguntas = {
  rota: "perguntas", nome: "Perguntas frequentes",
  titulo: "Perguntas frequentes sobre o Syntra",
  descricao: "Preço, módulos, migração, internet, aparelhos, segurança e inteligência artificial: respostas diretas sobre o sistema Syntra para clínicas.",
  dados: [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: DUVIDAS.map((d) => ({ "@type": "Question", name: d.p, acceptedAnswer: { "@type": "Answer", text: d.r } })) }],
  corpo: (b) => `
${topo({ titulo: "Perguntas de quem está decidindo.", texto: "Se a sua não estiver aqui, mande pelo WhatsApp." })}
${grupos.map((g, i) => `<section class="secao${i % 2 ? " nevoa" : ""}"><div class="caixa dupla torta" style="align-items:start"><h2>${g}</h2><div class="duvidas">${DUVIDAS.filter((d) => d.g === g).map((d) => `<details><summary>${d.p}</summary><div class="dentro"><p>${d.r}</p></div></details>`).join("")}</div></div></section>`).join("")}
${chamadaFinal(b)}`,
};
const demonstracao = {
  rota: "demonstracao", nome: "Pedir demonstração",
  titulo: "Peça uma demonstração do Syntra pelo WhatsApp",
  descricao: "Escolha o que quer ver no Syntra, o tipo da sua clínica e o melhor horário. O pedido de demonstração vai pronto pelo WhatsApp.",
  corpo: (b) => `
${topo({ titulo: "Escolha o que quer ver e chame no WhatsApp.", texto: "A demonstração segue as suas escolhas. Quanto mais parecido com o seu dia, mais útil ela fica." })}
<section class="secao"><div class="caixa"><h2 class="so-leitor">Monte o seu pedido</h2><form class="montador" data-demo><div>
  ${grupo("Tipo de clínica", ["Consultório", "Imagem e endoscopia", "Estética", "Hospital-dia", "Outro"].map((v, i) => opcao("radio", "tipo", v, i === 0)).join(""))}
  ${grupo("O que você quer ver", ["Agenda e recepção", "Laudo com fotos", "Guia TISS e glosa", "Caixa e repasse", "Estoque e farmácia", "Centro cirúrgico", "Painéis da gestão", "Migração dos dados", "Segurança e LGPD"].map((v, i) => opcao("checkbox", "ver", v, i === 0)).join(""))}
  ${grupo("Melhor horário", ["Manhã", "Tarde", "Fim do dia"].map((v, i) => opcao("radio", "hora", v, i === 0)).join(""))}
</div><div class="resultado"><h3>A sua mensagem</h3><div class="conversa" data-mensagem aria-live="polite"></div>${botao(zap("Olá! Quero uma demonstração do Syntra."), "Enviar pelo WhatsApp", "zap", "data-envia-demo")}<p>O botão abre o WhatsApp com esse texto. Você revisa e envia.</p></div></form></div></section>
<section class="secao nevoa"><div class="caixa"><div class="abre"><h2>O que acontece depois.</h2></div><ol class="etapas"><li><h3>Combinamos o horário</h3><p>Com quem você quiser acompanhando: sócios, faturamento, recepção.</p></li><li><h3>Você vê o sistema funcionando</h3><p>Com dados fictícios e um dia parecido com o da sua clínica. Pode interromper e pedir outra tela.</p></li><li><h3>Você recebe a proposta</h3><p>Com os módulos que fizeram sentido e o que dá para trazer do sistema atual.</p></li></ol></div></section>`,
};
const privacidade = {
  rota: "privacidade", nome: "Privacidade",
  titulo: "Privacidade no site do Syntra",
  descricao: "O site do Syntra não usa cookies nem rastreadores. Veja o que acontece quando você clica no WhatsApp e como a hospedagem funciona.",
  corpo: (b) => `
${topo({ titulo: "Este site não coleta os seus dados.", texto: "Sem cookies, sem rastreadores e sem formulário que grave informação." })}
<section class="secao"><div class="caixa dupla torta" style="align-items:start"><h2>Em detalhes.</h2><div class="lado">
  <h3>O que você digita aqui</h3><p>A conta da página de gestão, a montagem da assinatura e a lista de perguntas funcionam dentro do seu navegador. Ao fechar a página, tudo some.</p>
  <h3>Quando você clica no WhatsApp</h3><p>O texto montado abre no seu aplicativo e só é enviado se você enviar. A partir daí valem as regras de privacidade do WhatsApp, e usamos o seu número para responder ao pedido.</p>
  <h3>Hospedagem</h3><p>O site fica no GitHub Pages, que registra o endereço IP das visitas por segurança. Letras e imagens saem do próprio site.</p>
  <h3>Dados de pacientes</h3><p>Nenhum dado de paciente aparece aqui. Nomes, valores e telas são fictícios. Por favor, não envie dados de pacientes pelo WhatsApp de vendas.</p>
  <h3>Falar conosco</h3><p>Para perguntar sobre os seus dados ou pedir que a conversa seja apagada, chame no WhatsApp do rodapé.</p></div></div></section>`,
};
const perdida = {
  rota: "404", nome: "Página não encontrada", titulo: "Página não encontrada | Syntra", descricao: "O endereço pode ter mudado.",
  corpo: (b) => `${topo({ titulo: "Esta página não existe.", texto: "O endereço pode ter mudado. Volte ao início ou veja os módulos do sistema.", acoes: `${botao(b, "Ir para o início")}${botao(`${b}plataforma/`, "Ver a plataforma", "vazado")}` })}`,
};
export default [planos, comoEscolher, perguntas, demonstracao, privacidade, perdida];

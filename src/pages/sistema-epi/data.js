// Toda funcionalidade citada aqui existe no SGEPI hoje. Não acrescente promessas que o produto não cumpre
// (ex.: "validade jurídica total", "zera multa").

export const problemsData = [
  {
    title: 'Auto de infração na fiscalização',
    desc: 'O auditor pede o comprovante de entrega de EPI de um colaborador específico. A ficha não está na pasta, ou está sem assinatura. Isso vira autuação.',
  },
  {
    title: 'Processo trabalhista sem defesa',
    desc: 'Ex-funcionário pede adicional de insalubridade alegando que nunca recebeu protetor auricular. Sem a ficha assinada, com data e CA do equipamento, a empresa não tem como provar o contrário.',
  },
  {
    title: 'EPI vencido na mão do trabalhador',
    desc: 'CA vencido ou lote fora da validade entregue sem ninguém perceber. Em caso de acidente, o problema deixa de ser só administrativo.',
  },
];

export const stepsData = [
  {
    title: 'Entrada por nota fiscal e lote',
    desc: 'Lance a NF do fornecedor com lote, data de fabricação e validade de cada item. O estoque passa a ser controlado lote a lote.',
  },
  {
    title: 'Entrega com assinatura na hora',
    desc: 'O TST seleciona o colaborador, os EPIs e o tamanho. O trabalhador assina com o dedo na tela do celular ou tablet, ou a entrega é confirmada por foto. Cada registro recebe um token de auditoria único.',
  },
  {
    title: 'Ficha de EPI em PDF, sempre disponível',
    desc: 'A ficha sai com colaborador, função, departamento, EPIs entregues, código de barras e assinatura. Pronta para imprimir, anexar no processo ou mostrar ao auditor.',
  },
];

export const benefitsData = [
  {
    publico: 'Técnico de Segurança do Trabalho',
    itens: [
      'Entrega registrada em menos tempo do que levaria para achar a ficha de papel.',
      'Histórico de cada colaborador: o que recebeu, quando, quanto e o que devolveu.',
      'Devoluções, trocas e descartes também com assinatura e motivo registrado.',
    ],
  },
  {
    publico: 'RH e Jurídico',
    itens: [
      'Ficha de EPI em PDF por entrega, pronta para instruir a defesa.',
      'Token de auditoria em cada entrega e devolução.',
      'Nada é apagado: cancelamentos ficam registrados com o usuário que fez a operação.',
    ],
  },
  {
    publico: 'Dono da empresa e gestão',
    itens: [
      'Estoque por lote: o lote que vence primeiro sai primeiro.',
      'O sistema bloqueia a entrega de lote com validade vencida.',
      'Painel com alertas, movimentação e valor estimado em estoque.',
      'Perfis de acesso: quem administra e quem só registra entregas.',
    ],
  },
  {
    publico: 'Equipes em campo: frigorífico, obra, fábrica',
    itens: [
      'Funciona no navegador do celular e do tablet, sem instalar aplicativo.',
      'Importação de departamentos, funções e fornecedores por planilha Excel.',
      'Cada empresa acessa pelo seu próprio endereço, com dados isolados.',
    ],
  },
];

export const guaranteesData = [
  { text: 'Assinaturas armazenadas em nuvem, vinculadas ao registro da entrega.' },
  { text: 'Backup automático do banco de dados em nuvem.' },
  { text: 'Senhas protegidas com criptografia argon2id e login individual.' },
  { text: 'Dados de cada empresa isolados dos demais clientes.' },
];

export const faqData = [
  {
    question: 'A assinatura eletrônica vale como comprovante?',
    answer: 'A NR-6 admite o registro do fornecimento de EPI por livros, fichas ou sistema eletrônico. O SGEPI guarda a assinatura do trabalhador, a data, os itens entregues e um token de auditoria para cada registro. Recomendamos validar o procedimento com o seu jurídico.',
  },
  {
    question: 'Preciso instalar algum aplicativo?',
    answer: 'Não. O SGEPI roda no navegador do computador, celular ou tablet.',
  },
  {
    question: 'E se o trabalhador não conseguir assinar na tela?',
    answer: 'A entrega pode ser confirmada por foto, tirada pela câmera do próprio dispositivo.',
  },
  {
    question: 'Já tenho tudo em planilha. Perco esse trabalho?',
    answer: 'Não. Departamentos, funções e fornecedores podem ser importados por planilha Excel.',
  },
  {
    question: 'Quantos colaboradores posso cadastrar?',
    answer: 'Até 30 no Essencial, 100 no Profissional e 300 no Empresa. Acima disso, o preço é sob consulta. Durante o teste grátis a gente ajuda você a escolher o plano certo.',
  },
  {
    question: 'Como funciona o teste grátis?',
    answer: 'Você chama a gente no WhatsApp, liberamos o acesso da sua empresa e você usa o SGEPI por 14 dias com os seus EPIs e colaboradores. Não pedimos cartão: se não contratar, o acesso é encerrado e nada é cobrado.',
  },
];

// Preço de fundador: atualizar à mão a cada empresa que fechar (0 esconde a oferta)
export const vagasFundador = 10;

export const planosData = [
  { nome: 'Essencial', preco: 79, fundador: 47, itens: ['Até 30 colaboradores', '3 usuários', '1 unidade'] },
  { nome: 'Profissional', preco: 149, fundador: 89, itens: ['Até 100 colaboradores', '10 usuários', '1 unidade'], destaque: true },
  { nome: 'Empresa', preco: 299, fundador: 179, itens: ['Até 300 colaboradores', 'Usuários ilimitados', 'Até 5 unidades'] },
];

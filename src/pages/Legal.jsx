import { useEffect } from 'react';
import SectionTitle from '../components/SectionTitle';

const EMAIL = 'contato@radaptech.com.br';
const ATUALIZADO = '7 de dezembro de 2026';

// Cada seção: [título, itens]. Item string = parágrafo; item array = lista.
const privacidade = [
  ['Quem somos', [
    `A RadapTech é responsável pelo site radaptech.com.br, pela consulta de CA em ca.radaptech.com.br e pelo SGEPI, sistema de gestão e entrega de EPIs. Dúvidas ou pedidos sobre seus dados: ${EMAIL} ou WhatsApp (34) 99897-2788.`,
  ]],
  ['Nosso papel em cada caso', [
    'No site e na consulta de CA, a RadapTech decide como os dados são tratados (controladora, na linguagem da LGPD).',
    'No SGEPI, quem decide é a empresa cliente: ela cadastra os seus colaboradores e é a controladora desses dados. A RadapTech é a operadora: guarda e processa os dados só para prestar o serviço, conforme as instruções do cliente e estes termos.',
  ]],
  ['Dados coletados no site', [
    'O site não tem cadastro nem formulário que guarde dados. Os botões de contato abrem uma conversa no WhatsApp, que segue as regras de privacidade do próprio WhatsApp.',
    'Usamos o Google Analytics para medir o resultado dos anúncios e melhorar o site. Ele registra, por meio de cookies, as páginas visitadas, o tipo de aparelho e navegador, a cidade aproximada, de onde veio a visita e os cliques nos botões de contato. Não recebemos seu nome nem seu e-mail por ele.',
    'Você pode bloquear cookies nas configurações do navegador ou instalar o complemento de desativação do Google Analytics. O site continua funcionando normalmente.',
  ]],
  ['Dados guardados no SGEPI', [
    [
      'Da empresa cliente: razão social, nome fantasia, CNPJ, responsável, e-mail, telefone e logotipo.',
      'Dos usuários do sistema: nome, e-mail e senha. A senha é guardada com hash (argon2id), nunca em texto legível.',
      'Dos colaboradores: nome, CPF, matrícula, função, departamento e unidade.',
      'Das entregas e devoluções: EPIs, quantidades, datas, a assinatura feita na tela pelo colaborador e um código de verificação da ficha.',
    ],
  ]],
  ['Para que usamos', [
    'Para prestar o serviço contratado (registrar entregas, gerar fichas de EPI, controlar estoque e mostrar alertas), dar suporte, cobrar, manter o sistema seguro e cumprir obrigações legais. Não vendemos dados e não os usamos para publicidade.',
    'O registro de entrega de EPI é uma obrigação do empregador pela NR-6. Por isso a empresa cliente trata os dados dos seus colaboradores para cumprir essa obrigação.',
  ]],
  ['Com quem compartilhamos', [
    'Só com os fornecedores necessários para o serviço funcionar:',
    [
      'Railway: servidores e banco de dados do SGEPI.',
      'Supabase: arquivos, como assinaturas e logotipos.',
      'Cloudflare: rede, proteção e cópias de segurança.',
      'Resend: envio de e-mails do sistema, como a recuperação de senha.',
      'Google: medição de visitas no site (Google Analytics) e fontes do site (Google Fonts).',
    ],
    'Alguns desses fornecedores guardam dados fora do Brasil, com as garantias de proteção previstas em seus contratos. Também entregamos dados a autoridades quando a lei ou uma ordem judicial exigir.',
  ]],
  ['Como protegemos', [
    'Conexão sempre criptografada (HTTPS), senhas com hash, separação dos dados de cada empresa, sessões de acesso que expiram e cópias de segurança diárias do banco de dados.',
  ]],
  ['Por quanto tempo guardamos', [
    'Enquanto o contrato ou o teste grátis estiver ativo. Quando terminar, a empresa pode pedir a exportação dos seus dados em até 30 dias. Depois disso, apagamos os dados em até 90 dias, exceto o que a lei nos obrigar a manter. As cópias de segurança são substituídas com o tempo e também deixam de existir.',
    'A ficha de EPI é um documento que o empregador precisa guardar. Antes de encerrar o contrato, exporte as fichas que sua empresa precisar manter.',
  ]],
  ['Seus direitos', [
    'Pela LGPD, você pode pedir: confirmação de que tratamos seus dados, acesso, correção, anonimização ou exclusão de dados desnecessários, portabilidade, informação sobre com quem compartilhamos e revogação de consentimento.',
    `Se você é colaborador de uma empresa que usa o SGEPI, faça o pedido à sua empresa, que é a responsável pelos seus dados. Se o pedido chegar até nós, encaminhamos para ela. Nos demais casos, escreva para ${EMAIL}.`,
  ]],
  ['Cookies', [
    'No site: cookies do Google Analytics, para medição. No SGEPI: apenas o cookie de sessão, necessário para manter você conectado.',
  ]],
  ['Mudanças nesta política', [
    'Podemos atualizar esta política. A data da última versão fica no topo da página; mudanças importantes serão avisadas aos clientes.',
  ]],
];

const termos = [
  ['O serviço', [
    'O SGEPI é um sistema web, oferecido pela RadapTech por assinatura, para registrar entregas e devoluções de EPI com assinatura digital, gerar fichas de EPI e controlar estoque. Ao usar o SGEPI, a empresa cliente e seus usuários aceitam estes termos e a Política de Privacidade.',
  ]],
  ['Teste grátis', [
    'O teste grátis dura 14 dias, sem cartão de crédito, e é liberado pela nossa equipe. Ao fim do prazo, se o plano não for contratado, o acesso é bloqueado e nada é cobrado. Os dados do teste seguem as regras de exclusão da Política de Privacidade.',
  ]],
  ['Contas e acesso', [
    'A empresa cliente cria e controla os usuários da sua conta e responde pelo que eles fazem no sistema. Cada usuário deve manter a própria senha em segredo e nos avisar se suspeitar de acesso indevido.',
  ]],
  ['Responsabilidades da empresa cliente', [
    [
      'Cadastrar informações verdadeiras e mantê-las atualizadas.',
      'Ter base legal para tratar os dados dos seus colaboradores e informá-los sobre esse tratamento.',
      'Usar o sistema de acordo com a lei.',
    ],
    'O SGEPI é uma ferramenta de registro. Fornecer o EPI adequado, treinar os colaboradores e fiscalizar o uso, como pede a NR-6, continua sendo obrigação do empregador. Os dados de CA vêm da base pública do Ministério do Trabalho e devem ser conferidos.',
  ]],
  ['Planos e pagamento', [
    'Os valores e limites (colaboradores, usuários e unidades) são os do plano contratado, cobrados por mês. Se o pagamento atrasar, podemos suspender o acesso depois de avisar. Não há fidelidade: o cliente pode cancelar quando quiser, e o cancelamento vale ao fim do período já pago.',
  ]],
  ['Disponibilidade', [
    'Trabalhamos para manter o SGEPI no ar o tempo todo, mas podem ocorrer manutenções e falhas. Manutenções programadas serão feitas, sempre que possível, fora do horário comercial.',
  ]],
  ['Propriedade', [
    'O software SGEPI pertence à RadapTech. Os dados cadastrados pertencem à empresa cliente, que pode exportá-los enquanto o contrato estiver ativo e no prazo previsto na Política de Privacidade.',
  ]],
  ['Limite de responsabilidade', [
    'A RadapTech não responde por danos indiretos, lucros cessantes ou multas decorrentes de informações cadastradas incorretamente ou do descumprimento de obrigações do cliente. Em qualquer caso, a responsabilidade da RadapTech fica limitada ao valor pago pelo cliente nos 12 meses anteriores ao fato.',
  ]],
  ['Encerramento', [
    'Qualquer das partes pode encerrar o contrato a qualquer momento. A RadapTech pode suspender ou encerrar a conta em caso de uso ilegal ou de violação destes termos.',
  ]],
  ['Disposições gerais', [
    'Estes termos podem ser atualizados; mudanças importantes serão avisadas aos clientes com antecedência. Valem as leis do Brasil.',
  ]],
];

function Pagina({ titulo, secoes }) {
  useEffect(() => {
    window.scrollTo(0, 0);
    const anterior = document.title;
    document.title = `${titulo} | RadapTech`;
    return () => { document.title = anterior; };
  }, [titulo]);

  return (
    <section className="bg-white pb-20 pt-32 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle as="h1" title={titulo} text={`Atualizado em ${ATUALIZADO}.`} />
        <div className="mt-12 max-w-[65ch] border-t-2 border-tinta">
          {secoes.map(([nome, itens]) => (
            <div key={nome} className="border-b border-linha py-8">
              <h2 className="titulo text-2xl">{nome}</h2>
              {itens.map((item, i) => Array.isArray(item) ? (
                <ul key={i} className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
                  {item.map((li) => <li key={li}>{li}</li>)}
                </ul>
              ) : (
                <p key={i} className="mt-4 leading-relaxed">{item}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export const Privacidade = () => <Pagina titulo="Política de Privacidade" secoes={privacidade} />;
export const Termos = () => <Pagina titulo="Termos de Uso do SGEPI" secoes={termos} />;

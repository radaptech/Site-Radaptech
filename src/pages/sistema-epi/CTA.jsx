import { Rocket } from 'lucide-react';
import { WHATSAPP_TESTE_EPI } from '../../contato';
import { botaoPrimario } from '../../components/botoes';

const CTA = () => (
  <section id="demonstracao" className="fita border-b border-white/10 py-20 text-white sm:py-24">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:px-8">
      <div>
        <h2 className="titulo text-3xl sm:text-5xl">Deixe a ficha de EPI pronta antes da próxima fiscalização.</h2>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-white/75">
          Teste grátis por 14 dias com os seus próprios EPIs e colaboradores: registre entregas com assinatura e gere a ficha de EPI de qualquer colaborador em segundos.
        </p>
      </div>
      <div className="lg:justify-self-end">
        <a href={WHATSAPP_TESTE_EPI} target="_blank" rel="noopener noreferrer" className={`${botaoPrimario} foco-claro`}>
          <Rocket className="h-5 w-5" aria-hidden="true" />
          Testar grátis por 14 dias
        </a>
        <p className="mt-4 max-w-xs text-sm text-white/70">Sem cartão e sem compromisso. O acesso é liberado pelo WhatsApp.</p>
      </div>
    </div>
  </section>
);

export default CTA;

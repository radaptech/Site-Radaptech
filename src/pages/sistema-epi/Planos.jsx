import { Check } from 'lucide-react';
import SectionTitle from '../../components/SectionTitle';
import { botaoPrimario } from '../../components/botoes';
import { linkWhatsapp } from '../../contato';
import { planosData, vagasFundador } from './data';

const Planos = () => (
  <section id="planos" className="bg-white py-20 sm:py-28">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionTitle
        title="Planos e preços"
        text="Todos os planos têm o SGEPI completo. O que muda é o tamanho da empresa. Comece pelo teste grátis de 14 dias."
      />

      {vagasFundador > 0 && (
        <p className="fita mt-10 rounded-[3px] px-5 py-4 leading-relaxed text-white">
          <strong>Preço de fundador:</strong> as 10 primeiras empresas pagam 40% a menos nos primeiros 12 meses, em troca
          de um depoimento sobre o SGEPI. <strong>Restam {vagasFundador} de 10 vagas.</strong>
        </p>
      )}

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {planosData.map(({ nome, preco, fundador, itens, destaque }) => (
          <article
            key={nome}
            className={`flex flex-col rounded-[3px] border-2 p-6 ${destaque ? 'border-azul' : 'border-linha'}`}
          >
            <h3 className="titulo text-2xl text-tinta">{nome}</h3>
            <p className="mt-4 text-tinta">
              <span className="text-4xl font-bold [font-stretch:90%]">R$ {preco}</span>
              <span className="text-mudo">/mês</span>
            </p>
            {vagasFundador > 0 && (
              <p className="mt-1 text-sm font-semibold text-azul">R$ {fundador}/mês com o preço de fundador</p>
            )}
            <ul className="mt-6 flex-1 border-t-2 border-tinta">
              {itens.map((item) => (
                <li key={item} className="flex gap-3 border-b border-linha py-3 text-tinta">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-azul" strokeWidth={2.5} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={linkWhatsapp(`Olá! Vi o site do SGEPI e quero fazer o teste grátis de 14 dias do plano ${nome}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${botaoPrimario} mt-6`}
            >
              Testar grátis o {nome}
            </a>
          </article>
        ))}
      </div>

      <p className="mt-8 max-w-[70ch] leading-relaxed text-mudo">
        Acima de 300 colaboradores, o preço é sob consulta. Sem taxa de implantação. No plano anual você paga 10 meses e
        usa 12.
      </p>
    </div>
  </section>
);

export default Planos;

import { useRef, useState } from 'react';
import { Play, X } from 'lucide-react';
import SectionTitle from '../../components/SectionTitle';

// Os vídeos de cada parte do sistema numa grade; o clique abre o vídeo numa janela (<dialog>) por cima da página.
// arquivo: nome em public/videos (mp4 e jpg, gravados em e2e/videos no repositório do SGEPI).
const videos = [
  { arquivo: 'sgepi-cadastro-ca', titulo: 'O EPI cadastrado pelo número do CA', duracao: '1:20', falada: '1 minuto e 20 segundos' },
  { arquivo: 'sgepi-entrega-assinatura', titulo: 'A entrega assinada com o dedo, sem papel', duracao: '1:12', falada: '1 minuto e 12 segundos' },
  { arquivo: 'sgepi-ficha-pdf', titulo: 'A ficha de EPI pronta para a fiscalização', duracao: '1:23', falada: '1 minuto e 23 segundos' },
  { arquivo: 'sgepi-estoque-lote-ca', titulo: 'EPI com CA vencido não sai do almoxarifado', duracao: '1:43', falada: '1 minuto e 43 segundos' },
  { arquivo: 'sgepi-painel', titulo: 'Quanto custa o EPI e quem está sem ele', duracao: '1:16', falada: '1 minuto e 16 segundos' },
];

const Videos = () => {
  const janela = useRef(null);
  const [aberto, setAberto] = useState(null);

  const abrir = (v) => {
    setAberto(v);
    janela.current.showModal();
  };

  return (
    <section id="videos" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Veja cada parte em detalhe."
          text="Vídeos curtos, gravados no próprio sistema, de cada etapa: do cadastro pelo CA ao painel de custos."
        />
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((v) => (
            <li key={v.arquivo}>
              <button
                type="button"
                onClick={() => abrir(v)}
                className="foco group block w-full text-left"
                aria-label={`Assistir: ${v.titulo} (${v.falada})`}
              >
                <span className="relative block overflow-hidden rounded-md border border-linha bg-tinta">
                  <img
                    src={`/videos/${v.arquivo}.jpg`}
                    alt=""
                    loading="lazy"
                    className="aspect-video w-full object-cover opacity-80 transition-opacity group-hover:opacity-95"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex items-center gap-2 rounded-[3px] bg-azul px-4 py-3 font-bold text-white shadow-lg [font-stretch:90%]">
                      <Play className="h-5 w-5 fill-white" aria-hidden="true" />
                      {v.duracao}
                    </span>
                  </span>
                </span>
                <span className="titulo mt-4 block text-xl text-tinta group-hover:text-azul">{v.titulo}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={janela}
        onClose={() => setAberto(null)}
        onClick={(e) => e.target === janela.current && janela.current.close()}
        className="m-auto w-[min(92vw,1100px)] max-w-none bg-transparent p-0 backdrop:bg-tinta/85"
        aria-label={aberto?.titulo}
      >
        {aberto && (
          <div>
            <button
              type="button"
              onClick={() => janela.current.close()}
              className="foco mb-3 ml-auto flex items-center gap-1 rounded-[3px] px-2 py-1 font-semibold text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" /> Fechar
            </button>
            <video
              key={aberto.arquivo}
              className="aspect-video w-full rounded-md bg-tinta shadow-2xl"
              src={`/videos/${aberto.arquivo}.mp4`}
              poster={`/videos/${aberto.arquivo}.jpg`}
              controls
              autoPlay
              playsInline
            >
              Seu navegador não reproduz vídeo. <a href={`/videos/${aberto.arquivo}.mp4`}>Baixe o vídeo</a>.
            </video>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default Videos;

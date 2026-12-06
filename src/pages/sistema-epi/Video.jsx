import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import SectionTitle from '../../components/SectionTitle';

// Vídeo de visão geral, gravado no sistema com uma empresa fictícia (e2e/videos no repositório do SGEPI).
// A capa é uma tela do sistema: sem o botão grande, ela parece só uma imagem.
const Video = () => {
  const video = useRef(null);
  const [tocando, setTocando] = useState(false);

  return (
    <section id="video" className="bg-forro py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Veja o SGEPI funcionando em pouco mais de um minuto."
          text="Do cadastro do EPI pelo número do CA até a ficha em PDF, passando pela entrega com assinatura do trabalhador."
        />
        <div className="relative mt-12 max-w-5xl">
          <video
            ref={video}
            className="aspect-video w-full rounded-md border border-linha bg-tinta shadow-lg"
            src="/videos/sgepi-visao-geral.mp4"
            poster="/videos/sgepi-visao-geral.jpg"
            controls={tocando}
            preload="none"
            playsInline
            onPlay={() => setTocando(true)}
          >
            Seu navegador não reproduz vídeo. <a href="/videos/sgepi-visao-geral.mp4">Baixe o vídeo</a>.
          </video>
          {!tocando && (
            <button
              type="button"
              onClick={() => video.current.play()}
              className="foco absolute inset-0 flex items-center justify-center rounded-md bg-tinta/35 transition-colors hover:bg-tinta/25"
              aria-label="Assistir ao vídeo do SGEPI (1 minuto e 20 segundos)"
            >
              <span className="flex items-center gap-3 rounded-[3px] bg-azul px-6 py-4 text-lg font-bold text-white shadow-lg [font-stretch:90%]">
                <Play className="h-6 w-6 fill-white" aria-hidden="true" />
                Assistir · 1:20
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Video;

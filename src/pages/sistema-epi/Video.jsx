import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import SectionTitle from '../../components/SectionTitle';

// Vídeos gravados no sistema com uma empresa fictícia (e2e/videos no repositório do SGEPI).
// A capa é uma tela do sistema: sem o botão grande, ela parece só uma imagem.
// arquivo: nome em public/videos (mp4 e jpg); duracao: "1:20"; duracaoFalada: para o leitor de tela.
const Video = ({ id = 'video', arquivo, titulo, texto, duracao, duracaoFalada, fundo = 'bg-forro' }) => {
  const video = useRef(null);
  const [tocando, setTocando] = useState(false);

  return (
    <section id={id} className={`${fundo} py-20 sm:py-28`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title={titulo}
          text={texto}
        />
        <div className="relative mt-12 max-w-5xl">
          <video
            ref={video}
            className="aspect-video w-full rounded-md border border-linha bg-tinta shadow-lg"
            src={`/videos/${arquivo}.mp4`}
            poster={`/videos/${arquivo}.jpg`}
            controls={tocando}
            preload="none"
            playsInline
            onPlay={() => setTocando(true)}
          >
            Seu navegador não reproduz vídeo. <a href={`/videos/${arquivo}.mp4`}>Baixe o vídeo</a>.
          </video>
          {!tocando && (
            <button
              type="button"
              onClick={() => video.current.play()}
              className="foco absolute inset-0 flex items-center justify-center rounded-md bg-tinta/35 transition-colors hover:bg-tinta/25"
              aria-label={`Assistir ao vídeo do SGEPI (${duracaoFalada})`}
            >
              <span className="flex items-center gap-3 rounded-[3px] bg-azul px-6 py-4 text-lg font-bold text-white shadow-lg [font-stretch:90%]">
                <Play className="h-6 w-6 fill-white" aria-hidden="true" />
                Assistir · {duracao}
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Video;

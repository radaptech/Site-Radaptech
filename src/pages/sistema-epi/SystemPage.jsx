import { useEffect } from 'react';
import HeroSystem from './HeroSystem';
import Video from './Video';
import Problems from './Problems';
import ComoFunciona from './ComoFunciona';
import Dashboard from './Dashboard';
import Benefits from './Benefits';
import Mobile from './Mobile';
import FAQ from './FAQ';
import CTA from './CTA';

const SystemPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const tituloAnterior = document.title;
    document.title = 'SGEPI | Gestão e entrega de EPIs com assinatura digital | RadapTech';
    return () => {
      document.title = tituloAnterior;
    };
  }, []);

  return (
    <>
      <HeroSystem />
      <Video
        arquivo="sgepi-visao-geral"
        titulo="Veja o SGEPI funcionando em pouco mais de um minuto."
        texto="Do cadastro do EPI pelo número do CA até a ficha em PDF, passando pela entrega com assinatura do trabalhador."
        duracao="1:20"
        duracaoFalada="1 minuto e 20 segundos"
      />
      <Problems />
      <ComoFunciona />
      <Dashboard />
      <Video
        id="video-painel"
        arquivo="sgepi-painel-alertas"
        titulo="Quanto custa o EPI da sua empresa, e quem está sem ele."
        texto="Custo por mês e por departamento, funcionário sem o kit da função, CA vencendo, troca periódica atrasada e estoque no mínimo, tudo na primeira tela."
        duracao="1:16"
        duracaoFalada="1 minuto e 16 segundos"
      />
      <Video
        id="video-estoque"
        arquivo="sgepi-estoque-lote-ca"
        titulo="EPI com CA vencido não sai do almoxarifado."
        texto="Entrada pela nota fiscal com lote e validade, a entrega saindo sempre do lote que vence primeiro e o bloqueio automático do EPI com CA vencido."
        duracao="1:43"
        duracaoFalada="1 minuto e 43 segundos"
        fundo="bg-white"
      />
      <Benefits />
      <Mobile />
      <FAQ />
      <CTA />
    </>
  );
};

export default SystemPage;

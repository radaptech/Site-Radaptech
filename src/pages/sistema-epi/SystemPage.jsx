import { useEffect } from 'react';
import HeroSystem from './HeroSystem';
import Video from './Video';
import Videos from './Videos';
import Problems from './Problems';
import ComoFunciona from './ComoFunciona';
import Dashboard from './Dashboard';
import Benefits from './Benefits';
import Mobile from './Mobile';
import Planos from './Planos';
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
      <Benefits />
      <Videos />
      <Mobile />
      <Planos />
      <FAQ />
      <CTA />
    </>
  );
};

export default SystemPage;

import { Link } from 'react-router-dom'
import Logo from './Logo'
import { MessageCircle, Search } from 'lucide-react'
import { WHATSAPP_CONTATOS } from '../contato'

function Footer() {
  return (
    <footer className="fita py-8 text-sm text-white/70">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <Logo />
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
          <a
            href="https://ca.radaptech.com.br/ca"
            className="foco foco-claro inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <Search className="h-4 w-4 text-ciano" aria-hidden="true" />
            Consulta de CA grátis
          </a>
          {WHATSAPP_CONTATOS.map(({ nome, exibicao, link }) => (
            <a
              key={nome}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="foco foco-claro inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <MessageCircle className="h-4 w-4 text-ciano" aria-hidden="true" />
              {nome} <span className="font-mono">{exibicao}</span>
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-2 md:pr-16">
          <p>© {new Date().getFullYear()} RadapTech</p>
          <p className="flex gap-4">
            <Link to="/privacidade" className="foco foco-claro transition-colors hover:text-white">Privacidade</Link>
            <Link to="/termos" className="foco foco-claro transition-colors hover:text-white">Termos de uso</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

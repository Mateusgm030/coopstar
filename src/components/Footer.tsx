import { Heart } from "lucide-react";
import { site } from "../data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-brand/20 bg-brand text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-sm font-bold text-white">{site.name}</p>
            <p className="mt-1 text-xs text-white/80">{site.address}</p>
            <p className="mt-1 text-xs text-white/80">
              {site.phone} · {site.phone2} · {site.email}
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs text-white/80">
            <a href="#inicio" className="transition-colors hover:text-white">
              Início
            </a>
            <a href="#sobre" className="transition-colors hover:text-white">
              Sobre
            </a>
            <a href="#servicos" className="transition-colors hover:text-white">
              Serviços
            </a>
            <a href="#contato" className="transition-colors hover:text-white">
              Contato
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/20 pt-6 sm:flex-row">
          <p className="text-center text-xs text-white/70">
            © {year} {site.name} — Todos os direitos reservados.
          </p>
          <p className="inline-flex items-center gap-1 text-xs text-white/70">
            Desenvolvido com{" "}
            <Heart aria-hidden className="h-3 w-3 fill-white text-white" />
            <a
              href="https://www.estudiocriarte.com.br/promohotsite"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white transition-colors hover:text-white/90"
            >
              Estúdio Criarte
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

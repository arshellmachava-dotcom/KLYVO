import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer id="contacto" className="border-t border-white/15 bg-[#1203BE] text-white py-12">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/15">
          <div className="md:col-span-5 space-y-3">
            <BrandLogo size="sm" />
            <p className="text-sm text-white/80 max-w-md leading-relaxed">
              Klyvo — Knowledge, Logic, Yield, Visual, Open. Sites, web apps, logotipos,
              conteúdo mensal, redes sociais e tráfego pago.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5 text-sm text-white/85">
            <span className="font-display text-xs font-semibold text-white/70">
              Navegação
            </span>
            <a href="#pilares" className="hover:text-white transition-colors w-fit">
              K.L.Y.V.O.
            </a>
            <a href="#institucional" className="hover:text-white transition-colors w-fit">
              Identidade
            </a>
            <a href="#servicos" className="hover:text-white transition-colors w-fit">
              Serviços
            </a>
            <a href="#precos" className="hover:text-white transition-colors w-fit">
              Tabela de Preços
            </a>
            <a href="#contacto" className="hover:text-white transition-colors w-fit">
              Contacto
            </a>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2.5 text-sm text-white/90">
            <span className="font-display text-xs font-semibold text-white/70">
              Informações de Contacto
            </span>
            <a
              href="mailto:Klyvo.mz@gmail.com"
              className="hover:text-white underline underline-offset-4 w-fit"
            >
              Klyvo.mz@gmail.com
            </a>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <a
                href="tel:+258869314426"
                className="font-mono tabular-nums hover:text-white underline underline-offset-4"
              >
                869314426
              </a>
              <span className="text-white/60">·</span>
              <a
                href="https://wa.me/258869314426"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4"
              >
                WhatsApp
              </a>
              <span className="text-white/60">/</span>
              <a
                href="tel:+258869314426"
                className="hover:text-white underline underline-offset-4"
              >
                Chamada
              </a>
            </div>
            <a
              href="https://klyvo.company"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm hover:text-white underline underline-offset-4 w-fit"
            >
              klyvo.company
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/75">
          <span>© 2026 Klyvo. Todos os direitos reservados.</span>
          <span>Knowledge · Logic · Yield · Visual · Open</span>
        </div>
      </div>
    </footer>
  );
}

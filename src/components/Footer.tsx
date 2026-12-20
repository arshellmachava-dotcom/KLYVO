import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-[#1203BE] text-white py-12">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div className="space-y-3">
            <BrandLogo size="sm" />
            <p className="text-sm text-white/80 max-w-md">
              Klyvo — Knowledge, Logic, Yield, Visual, Open. Sites, web apps, logotipos,
              conteúdo mensal, redes sociais e tráfego pago.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-8 text-sm text-white/85">
            <a href="#pilares" className="hover:text-white transition-colors">
              K.L.Y.V.O.
            </a>
            <a href="#servicos" className="hover:text-white transition-colors">
              Serviços
            </a>
            <a href="#projetos" className="hover:text-white transition-colors">
              Projetos
            </a>
            <a href="#orcamento" className="hover:text-white transition-colors">
              Orçamento
            </a>
            <a
              href="mailto:contato@klyvo.com"
              className="font-semibold text-white underline underline-offset-4"
            >
              contato@klyvo.com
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

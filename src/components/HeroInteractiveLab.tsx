import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { KLYVO_PILLARS } from '../data/studioData';

interface HeroInteractiveLabProps {
  onOpenAboutFounder: () => void;
}

const PRINCIPAL_SERVICES = [
  {
    number: '01',
    title: 'Criação de Websites',
    description: 'Desenvolvimento de sites profissionais e institucionais.',
  },
  {
    number: '02',
    title: 'Design de Logótipos',
    description: 'Criação de identidades visuais e marcas.',
  },
  {
    number: '03',
    title: 'Desenvolvimento de Apps e Web Apps',
    description: 'Criação de aplicações e plataformas digitais.',
  },
  {
    number: '04',
    title: 'Tráfego Pago',
    description: 'Gestão de campanhas publicitárias e anúncios.',
  },
  {
    number: '05',
    title: 'Gestão de Redes Sociais',
    description: 'Administração e gestão de páginas empresariais.',
  },
  {
    number: '06',
    title: 'Criação de Conteúdo',
    description: 'Produção de conteúdos visuais, publicitários e institucionais.',
  },
] as const;

export function HeroInteractiveLab({ onOpenAboutFounder }: HeroInteractiveLabProps) {
  const [selectedServiceIdx, setSelectedServiceIdx] = useState<number>(0);
  const [activePillarIdx, setActivePillarIdx] = useState(0);

  const activeService = PRINCIPAL_SERVICES[selectedServiceIdx];
  const activePillar = KLYVO_PILLARS[activePillarIdx];

  const whatsappMessage = encodeURIComponent(
    `Olá Klyvo! Gostaria de saber mais sobre ${activeService.title} e solicitar um orçamento.`,
  );
  const whatsappHref = `https://wa.me/258869314426?text=${whatsappMessage}`;

  return (
    <section id="topo" className="bg-[#1203BE] text-white pt-10 pb-14 lg:pt-14 lg:pb-20">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Two-column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Proposition & Two Translucent Action Buttons */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-white/80 tracking-normal mb-5">
                Knowledge <span aria-hidden="true">·</span> Logic <span aria-hidden="true">·</span>{' '}
                Yield <span aria-hidden="true">·</span> Visual <span aria-hidden="true">·</span>{' '}
                Open
              </p>

              <h1
                className="font-display font-bold tracking-tight text-white text-balance leading-[1.06]"
                style={{ fontSize: 'clamp(2.25rem, 3.85vw, 3.55rem)' }}
              >
                Sites, web apps e crescimento digital guiados por lógica e retorno.
              </h1>

              <p className="mt-6 text-base lg:text-[17px] leading-relaxed text-white/85 max-w-[52ch]">
                Da criação de logótipos, sites e web apps à gestão de redes sociais, planeamento
                mensal de conteúdos e tráfego pago: unimos engenharia, visual forte e estratégia
                comercial sob o mesmo teto.
              </p>

              {/* Two Translucent Buttons: Saber Acerca + Green WhatsApp */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenAboutFounder}
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-white/35 bg-white/15 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/25 hover:border-white/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Saber Acerca
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-[#25D366]/60 bg-[#25D366]/20 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#25D366]/35 hover:border-[#25D366]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] whitespace-nowrap shrink-0"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current shrink-0"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 14.08c-.24.69-1.42 1.32-1.97 1.4-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.64-.08.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.12.07.7-.17 1.39Z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/20 flex items-center justify-between gap-4 text-xs text-white/75">
              <span>Código proprietário, design autoral e tráfego orientado a lucro</span>
              <span className="font-mono tabular-nums text-white font-medium whitespace-nowrap">
                Klyvo Digital
              </span>
            </div>
          </div>

          {/* Right Column: Klyvo Solutions & Principais Serviços Showcase */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 flex flex-col justify-between rounded-2xl border border-white/20 bg-white text-[#0A026E] p-6 sm:p-8">
              <div>
                <p className="text-sm sm:text-base leading-relaxed text-[#0A026E] font-medium">
                  A Klyvo oferece soluções digitais e criativas, ajudando empresas, marcas e
                  empreendedores a fortalecer a sua presença no mercado e desenvolver os seus
                  negócios.
                </p>

                <div className="mt-6 pt-5 border-t border-[#D8DBF8]">
                  <h2 className="font-display text-sm font-bold text-[#1203BE]">
                    Principais serviços
                  </h2>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PRINCIPAL_SERVICES.map((service, idx) => {
                      const isSelected = idx === selectedServiceIdx;
                      return (
                        <button
                          key={service.number}
                          type="button"
                          onClick={() => setSelectedServiceIdx(idx)}
                          aria-pressed={isSelected}
                          className={`text-left rounded-xl border p-4 transition-colors duration-150 cursor-pointer ${
                            isSelected
                              ? 'border-[#1203BE] bg-[#F4F5FE]'
                              : 'border-[#E2E5F8] bg-white hover:border-[#1203BE]/50'
                          }`}
                        >
                          <div className="flex items-baseline gap-2">
                            <span className="font-mono text-xs font-semibold text-[#1203BE] tabular-nums">
                              {service.number}.
                            </span>
                            <span className="font-display text-sm sm:text-[15px] font-bold text-[#0A026E] leading-snug">
                              {service.title}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#4B4888]">
                            {service.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#D8DBF8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm leading-relaxed text-[#4B4888]">
                  <strong className="font-semibold text-[#0A026E]">Objetivo:</strong>{' '}
                  disponibilizar soluções modernas, criativas e tecnológicas que contribuam para o
                  crescimento e posicionamento de empresas e marcas.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive K.L.Y.V.O. Acronym Pillar Explorer */}
        <div
          id="pilares"
          className="mt-12 rounded-2xl border border-white/20 bg-[#0A026E]/60 overflow-hidden"
        >
          <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-white/15 border-b border-white/15">
            {KLYVO_PILLARS.map((pillar, idx) => {
              const isActive = idx === activePillarIdx;
              return (
                <button
                  key={pillar.letter}
                  type="button"
                  onClick={() => setActivePillarIdx(idx)}
                  aria-pressed={isActive}
                  className={`text-left px-5 py-5 transition-colors duration-150 cursor-pointer ${
                    isActive ? 'bg-white text-[#1203BE]' : 'text-white hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-3xl font-bold leading-none">
                      {pillar.letter}
                    </span>
                    <span className="font-display text-base font-semibold">{pillar.word}</span>
                  </div>
                  <div className={`mt-1.5 text-xs ${isActive ? 'text-[#4B4888]' : 'text-white/75'}`}>
                    {pillar.meaningPt}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0A026E]/80">
            <p className="text-sm lg:text-base text-white/90 max-w-3xl leading-relaxed">
              <strong className="font-semibold text-white">
                {activePillar.word} ({activePillar.meaningPt}):
              </strong>{' '}
              {activePillar.description}
            </p>
            <span className="font-mono text-xs text-white/80 whitespace-nowrap shrink-0">
              Aplicação: {activePillar.application}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

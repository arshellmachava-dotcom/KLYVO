import { useState } from 'react';
import { ArrowRight, Code2, Monitor, Smartphone } from 'lucide-react';
import { KLYVO_PILLARS, LIVE_PREVIEW_SITES } from '../data/studioData';

interface HeroInteractiveLabProps {
  onOpenAboutFounder: () => void;
}

export function HeroInteractiveLab({ onOpenAboutFounder }: HeroInteractiveLabProps) {
  const [selectedSiteIdx, setSelectedSiteIdx] = useState(0);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [activeInnerTab, setActiveInnerTab] = useState(0);
  const [innerCtaFeedback, setInnerCtaFeedback] = useState(false);
  const [activePillarIdx, setActivePillarIdx] = useState(0);

  const site = LIVE_PREVIEW_SITES[selectedSiteIdx];
  const innerTab = site.interactiveTabs[activeInnerTab] ?? site.interactiveTabs[0];
  const activePillar = KLYVO_PILLARS[activePillarIdx];

  const handleSelectSite = (idx: number) => {
    setSelectedSiteIdx(idx);
    setActiveInnerTab(0);
    setInnerCtaFeedback(false);
  };

  return (
    <section id="topo" className="bg-[#1203BE] text-white pt-10 pb-14 lg:pt-14 lg:pb-20">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Two-column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Proposition & Primary Action */}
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
                Da criação de logotipos, sites e web apps à gestão de redes sociais, planeamento
                mensal de conteúdos e tráfego pago: unimos engenharia, visual forte e estratégia
                comercial sob o mesmo teto.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onOpenAboutFounder}
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-white/35 bg-white/15 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/25 hover:border-white/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Saber Acerca
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href="#servicos"
                  className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-white hover:text-white/80 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Explorar serviços
                  <ArrowRight className="h-4 w-4" />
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

          {/* Right Column: Interactive Live Showcase */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 flex flex-col rounded-2xl border border-white/20 bg-white text-[#0A026E] p-4 sm:p-5">
              {/* Studio Control Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D8DBF8]">
                <div
                  role="tablist"
                  aria-label="Selecionar entrega ao vivo para testar"
                  className="flex items-center gap-1 rounded-lg bg-[#F4F5FE] p-1"
                >
                  {LIVE_PREVIEW_SITES.map((item, idx) => {
                    const active = idx === selectedSiteIdx;
                    return (
                      <button
                        key={item.id}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => handleSelectSite(idx)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#1203BE] text-white'
                            : 'text-[#4B4888] hover:text-[#0A026E]'
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>

                {/* Viewport & Blueprint Controls */}
                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center rounded-lg border border-[#D8DBF8] bg-[#F4F5FE] p-0.5">
                    <button
                      type="button"
                      onClick={() => setViewportMode('desktop')}
                      aria-label="Visualizar em Desktop"
                      aria-pressed={viewportMode === 'desktop'}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        viewportMode === 'desktop'
                          ? 'bg-white text-[#0A026E]'
                          : 'text-[#4B4888] hover:text-[#0A026E]'
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" />
                      Desktop
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewportMode('mobile')}
                      aria-label="Visualizar em Mobile"
                      aria-pressed={viewportMode === 'mobile'}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        viewportMode === 'mobile'
                          ? 'bg-white text-[#0A026E]'
                          : 'text-[#4B4888] hover:text-[#0A026E]'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      Mobile
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setBlueprintMode((prev) => !prev)}
                    aria-pressed={blueprintMode}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      blueprintMode
                        ? 'border-[#1203BE] bg-[#1203BE] text-white'
                        : 'border-[#D8DBF8] bg-white text-[#4B4888] hover:text-[#0A026E]'
                    }`}
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Inspecionar
                  </button>
                </div>
              </div>

              {/* Interactive Browser Frame */}
              <div className="mt-4 flex-1 flex items-center justify-center rounded-xl bg-[#F4F5FE] p-3 sm:p-5">
                <div
                  className={`relative w-full transition-all duration-200 rounded-xl overflow-hidden border ${
                    viewportMode === 'mobile' ? 'max-w-[330px]' : 'max-w-full'
                  }`}
                  style={{
                    backgroundColor: site.theme.canvas,
                    borderColor: site.theme.border,
                    color: site.theme.ink,
                  }}
                >
                  {blueprintMode && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 grid grid-cols-6 gap-2 px-4 opacity-40"
                    >
                      {Array.from({ length: 6 }).map((_, colIdx) => (
                        <div
                          key={colIdx}
                          className="h-full border-x border-dashed border-[#1203BE]/60 bg-[#1203BE]/10"
                        />
                      ))}
                    </div>
                  )}

                  {/* Browser Chrome Bar */}
                  <div
                    className="flex items-center justify-between gap-3 px-4 py-2.5 border-b text-[11px]"
                    style={{
                      borderColor: site.theme.border,
                      backgroundColor: site.theme.surface,
                    }}
                  >
                    <div className="font-mono truncate" style={{ color: site.theme.muted }}>
                      https://{site.domain}
                    </div>
                    <div className="flex items-center gap-3 font-mono tabular-nums shrink-0">
                      <span style={{ color: site.theme.muted }}>LCP {site.lcp}</span>
                      <span style={{ color: site.theme.ink }} className="font-medium">
                        {site.score}
                      </span>
                    </div>
                  </div>

                  {/* Mini-Website Content */}
                  <div className="relative z-20 p-5 sm:p-6">
                    <div
                      className="flex items-center justify-between gap-4 pb-5 border-b"
                      style={{ borderColor: site.theme.border }}
                    >
                      <span className="font-display text-sm font-bold tracking-tight">
                        {site.name}
                      </span>
                      {viewportMode === 'desktop' && (
                        <div
                          className="flex items-center gap-4 text-[11px]"
                          style={{ color: site.theme.muted }}
                        >
                          {site.navItems.map((nav) => (
                            <span key={nav}>{nav}</span>
                          ))}
                        </div>
                      )}
                      <span
                        className="font-mono text-[11px] tabular-nums"
                        style={{ color: site.theme.muted }}
                      >
                        {site.conversionLift}
                      </span>
                    </div>

                    <div
                      className={`mt-5 grid gap-5 ${
                        viewportMode === 'desktop' ? 'grid-cols-12' : 'grid-cols-1'
                      }`}
                    >
                      <div className={viewportMode === 'desktop' ? 'col-span-7' : ''}>
                        <div className="text-[11px] mb-2" style={{ color: site.theme.muted }}>
                          {site.category} · {site.year}
                        </div>
                        <h2 className="font-display text-lg sm:text-xl font-bold leading-snug tracking-tight">
                          {site.headline}
                        </h2>
                        <p
                          className="mt-2.5 text-xs leading-relaxed"
                          style={{ color: site.theme.muted }}
                        >
                          {site.subcopy}
                        </p>
                        <div className="mt-4 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setInnerCtaFeedback(true)}
                            className="rounded-md px-3.5 py-2 text-xs font-semibold transition-transform active:scale-[0.98] whitespace-nowrap cursor-pointer"
                            style={{
                              backgroundColor: site.theme.accent,
                              color: site.theme.accentText,
                            }}
                          >
                            {innerCtaFeedback ? 'Fluxo ativo no preview' : site.ctaLabel}
                          </button>
                        </div>
                      </div>

                      <div
                        className={`${
                          viewportMode === 'desktop' ? 'col-span-5' : ''
                        } rounded-lg p-3.5 border flex flex-col justify-between`}
                        style={{
                          backgroundColor: site.theme.surface,
                          borderColor: site.theme.border,
                        }}
                      >
                        <div>
                          <div
                            className="flex items-center gap-1 pb-2.5 border-b"
                            style={{ borderColor: site.theme.border }}
                          >
                            {site.interactiveTabs.map((t, tIdx) => (
                              <button
                                key={t.label}
                                type="button"
                                onClick={() => setActiveInnerTab(tIdx)}
                                className="rounded px-2 py-1 text-[10px] font-medium transition-colors cursor-pointer"
                                style={{
                                  backgroundColor:
                                    tIdx === activeInnerTab ? site.theme.accent : 'transparent',
                                  color:
                                    tIdx === activeInnerTab
                                      ? site.theme.accentText
                                      : site.theme.muted,
                                }}
                              >
                                {t.label}
                              </button>
                            ))}
                          </div>
                          <div className="mt-3">
                            <div className="text-xs font-semibold">{innerTab.title}</div>
                            <div
                              className="mt-1 font-mono text-[11px] tabular-nums"
                              style={{ color: site.theme.muted }}
                            >
                              {innerTab.stat}
                            </div>
                          </div>
                        </div>

                        <div
                          className="mt-4 pt-2.5 border-t flex items-baseline justify-between gap-2"
                          style={{ borderColor: site.theme.border }}
                        >
                          <span className="font-display text-lg font-bold tabular-nums">
                            {site.highlightMetric}
                          </span>
                          <span
                            className="text-[10px] text-right"
                            style={{ color: site.theme.muted }}
                          >
                            {site.highlightLabel}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B4888]">
                <span>
                  Alterne entre entregas reais ou teste os modos Desktop, Mobile e Inspecionar.
                </span>
                <span className="font-mono tabular-nums text-[#0A026E]">
                  {blueprintMode ? 'Grade 6 cols · Tokens ativos' : `${site.category} · ${site.domain}`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive K.L.Y.V.O. Acronym Pillar Explorer */}
        <div id="pilares" className="mt-12 rounded-2xl border border-white/20 bg-[#0A026E]/60 overflow-hidden">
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
                    isActive
                      ? 'bg-white text-[#1203BE]'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-3xl font-bold leading-none">
                      {pillar.letter}
                    </span>
                    <span className="font-display text-base font-semibold">
                      {pillar.word}
                    </span>
                  </div>
                  <div
                    className={`mt-1.5 text-xs ${
                      isActive ? 'text-[#4B4888]' : 'text-white/75'
                    }`}
                  >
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

import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  CASE_STUDIES,
  CaseStudy,
  ProjectCategory,
  TESTIMONIALS,
} from '../data/studioData';

type FilterValue = 'Todos' | ProjectCategory;

const FILTER_OPTIONS: FilterValue[] = [
  'Todos',
  'Sites & Web Apps',
  'Social & Conteúdo',
  'Tráfego & Marca',
];

export function CaseStudiesSection() {
  const [filter, setFilter] = useState<FilterValue>('Todos');
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  const visibleCases =
    filter === 'Todos'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === filter);

  useEffect(() => {
    if (!selectedCase) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCase(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCase]);

  return (
    <section id="projetos" className="py-16 lg:py-24 border-t border-[#D8DBF8] bg-[#F4F5FE]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Header + Segmented Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#1203BE]">Prova de Rendimento (Yield)</p>
            <h2 className="mt-3 font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0A026E] text-balance">
              Projetos de sites, web apps, conteúdos e tráfego com resultado real.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar projetos por área"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-white border border-[#D8DBF8] p-1 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt}
                role="tab"
                aria-selected={filter === opt}
                type="button"
                onClick={() => setFilter(opt)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === opt
                    ? 'bg-[#1203BE] text-white'
                    : 'text-[#4B4888] hover:text-[#0A026E]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {visibleCases.map((item) => {
            const isCobaltCard = item.previewBg === '#1203BE';
            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#D8DBF8] bg-white overflow-hidden transition-colors duration-150 hover:border-[#1203BE]"
              >
                <div>
                  {/* Architectural Preview Thumbnail */}
                  <div
                    className="p-6 border-b border-[#D8DBF8]"
                    style={{
                      backgroundColor: item.previewBg,
                      color: isCobaltCard ? '#FFFFFF' : '#0A026E',
                    }}
                  >
                    <div
                      className="flex items-center justify-between text-xs mb-5"
                      style={{ color: isCobaltCard ? 'rgba(255,255,255,0.78)' : '#4B4888' }}
                    >
                      <span>{item.client}</span>
                      <span className="font-mono tabular-nums">{item.year}</span>
                    </div>
                    <div className="font-display text-lg font-bold leading-snug">
                      {item.previewTitle}
                    </div>
                    <p
                      className="mt-2 text-xs leading-relaxed"
                      style={{ color: isCobaltCard ? 'rgba(255,255,255,0.82)' : '#4B4888' }}
                    >
                      {item.previewSubtitle}
                    </p>
                    <div
                      className="mt-5 flex items-center justify-between pt-4 border-t"
                      style={{
                        borderColor: isCobaltCard ? 'rgba(255,255,255,0.2)' : '#D8DBF8',
                      }}
                    >
                      <span
                        className="inline-block h-2 w-14 rounded-xs"
                        style={{
                          backgroundColor: isCobaltCard ? '#FFFFFF' : item.previewAccent,
                        }}
                      />
                      <span
                        className="font-mono text-[11px] tabular-nums"
                        style={{ color: isCobaltCard ? 'rgba(255,255,255,0.85)' : '#4B4888' }}
                      >
                        {item.duration}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#4B4888]">
                      <span>{item.index}.</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.duration}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-[#0A026E] leading-snug">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#4B4888] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                {/* Metric + Action Footer */}
                <div className="px-6 pb-6 pt-4 border-t border-[#D8DBF8] flex items-end justify-between gap-4">
                  <div>
                    <div className="font-display text-2xl font-bold text-[#1203BE] tabular-nums">
                      {item.primaryMetric}
                    </div>
                    <div className="mt-0.5 text-xs text-[#4B4888]">{item.metricContext}</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCase(item)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#D8DBF8] bg-[#F4F5FE] px-3.5 py-2 text-xs font-semibold text-[#0A026E] transition-colors hover:bg-[#1203BE] hover:text-white hover:border-[#1203BE] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Detalhes
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Attributable Testimonials */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.id}
              className="rounded-2xl border border-[#D8DBF8] bg-white p-7 lg:p-8 flex flex-col justify-between"
            >
              <p className="text-base leading-relaxed text-[#0A026E]">“{t.quote}”</p>
              <footer className="mt-6 pt-5 border-t border-[#D8DBF8] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-[#0A026E]">{t.author}</div>
                  <div className="text-xs text-[#4B4888]">
                    {t.role} · {t.company}
                  </div>
                </div>
                <span className="font-mono text-xs text-[#1203BE] font-medium tabular-nums">
                  {t.outcome}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A026E]/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedCase(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#D8DBF8] bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#D8DBF8]">
              <div>
                <div className="text-xs text-[#4B4888]">
                  {selectedCase.client} · {selectedCase.category} · {selectedCase.year}
                </div>
                <h3
                  id="case-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[#0A026E] leading-snug"
                >
                  {selectedCase.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="Fechar estudo de caso"
                className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-[#D8DBF8] text-[#4B4888] hover:text-[#0A026E] shrink-0 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl bg-[#F4F5FE] p-4 border border-[#D8DBF8]">
              {selectedCase.results.map((r) => (
                <div key={r.label}>
                  <div className="font-display text-xl sm:text-2xl font-bold text-[#1203BE] tabular-nums">
                    {r.value}
                  </div>
                  <div className="mt-1 text-xs text-[#4B4888]">{r.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#4B4888]">
              <div>
                <h4 className="font-display text-base font-bold text-[#0A026E]">
                  O gargalo encontrado
                </h4>
                <p className="mt-1.5">{selectedCase.challenge}</p>
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-[#0A026E]">
                  Solução entregue pela Klyvo
                </h4>
                <p className="mt-1.5">{selectedCase.solution}</p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#D8DBF8] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-semibold text-[#0A026E]">Entregáveis</h4>
                <ul className="mt-2 space-y-1.5 text-sm text-[#4B4888]">
                  {selectedCase.deliverables.map((d) => (
                    <li key={d}>· {d}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#0A026E]">Frente técnica e execução</h4>
                <p className="mt-2 text-sm text-[#4B4888]">
                  {selectedCase.stack.join(' · ')}
                </p>
                <p className="mt-2 font-mono text-xs text-[#4B4888] tabular-nums">
                  Ciclo: {selectedCase.duration}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

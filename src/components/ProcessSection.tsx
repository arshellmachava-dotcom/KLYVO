import { useState } from 'react';
import { PROCESS_PHASES } from '../data/studioData';

export function ProcessSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PROCESS_PHASES[activeIdx];

  return (
    <section id="processo" className="py-16 lg:py-24 border-t border-[#D8DBF8] bg-white">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#1203BE]">Método Klyvo</p>
            <h2 className="mt-3 font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0A026E] text-balance">
              Da estratégia inicial ao crescimento mensal em quatro etapas claras.
            </h2>
          </div>
          <p className="text-sm text-[#4B4888] font-mono tabular-nums">
            Transparência total em cada ciclo
          </p>
        </div>

        {/* 4 Interactive Phase Tabs */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#D8DBF8] rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#D8DBF8]">
          {PROCESS_PHASES.map((phase, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={phase.step}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-pressed={isActive}
                className={`text-left p-6 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#1203BE] text-white'
                    : 'bg-white text-[#0A026E] hover:bg-[#F4F5FE]'
                }`}
              >
                <div
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-white/80' : 'text-[#4B4888]'
                  }`}
                >
                  {phase.step}. · {phase.days}
                </div>
                <div className="mt-3 font-display text-lg font-bold leading-snug">
                  {phase.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Phase Breakdown */}
        <div className="mt-6 rounded-2xl border border-[#D8DBF8] bg-[#F4F5FE] p-7 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6">
            <div className="text-xs font-mono text-[#1203BE] tabular-nums">
              Etapa {current.step} · {current.days}
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#0A026E]">
              {current.title}
            </h3>
            <p className="mt-3 text-base text-[#4B4888] leading-relaxed">
              {current.summary}
            </p>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-xs font-semibold text-[#0A026E]">O que entregamos nesta etapa</h4>
            <ul className="mt-3 space-y-2.5 text-sm text-[#4B4888]">
              {current.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="font-mono text-[#1203BE] font-semibold">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 lg:text-right">
            <h4 className="text-xs font-semibold text-[#0A026E]">Sua participação</h4>
            <p className="mt-2 text-sm text-[#4B4888]">{current.clientAction}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

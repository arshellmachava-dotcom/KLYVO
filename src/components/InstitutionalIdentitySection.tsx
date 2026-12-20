import { INSTITUTIONAL_IDENTITY } from '../data/studioData';

export function InstitutionalIdentitySection() {
  const { history, mission, vision, values, objectives, positioning } =
    INSTITUTIONAL_IDENTITY;

  return (
    <section
      id="institucional"
      className="py-16 lg:py-24 bg-[#F4F5FE] border-b border-[#D8DBF8]"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1203BE]">
              Klyvo — Identidade Institucional
            </p>
            <h2 className="mt-3 font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0A026E] text-balance">
              Propósito claro, princípios sólidos e foco em criação de valor.
            </h2>
          </div>
          <p className="text-sm text-[#4B4888] max-w-sm">
            Os fundamentos que orientam cada solução digital, parceria e entrega da Klyvo.
          </p>
        </div>

        {/* Hairline 3x2 Architectural Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#D8DBF8] border border-[#D8DBF8] rounded-2xl overflow-hidden">
          {/* 01. História */}
          <article className="bg-white p-7 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs font-medium text-[#1203BE] tabular-nums">
                {history.number}.
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0A026E]">
                {history.title}
              </h3>
              <p className="mt-3 text-sm lg:text-[15px] leading-relaxed text-[#4B4888]">
                {history.text}
              </p>
            </div>
          </article>

          {/* 02. Missão */}
          <article className="bg-white p-7 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs font-medium text-[#1203BE] tabular-nums">
                {mission.number}.
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0A026E]">
                {mission.title}
              </h3>
              <p className="mt-3 text-sm lg:text-[15px] leading-relaxed text-[#4B4888]">
                {mission.text}
              </p>
            </div>
          </article>

          {/* 03. Visão */}
          <article className="bg-white p-7 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs font-medium text-[#1203BE] tabular-nums">
                {vision.number}.
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0A026E]">
                {vision.title}
              </h3>
              <p className="mt-3 text-sm lg:text-[15px] leading-relaxed text-[#4B4888]">
                {vision.text}
              </p>
            </div>
          </article>

          {/* 04. Valores */}
          <article className="bg-white p-7 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs font-medium text-[#1203BE] tabular-nums">
                {values.number}.
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0A026E]">
                {values.title}
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm font-medium text-[#0A026E]">
                {values.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span aria-hidden="true" className="text-[#1203BE] font-mono">
                      ·
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* 05. Objetivos */}
          <article className="bg-white p-7 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs font-medium text-[#1203BE] tabular-nums">
                {objectives.number}.
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0A026E]">
                {objectives.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#4B4888]">
                {objectives.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-[#1203BE] font-mono font-semibold">
                      ·
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* 06. Posicionamento no mercado */}
          <article className="bg-[#1203BE] text-white p-7 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs font-medium text-white/80 tabular-nums">
                {positioning.number}.
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                {positioning.title}
              </h3>
              <p className="mt-3 text-sm lg:text-[15px] leading-relaxed text-white/90">
                {positioning.text}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

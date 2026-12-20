import { useState } from 'react';

type BuildMode = 'site' | 'webapp';
type WeekKey = 's1' | 's2' | 's3' | 's4';

const BUILD_MODES: Record<
  BuildMode,
  {
    label: string;
    title: string;
    specs: { key: string; val: string }[];
  }
> = {
  site: {
    label: 'Sites & Landing Pages',
    title: 'Arquitetura focada em autoridade, SEO técnico e conversão imediata.',
    specs: [
      { key: 'Carregamento', val: '< 0,7s LCP' },
      { key: 'Estrutura', val: 'Responsiva mobile-first' },
      { key: 'Conversão', val: 'Formulários e rastreamento' },
    ],
  },
  webapp: {
    label: 'Web Apps Sob Medida',
    title: 'Aplicações web interativas, painéis de clientes, portais e sistemas internos.',
    specs: [
      { key: 'Engenharia', val: 'React + TypeScript + APIs' },
      { key: 'Autenticação', val: 'Contas e permissões seguras' },
      { key: 'Escala', val: 'Banco de dados e tempo real' },
    ],
  },
};

const MONTHLY_CALENDAR: Record<
  WeekKey,
  {
    label: string;
    theme: string;
    items: { format: string; topic: string; goal: string }[];
  }
> = {
  s1: {
    label: 'Semana 1',
    theme: 'Posicionamento e Autoridade',
    items: [
      { format: 'Carrossel', topic: 'Bastidores do processo de trabalho', goal: 'Confiança' },
      { format: 'Vídeo curto', topic: 'Problema real que sua empresa resolve', goal: 'Alcance' },
      { format: 'Post estático', topic: 'Manifesto visual da marca', goal: 'Reconhecimento' },
    ],
  },
  s2: {
    label: 'Semana 2',
    theme: 'Conhecimento e Educação',
    items: [
      { format: 'Carrossel', topic: 'Erros comuns na escolha do fornecedor', goal: 'Salvamentos' },
      { format: 'Reels / Shorts', topic: 'Demonstração prática em 45 segundos', goal: 'Interesse' },
      { format: 'Stories', topic: 'Enquete e caixa de dúvidas técnicas', goal: 'Engajamento' },
    ],
  },
  s3: {
    label: 'Semana 3',
    theme: 'Prova Social e Casos',
    items: [
      { format: 'Estudo visual', topic: 'Antes e depois com métricas reais', goal: 'Credibilidade' },
      { format: 'Vídeo depoimento', topic: 'Resultado obtido por cliente ativo', goal: 'Consideração' },
      { format: 'Carrossel', topic: 'Detalhamento técnico da entrega', goal: 'Autoridade' },
    ],
  },
  s4: {
    label: 'Semana 4',
    theme: 'Conversão e Tráfego Pago',
    items: [
      { format: 'Criativo direto', topic: 'Oferta clara ligada à landing page', goal: 'Leads' },
      { format: 'Remarketing', topic: 'Quebra de objeções de prazo e escopo', goal: 'Fechamento' },
      { format: 'Relatório', topic: 'Análise de alcance, CPL e próximo ciclo', goal: 'Yield' },
    ],
  },
};

export function CapabilitiesBento() {
  const [buildMode, setBuildMode] = useState<BuildMode>('site');
  const [activeWeek, setActiveWeek] = useState<WeekKey>('s1');

  const currentBuild = BUILD_MODES[buildMode];
  const currentWeek = MONTHLY_CALENDAR[activeWeek];

  return (
    <section id="servicos" className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1203BE]">Ecossistema Completo Klyvo</p>
          <h2 className="mt-3 font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0A026E] text-balance">
            Tecnologia, marca, conteúdo e tráfego trabalhando juntos no mesmo ritmo.
          </h2>
          <p className="mt-4 text-base text-[#4B4888] leading-relaxed">
            Estruturamos toda a presença digital da sua empresa: da criação do logotipo e
            desenvolvimento de sites ou web apps à operação mensal de conteúdos, redes sociais e
            tráfego pago.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 01. Sites & Web Apps */}
          <article className="lg:col-span-2 flex flex-col justify-between rounded-2xl border border-[#D8DBF8] bg-[#F4F5FE] p-7 lg:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-lg">
                <h3 className="font-display text-xl lg:text-2xl font-bold text-[#0A026E]">
                  01. Sites & Web Apps Sob Medida
                </h3>
                <p className="mt-3 text-sm lg:text-base text-[#4B4888] leading-relaxed">
                  {currentBuild.title}
                </p>
              </div>

              <div
                role="group"
                aria-label="Alternar entre Sites e Web Apps"
                className="flex items-center gap-1 rounded-lg bg-white p-1 border border-[#D8DBF8]"
              >
                {(Object.keys(BUILD_MODES) as BuildMode[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setBuildMode(key)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      buildMode === key
                        ? 'bg-[#1203BE] text-white'
                        : 'text-[#4B4888] hover:text-[#0A026E]'
                    }`}
                  >
                    {key === 'site' ? 'Sites' : 'Web Apps'}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#D8DBF8] grid grid-cols-1 sm:grid-cols-3 gap-5">
              {currentBuild.specs.map((s) => (
                <div key={s.key}>
                  <div className="text-xs text-[#4B4888]">{s.key}</div>
                  <div className="mt-1 font-mono text-sm font-semibold text-[#0A026E]">
                    {s.val}
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* 02. Logotipos & Identidade Visual */}
          <article className="lg:col-span-1 flex flex-col justify-between rounded-2xl border border-[#D8DBF8] bg-[#1203BE] text-white p-7 lg:p-8">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                02. Logotipos & Identidade Visual
              </h3>
              <p className="mt-3 text-sm lg:text-base text-white/85 leading-relaxed">
                Criação de logotipos geométricos, tipografia, paleta de cores e manual de
                aplicação para sua marca ser reconhecida em qualquer tela ou impresso.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-white/20 flex items-baseline justify-between gap-3">
              <span className="font-display text-2xl font-bold text-white">
                Logotipo + Guia
              </span>
              <span className="font-mono text-xs text-white/80">
                Arquivos vetoriais
              </span>
            </div>
          </article>

          {/* 03. Gestão de Redes Sociais & Criação de Conteúdos */}
          <article className="lg:col-span-1 flex flex-col justify-between rounded-2xl border border-[#D8DBF8] bg-white p-7 lg:p-8">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0A026E]">
                03. Gestão de Redes Sociais & Criação de Conteúdos
              </h3>
              <p className="mt-3 text-sm lg:text-base text-[#4B4888] leading-relaxed">
                Produzimos textos, design de carrosséis, roteiros de vídeo curto e gerimos as
                publicações e interações diárias no Instagram, LinkedIn e TikTok.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#D8DBF8] flex items-baseline justify-between gap-3">
              <span className="font-display text-3xl font-bold text-[#1203BE] tabular-nums">
                100%
              </span>
              <span className="text-xs text-[#4B4888] text-right">
                alinhado ao visual da sua marca
              </span>
            </div>
          </article>

          {/* 04. Planeamento de Conteúdos Mensais */}
          <article className="lg:col-span-2 flex flex-col justify-between rounded-2xl border border-[#D8DBF8] bg-white p-7 lg:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-lg">
                <h3 className="font-display text-xl lg:text-2xl font-bold text-[#0A026E]">
                  04. Planeamento de Conteúdos Mensais
                </h3>
                <p className="mt-2 text-sm text-[#4B4888] leading-relaxed">
                  Calendário editorial fechado mês a mês com aprovação antecipada. Clique nas
                  semanas para ver um ciclo típico de entregas:
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Explorar planeamento mensal por semana"
                className="flex items-center gap-1 rounded-lg bg-[#F4F5FE] p-1 border border-[#D8DBF8]"
              >
                {(Object.keys(MONTHLY_CALENDAR) as WeekKey[]).map((wk) => (
                  <button
                    key={wk}
                    role="tab"
                    aria-selected={activeWeek === wk}
                    type="button"
                    onClick={() => setActiveWeek(wk)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      activeWeek === wk
                        ? 'bg-[#1203BE] text-white'
                        : 'text-[#4B4888] hover:text-[#0A026E]'
                    }`}
                  >
                    {MONTHLY_CALENDAR[wk].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#D8DBF8]">
              <div className="text-xs font-mono text-[#1203BE] font-medium mb-3">
                Foco da {currentWeek.label}: {currentWeek.theme}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {currentWeek.items.map((item) => (
                  <div
                    key={item.topic}
                    className="rounded-xl bg-[#F4F5FE] p-4 border border-[#E4E6FB]"
                  >
                    <div className="text-xs font-mono text-[#1203BE]">{item.format}</div>
                    <div className="mt-1.5 text-sm font-semibold text-[#0A026E] leading-snug">
                      {item.topic}
                    </div>
                    <div className="mt-2 text-xs text-[#4B4888]">Meta: {item.goal}</div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* 05. Tráfego Pago (Full-width bottom executive card) */}
          <article className="lg:col-span-3 rounded-2xl border border-[#D8DBF8] bg-[#F4F5FE] p-7 lg:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h3 className="font-display text-xl lg:text-2xl font-bold text-[#0A026E]">
                05. Tráfego Pago & Otimização de Conversão
              </h3>
              <p className="mt-2.5 text-sm lg:text-base text-[#4B4888] leading-relaxed">
                Planeamento, criação de criativos e gestão contínua de campanhas no Google Ads,
                Meta Ads e LinkedIn Ads conectadas diretamente às páginas e funis que
                construímos — medindo custo por lead e retorno real sobre o investimento.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 shrink-0 border-t lg:border-t-0 lg:border-l border-[#D8DBF8] pt-5 lg:pt-0 lg:pl-8">
              <div>
                <div className="font-display text-2xl font-bold text-[#1203BE] tabular-nums">
                  Google
                </div>
                <div className="mt-0.5 text-xs text-[#4B4888]">Pesquisa & YouTube</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#1203BE] tabular-nums">
                  Meta
                </div>
                <div className="mt-0.5 text-xs text-[#4B4888]">Instagram & Facebook</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#1203BE] tabular-nums">
                  ROAS
                </div>
                <div className="mt-0.5 text-xs text-[#4B4888]">Acompanhamento aberto</div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

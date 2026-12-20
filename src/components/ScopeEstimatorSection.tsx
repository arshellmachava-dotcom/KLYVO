import { FormEvent, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import {
  ADDON_FEATURES,
  PROJECT_TYPES,
  SCALE_OPTIONS,
} from '../data/studioData';

const MAX_MZN_PRICE = 50000;

function formatMzn(value: number): string {
  return `${Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.')} MZN`;
}

export function ScopeEstimatorSection() {
  const [selectedType, setSelectedType] = useState<string>(PROJECT_TYPES[0].id);
  const [selectedScale, setSelectedScale] = useState<string>(SCALE_OPTIONS[1].id);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    'logo',
    'content-plan',
  ]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const estimate = useMemo(() => {
    const project = PROJECT_TYPES.find((p) => p.id === selectedType) ?? PROJECT_TYPES[0];
    const scale = SCALE_OPTIONS.find((s) => s.id === selectedScale) ?? SCALE_OPTIONS[0];
    const addons = ADDON_FEATURES.filter((a) => selectedAddons.includes(a.id));

    const addonsPrice = addons.reduce((sum, a) => sum + a.price, 0);
    const addonsWeeks = addons.reduce((sum, a) => sum + a.weeks, 0);

    const rawMin = Math.round((project.basePrice * scale.multiplier + addonsPrice) / 100) * 100;
    const minPrice = Math.min(MAX_MZN_PRICE, rawMin);
    const maxPrice = Math.min(
      MAX_MZN_PRICE,
      Math.round((minPrice * 1.15) / 100) * 100,
    );
    const totalWeeks = Math.ceil(project.baseWeeks + scale.extraWeeks + addonsWeeks);

    return {
      project,
      scale,
      addons,
      minPrice,
      maxPrice,
      totalWeeks,
    };
  }, [selectedType, selectedScale, selectedAddons]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo para contato.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Digite um e-mail corporativo ou pessoal válido.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
  };

  const handleResetSubmission = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setCompany('');
    setNotes('');
    setErrors({});
  };

  return (
    <section id="orcamento" className="py-16 lg:py-24 border-t border-[#D8DBF8] bg-[#F4F5FE]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1203BE]">Simulador de Escopo Klyvo</p>
          <h2 className="mt-3 font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0A026E] text-balance">
            Monte sua combinação de site, web app, marca, conteúdo ou tráfego pago.
          </h2>
          <p className="mt-4 text-base text-[#4B4888]">
            Selecione a frente principal e adicione módulos extras para estimar investimento e
            prazo antes de enviar o seu pedido.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Interactive Configurator */}
          <div className="lg:col-span-7 rounded-2xl border border-[#D8DBF8] bg-white p-6 sm:p-8 space-y-8">
            <div>
              <h3 className="font-display text-base font-bold text-[#0A026E]">
                01. Frente principal de entrega
              </h3>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROJECT_TYPES.map((item) => {
                  const active = item.id === selectedType;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedType(item.id)}
                      aria-pressed={active}
                      className={`text-left rounded-xl border p-4 transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'border-[#1203BE] bg-[#F4F5FE]'
                          : 'border-[#D8DBF8] bg-white hover:border-[#1203BE]/60'
                      }`}
                    >
                      <div className="text-sm font-semibold text-[#0A026E]">{item.label}</div>
                      <div className="mt-1 text-xs text-[#4B4888] leading-relaxed">
                        {item.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-[#D8DBF8]">
              <h3 className="font-display text-base font-bold text-[#0A026E]">
                02. Dimensão e intensidade do projeto
              </h3>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SCALE_OPTIONS.map((scale) => {
                  const active = scale.id === selectedScale;
                  return (
                    <button
                      key={scale.id}
                      type="button"
                      onClick={() => setSelectedScale(scale.id)}
                      aria-pressed={active}
                      className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'border-[#1203BE] bg-[#1203BE] text-white'
                          : 'border-[#D8DBF8] bg-white text-[#0A026E] hover:border-[#1203BE]/60'
                      }`}
                    >
                      {scale.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-[#D8DBF8]">
              <h3 className="font-display text-base font-bold text-[#0A026E]">
                03. Serviços complementares
              </h3>
              <div className="mt-3 space-y-2.5">
                {ADDON_FEATURES.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={active}
                      className={`w-full flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'border-[#1203BE] bg-[#F4F5FE]'
                          : 'border-[#D8DBF8] bg-white hover:border-[#1203BE]/60'
                      }`}
                    >
                      <span className="text-sm font-medium text-[#0A026E]">{addon.label}</span>
                      <span className="font-mono text-xs text-[#4B4888] tabular-nums whitespace-nowrap shrink-0">
                        + {formatMzn(addon.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-[#D8DBF8] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="text-xs text-[#4B4888]">Investimento estimado para este escopo</div>
                <div className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A026E] tabular-nums">
                  {estimate.minPrice === estimate.maxPrice
                    ? formatMzn(estimate.maxPrice)
                    : `${formatMzn(estimate.minPrice)} – ${formatMzn(estimate.maxPrice)}`}
                </div>
              </div>
              <div className="sm:text-right">
                <div className="text-xs text-[#4B4888]">Prazo estimado inicial</div>
                <div className="mt-1 font-mono text-lg font-semibold text-[#1203BE] tabular-nums">
                  {estimate.totalWeeks} semanas
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Briefing Form */}
          <div className="lg:col-span-5 rounded-2xl border border-[#D8DBF8] bg-white p-6 sm:p-8">
            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0A026E]">
                    Receber proposta com este escopo
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4B4888]">
                    Analisamos seu negócio e respondemos em até 1 dia útil com plano técnico e
                    comercial detalhado.
                  </p>
                </div>

                <div className="py-3 border-y border-[#D8DBF8] text-xs text-[#4B4888] space-y-1">
                  <div className="font-semibold text-[#0A026E]">
                    {estimate.project.label} · {estimate.scale.label}
                  </div>
                  <div className="font-mono tabular-nums text-[#4B4888]">
                    {estimate.addons.length > 0
                      ? estimate.addons.map((a) => a.label).join(' · ')
                      : 'Escopo base selecionado'}
                  </div>
                </div>

                <div>
                  <label htmlFor="briefing-name" className="block text-sm font-medium text-[#0A026E]">
                    Seu nome
                  </label>
                  <input
                    id="briefing-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Ex.: Marina Albuquerque"
                    className="mt-1.5 w-full rounded-lg border border-[#D8DBF8] bg-[#F4F5FE] px-3.5 py-2.5 text-sm text-[#0A026E] placeholder:text-[#7E82B5] focus:border-[#1203BE] focus:bg-white focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="briefing-email" className="block text-sm font-medium text-[#0A026E]">
                    E-mail para retorno
                  </label>
                  <input
                    id="briefing-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="voce@suaempresa.com"
                    className="mt-1.5 w-full rounded-lg border border-[#D8DBF8] bg-[#F4F5FE] px-3.5 py-2.5 text-sm text-[#0A026E] placeholder:text-[#7E82B5] focus:border-[#1203BE] focus:bg-white focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="briefing-company" className="block text-sm font-medium text-[#0A026E]">
                    Empresa, Instagram ou site atual (opcional)
                  </label>
                  <input
                    id="briefing-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="@suaempresa ou suaempresa.com"
                    className="mt-1.5 w-full rounded-lg border border-[#D8DBF8] bg-[#F4F5FE] px-3.5 py-2.5 text-sm text-[#0A026E] placeholder:text-[#7E82B5] focus:border-[#1203BE] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="briefing-notes" className="block text-sm font-medium text-[#0A026E]">
                    O que pretende alcançar nos próximos 90 dias? (opcional)
                  </label>
                  <textarea
                    id="briefing-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex.: Novo logotipo + site + planeamento mensal de conteúdos e tráfego pago..."
                    className="mt-1.5 w-full rounded-lg border border-[#D8DBF8] bg-[#F4F5FE] px-3.5 py-2.5 text-sm text-[#0A026E] placeholder:text-[#7E82B5] focus:border-[#1203BE] focus:bg-white focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#1203BE] px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0D0294] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1203BE] cursor-pointer"
                >
                  Solicitar Proposta Klyvo
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <div className="py-4 space-y-5">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E]">
                  <CheckCircle2 className="h-5 w-5" />
                  Pedido registrado com sucesso
                </div>

                <h3 className="font-display text-2xl font-bold text-[#0A026E]">
                  Recebemos o seu briefing, {name.split(' ')[0]}.
                </h3>

                <p className="text-sm text-[#4B4888] leading-relaxed">
                  Enviamos os detalhes da configuração para{' '}
                  <span className="font-semibold text-[#0A026E]">{email}</span>. A equipa da
                  Klyvo retornará em até 1 dia útil com a proposta completa.
                </p>

                <div className="pt-4 border-t border-[#D8DBF8] space-y-2 text-xs text-[#4B4888]">
                  <div className="flex justify-between gap-4">
                    <span>Frente principal</span>
                    <span className="font-semibold text-[#0A026E]">{estimate.project.label}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Dimensão</span>
                    <span className="font-semibold text-[#0A026E]">{estimate.scale.label}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Faixa estimada</span>
                    <span className="font-mono font-semibold text-[#1203BE] tabular-nums">
                      {estimate.minPrice === estimate.maxPrice
                        ? formatMzn(estimate.maxPrice)
                        : `${formatMzn(estimate.minPrice)} – ${formatMzn(estimate.maxPrice)}`}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Prazo inicial</span>
                    <span className="font-mono font-semibold text-[#0A026E] tabular-nums">
                      {estimate.totalWeeks} semanas
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleResetSubmission}
                  className="w-full rounded-lg border border-[#D8DBF8] bg-[#F4F5FE] px-4 py-2.5 text-sm font-semibold text-[#0A026E] hover:bg-[#E7E9FD] transition-colors cursor-pointer"
                >
                  Simular outro escopo
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

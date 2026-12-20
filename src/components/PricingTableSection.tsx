import { FormEvent, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

type PricingFilter = 'Todos' | 'Web & Apps' | 'Marca & Conteúdo' | 'Crescimento';

interface PricingItem {
  id: string;
  number: string;
  service: string;
  category: Exclude<PricingFilter, 'Todos'>;
  includes: string;
  delivery: string;
  priceMzn: number;
  priceMaxMzn?: number;
  priceNote?: string;
  billing: 'Pagamento único' | 'Mensal';
  featured?: boolean;
}

const PRICING_ITEMS: PricingItem[] = [
  {
    id: 'logo',
    number: '01',
    service: 'Design de Logótipos',
    category: 'Marca & Conteúdo',
    includes: 'Logotipo vetorial, paleta de cores, tipografia e guia de aplicação.',
    delivery: '5 a 7 dias',
    priceMzn: 5000,
    billing: 'Pagamento único',
  },
  {
    id: 'conteudo',
    number: '02',
    service: 'Criação de Conteúdo',
    category: 'Marca & Conteúdo',
    includes: 'Produção de conteúdos visuais, publicitários e institucionais mensais.',
    delivery: 'Ciclo mensal',
    priceMzn: 10000,
    billing: 'Mensal',
  },
  {
    id: 'trafego',
    number: '03',
    service: 'Tráfego Pago',
    category: 'Crescimento',
    includes: 'Gestão de campanhas publicitárias, segmentação e relatórios de retorno.',
    delivery: 'Gestão contínua',
    priceMzn: 11000,
    billing: 'Mensal',
  },
  {
    id: 'redes',
    number: '04',
    service: 'Gestão de Redes Sociais',
    category: 'Crescimento',
    includes: 'Administração de páginas empresariais, planeamento mensal e publicações.',
    delivery: 'Ciclo mensal',
    priceMzn: 12000,
    billing: 'Mensal',
  },
  {
    id: 'website',
    number: '05',
    service: 'Criação de Websites',
    category: 'Web & Apps',
    includes:
      'Desenvolvimento de sites profissionais e institucionais sob medida, dependendo do tipo de site e especificações.',
    delivery: '10 a 14 dias',
    priceMzn: 7500,
    priceMaxMzn: 22500,
    priceNote: 'conforme tipo e especificações',
    billing: 'Pagamento único',
    featured: true,
  },
  {
    id: 'webapp',
    number: '06',
    service: 'Desenvolvimento de Apps e Web Apps',
    category: 'Web & Apps',
    includes: 'Aplicações e plataformas digitais sob medida com painéis e base de dados.',
    delivery: '3 a 4 semanas',
    priceMzn: 38000,
    billing: 'Pagamento único',
  },
  {
    id: 'completo',
    number: '07',
    service: 'Pacote Presença Completa Klyvo',
    category: 'Web & Apps',
    includes: 'Logotipo, Website institucional, 1.º mês de Redes Sociais e Tráfego Pago.',
    delivery: '3 semanas',
    priceMzn: 50000,
    billing: 'Pagamento único',
    featured: true,
  },
];

const FILTERS: PricingFilter[] = ['Todos', 'Web & Apps', 'Marca & Conteúdo', 'Crescimento'];

function formatMzn(value: number): string {
  return `${value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')} MZN`;
}

function formatItemPrice(item: PricingItem): string {
  if (item.priceMaxMzn) {
    return `${item.priceMzn.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')} – ${formatMzn(
      item.priceMaxMzn,
    )}`;
  }
  return formatMzn(item.priceMzn);
}

export function PricingTableSection() {
  const [filter, setFilter] = useState<PricingFilter>('Todos');
  const [selectedPlan, setSelectedPlan] = useState<PricingItem>(PRICING_ITEMS[4]);

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; contact?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const visibleRows =
    filter === 'Todos'
      ? PRICING_ITEMS
      : PRICING_ITEMS.filter((item) => item.category === filter);

  const handleSelectPlan = (item: PricingItem) => {
    setSelectedPlan(item);
    setSubmitted(false);
    const el = document.getElementById('pedido-plano');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; contact?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Informe o seu nome.';
    }
    if (contact.trim().length < 6) {
      nextErrors.contact = 'Informe o seu e-mail ou número de WhatsApp.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  const whatsappPlanUrl = `https://wa.me/258869314426?text=${encodeURIComponent(
    `Olá Klyvo! Tenho interesse no serviço "${selectedPlan.service}" (${formatItemPrice(
      selectedPlan,
    )}). Gostaria de avançar com uma proposta.`,
  )}`;

  return (
    <section id="precos" className="py-16 lg:py-24 bg-white border-t border-[#D8DBF8]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1203BE]">Tabela de Preços Klyvo</p>
            <h2 className="mt-3 font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0A026E] text-balance">
              Investimento transparente em Meticais, de 5.000 MZN até 50.000 MZN.
            </h2>
            <p className="mt-3 text-base text-[#4B4888]">
              Escolha o serviço ideal para o momento da sua empresa ou combine um pacote completo
              para lançar e escalar sua marca.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar tabela de preços"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#F4F5FE] border border-[#D8DBF8] p-1 self-start md:self-auto"
          >
            {FILTERS.map((opt) => (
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

        {/* Desktop & Tablet Pricing Table */}
        <div className="mt-10 hidden md:block rounded-2xl border border-[#D8DBF8] overflow-hidden bg-white">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F4F5FE] border-b border-[#D8DBF8] text-xs font-semibold text-[#4B4888]">
                <th className="py-4 pl-6 pr-4">Serviço / Pacote</th>
                <th className="py-4 px-4">O que inclui</th>
                <th className="py-4 px-4 whitespace-nowrap">Prazo</th>
                <th className="py-4 px-4 whitespace-nowrap">Investimento</th>
                <th className="py-4 pl-4 pr-6 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8DBF8]">
              {visibleRows.map((row) => {
                const isSelected = row.id === selectedPlan.id;
                return (
                  <tr
                    key={row.id}
                    className={`transition-colors ${
                      isSelected ? 'bg-[#F4F5FE]/80' : 'hover:bg-[#F9FAFF]'
                    }`}
                  >
                    <td className="py-5 pl-6 pr-4 align-top">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-xs text-[#1203BE] tabular-nums">
                          {row.number}.
                        </span>
                        <span className="font-display text-base font-bold text-[#0A026E]">
                          {row.service}
                        </span>
                      </div>
                      <div className="mt-1 pl-6 text-xs text-[#4B4888]">
                        {row.category} · {row.billing}
                      </div>
                    </td>

                    <td className="py-5 px-4 text-sm text-[#4B4888] max-w-md align-top leading-relaxed">
                      {row.includes}
                    </td>

                    <td className="py-5 px-4 font-mono text-xs text-[#0A026E] whitespace-nowrap align-top tabular-nums">
                      {row.delivery}
                    </td>

                    <td className="py-5 px-4 whitespace-nowrap align-top">
                      <div className="font-display text-lg font-bold text-[#1203BE] tabular-nums">
                        {formatItemPrice(row)}
                      </div>
                      {row.priceNote ? (
                        <div className="text-[11px] text-[#4B4888]">{row.priceNote}</div>
                      ) : row.billing === 'Mensal' ? (
                        <div className="text-[11px] text-[#4B4888]">por mês</div>
                      ) : null}
                    </td>

                    <td className="py-5 pl-4 pr-6 text-right align-top">
                      <button
                        type="button"
                        onClick={() => handleSelectPlan(row)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#1203BE] text-white'
                            : 'border border-[#D8DBF8] bg-white text-[#0A026E] hover:bg-[#1203BE] hover:text-white hover:border-[#1203BE]'
                        }`}
                      >
                        {isSelected ? 'Selecionado' : 'Solicitar'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Pricing Rows */}
        <div className="mt-8 md:hidden space-y-4">
          {visibleRows.map((row) => {
            const isSelected = row.id === selectedPlan.id;
            return (
              <article
                key={row.id}
                className={`rounded-2xl border p-5 transition-colors ${
                  isSelected
                    ? 'border-[#1203BE] bg-[#F4F5FE]'
                    : 'border-[#D8DBF8] bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs text-[#4B4888]">
                      {row.number}. · {row.category}
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#0A026E]">
                      {row.service}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-display text-lg font-bold text-[#1203BE] tabular-nums">
                      {formatItemPrice(row)}
                    </div>
                    <div className="text-[11px] text-[#4B4888]">
                      {row.priceNote ?? row.billing}
                    </div>
                  </div>
                </div>

                <p className="mt-2.5 text-sm text-[#4B4888] leading-relaxed">{row.includes}</p>

                <div className="mt-4 pt-3 border-t border-[#D8DBF8] flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[#0A026E] tabular-nums">
                    Prazo: {row.delivery}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectPlan(row)}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer ${
                      isSelected
                        ? 'bg-[#1203BE] text-white'
                        : 'border border-[#D8DBF8] bg-white text-[#0A026E]'
                    }`}
                  >
                    {isSelected ? 'Selecionado' : 'Solicitar'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Selected Plan Action & Quick Request Panel */}
        <div
          id="pedido-plano"
          className="mt-10 rounded-2xl border border-[#D8DBF8] bg-[#F4F5FE] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <p className="text-xs font-mono text-[#1203BE]">Plano selecionado</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#0A026E]">
                {selectedPlan.service}
              </h3>
              <p className="mt-2 text-sm text-[#4B4888] leading-relaxed">
                {selectedPlan.includes}
              </p>

              <div className="mt-5 pt-5 border-t border-[#D8DBF8] flex items-baseline justify-between gap-4">
                <div>
                  <div className="text-xs text-[#4B4888]">Valor</div>
                  <div className="mt-0.5 font-display text-2xl font-bold text-[#1203BE] tabular-nums">
                    {formatItemPrice(selectedPlan)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[#4B4888]">Prazo estimado</div>
                  <div className="mt-0.5 font-mono text-sm font-semibold text-[#0A026E] tabular-nums">
                    {selectedPlan.delivery}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={whatsappPlanUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#1203BE] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0D0294] transition-colors"
              >
                Avançar pelo WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-xl border border-[#D8DBF8] bg-white p-6">
            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h4 className="font-display text-lg font-bold text-[#0A026E]">
                  Ou solicite contacto por e-mail / chamada
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="price-name" className="block text-xs font-medium text-[#0A026E]">
                      Seu nome
                    </label>
                    <input
                      id="price-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder="Ex.: Arshell Machava"
                      className="mt-1.5 w-full rounded-lg border border-[#D8DBF8] bg-[#F4F5FE] px-3.5 py-2.5 text-sm text-[#0A026E] placeholder:text-[#7E82B5] focus:border-[#1203BE] focus:bg-white focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="price-contact"
                      className="block text-xs font-medium text-[#0A026E]"
                    >
                      E-mail ou telefone / WhatsApp
                    </label>
                    <input
                      id="price-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact) setErrors((p) => ({ ...p, contact: undefined }));
                      }}
                      placeholder="86xxxxxxx ou nome@empresa.com"
                      className="mt-1.5 w-full rounded-lg border border-[#D8DBF8] bg-[#F4F5FE] px-3.5 py-2.5 text-sm text-[#0A026E] placeholder:text-[#7E82B5] focus:border-[#1203BE] focus:bg-white focus:outline-none"
                    />
                    {errors.contact && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.contact}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="price-notes" className="block text-xs font-medium text-[#0A026E]">
                    Detalhes do projeto (opcional)
                  </label>
                  <input
                    id="price-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex.: Preciso de um site institucional para a minha empresa..."
                    className="mt-1.5 w-full rounded-lg border border-[#D8DBF8] bg-[#F4F5FE] px-3.5 py-2.5 text-sm text-[#0A026E] placeholder:text-[#7E82B5] focus:border-[#1203BE] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#1203BE] bg-white px-5 py-2.5 text-sm font-semibold text-[#1203BE] hover:bg-[#1203BE] hover:text-white transition-colors cursor-pointer"
                >
                  Enviar pedido para {selectedPlan.service}
                </button>
              </form>
            ) : (
              <div className="space-y-3 py-2">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E]">
                  <CheckCircle2 className="h-5 w-5" />
                  Pedido registado
                </div>
                <p className="text-sm text-[#4B4888] leading-relaxed">
                  Obrigado, <strong className="text-[#0A026E]">{name}</strong>. Registámos o seu
                  interesse em <strong className="text-[#0A026E]">{selectedPlan.service}</strong> (
                  {formatItemPrice(selectedPlan)}) e entraremos em contacto através de{' '}
                  <strong className="text-[#0A026E]">{contact}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setContact('');
                    setNotes('');
                  }}
                  className="text-xs font-semibold text-[#1203BE] underline underline-offset-4 cursor-pointer"
                >
                  Fazer outro pedido
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

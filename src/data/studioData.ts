export type ProjectCategory =
  | 'Sites & Web Apps'
  | 'Social & Conteúdo'
  | 'Tráfego & Marca';

export interface KlyvoPillar {
  letter: string;
  word: string;
  meaningPt: string;
  description: string;
  application: string;
}

export interface LivePreviewSite {
  id: string;
  name: string;
  domain: string;
  category: ProjectCategory;
  year: string;
  lcp: string;
  score: string;
  conversionLift: string;
  theme: {
    canvas: string;
    surface: string;
    ink: string;
    muted: string;
    accent: string;
    accentText: string;
    border: string;
  };
  headline: string;
  subcopy: string;
  ctaLabel: string;
  navItems: string[];
  highlightMetric: string;
  highlightLabel: string;
  interactiveTabs: {
    label: string;
    title: string;
    stat: string;
  }[];
}

export interface CaseStudy {
  id: string;
  index: string;
  client: string;
  category: ProjectCategory;
  year: string;
  duration: string;
  title: string;
  summary: string;
  primaryMetric: string;
  metricContext: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  stack: string[];
  previewAccent: string;
  previewBg: string;
  previewTitle: string;
  previewSubtitle: string;
  results: {
    value: string;
    label: string;
  }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
}

export interface ProcessPhase {
  step: string;
  title: string;
  days: string;
  summary: string;
  deliverables: string[];
  clientAction: string;
}

export const KLYVO_PILLARS: KlyvoPillar[] = [
  {
    letter: 'K',
    word: 'Knowledge',
    meaningPt: 'Conhecimento de mercado e dados',
    description:
      'Estudamos o comportamento do seu público, os termos pesquisados e os gargalos reais antes de desenhar qualquer tela ou campanha.',
    application: 'Diagnóstico de audiência, busca e funil comercial',
  },
  {
    letter: 'L',
    word: 'Logic',
    meaningPt: 'Lógica em arquitetura e código',
    description:
      'Estruturamos sites, web apps e calendários mensais com hierarquia clara, fluxos diretos e engenharia limpa sem desperdício.',
    application: 'Arquitetura web, UX de web apps e sistemas escaláveis',
  },
  {
    letter: 'Y',
    word: 'Yield',
    meaningPt: 'Rendimento e retorno mensurável',
    description:
      'Cada anúncio, página de captura e conteúdo tem meta objetiva: gerar pedidos de orçamento, vendas recorrentes ou usuários ativos.',
    application: 'Tráfego pago, CRO e acompanhamento de ROAS',
  },
  {
    letter: 'V',
    word: 'Visual',
    meaningPt: 'Visual memorável e autoral',
    description:
      'Logotipos, interfaces e peças sociais construídas com direção de arte consistente para diferenciar sua marca no primeiro segundo.',
    application: 'Logotipos, design systems e criação de conteúdos',
  },
  {
    letter: 'O',
    word: 'Open',
    meaningPt: 'Aberto, transparente e sem amarras',
    description:
      'Código proprietário, contas de anúncios no seu nome e planeamento mensal visível para você acompanhar cada entrega com autonomia.',
    application: 'Propriedade total de código, dados e ativos digitais',
  },
];

export const INSTITUTIONAL_IDENTITY = {
  history: {
    number: '01',
    title: 'História',
    text: 'Fundada por Arshell Machava, a Klyvo nasce com o propósito de desenvolver soluções inovadoras, construir relações de confiança e criar valor no mercado.',
  },
  mission: {
    number: '02',
    title: 'Missão',
    text: 'Oferecer soluções eficientes e inovadoras, garantindo qualidade e satisfação aos clientes.',
  },
  vision: {
    number: '03',
    title: 'Visão',
    text: 'Ser uma empresa de referência, reconhecida pela excelência, inovação e credibilidade.',
  },
  values: {
    number: '04',
    title: 'Valores',
    items: [
      'Integridade',
      'Excelência',
      'Inovação',
      'Compromisso',
      'Confiança',
      'Profissionalismo',
    ],
  },
  objectives: {
    number: '05',
    title: 'Objetivos',
    items: [
      'Desenvolver soluções de qualidade',
      'Conquistar a confiança dos clientes',
      'Estabelecer parcerias estratégicas',
      'Expandir a presença no mercado',
      'Promover o crescimento sustentável',
    ],
  },
  positioning: {
    number: '06',
    title: 'Posicionamento no mercado',
    text: 'A Klyvo posiciona-se como uma empresa moderna e orientada para a inovação, qualidade e excelência, comprometida com a criação de soluções e valor para os seus clientes e parceiros.',
  },
} as const;

export const LIVE_PREVIEW_SITES: LivePreviewSite[] = [
  {
    id: 'kinetik',
    name: 'Kinetik Frota',
    domain: 'app.kinetikfrota.io',
    category: 'Sites & Web Apps',
    year: '2026',
    lcp: '0,5s',
    score: '100/100',
    conversionLift: '+142% demos B2B',
    theme: {
      canvas: '#FFFFFF',
      surface: '#F4F5FE',
      ink: '#0A026E',
      muted: '#4B4888',
      accent: '#1203BE',
      accentText: '#FFFFFF',
      border: '#D8DBF8',
    },
    headline: 'Site institucional e web app de telemetria para frotas elétricas.',
    subcopy:
      'Plataforma web completa com simulador de ROI na entrada e painel de acompanhamento de recargas em tempo real.',
    ctaLabel: 'Abrir Painel Web App',
    navItems: ['Site', 'Web App', 'Planos'],
    highlightMetric: '-31%',
    highlightLabel: 'custo operacional por veículo',
    interactiveTabs: [
      { label: 'Web App', title: 'Painel de Despacho · 148 veículos', stat: '99,4% entregas no prazo' },
      { label: 'Site', title: 'Calculadora ROI para decisores', stat: 'Conversão de 6,8% em leads' },
      { label: 'Marca', title: 'Logotipo geométrico e guia visual', stat: 'Sistema completo em 10 dias' },
    ],
  },
  {
    id: 'nomade',
    name: 'Nómade Torra',
    domain: 'nomadetorra.com',
    category: 'Social & Conteúdo',
    year: '2026',
    lcp: '0,6s',
    score: '99/100',
    conversionLift: '+210% alcance orgânico',
    theme: {
      canvas: '#0A026E',
      surface: '#1203BE',
      ink: '#FFFFFF',
      muted: '#D5D7FF',
      accent: '#FFFFFF',
      accentText: '#1203BE',
      border: '#2B22D6',
    },
    headline: 'Planeamento mensal, criação de conteúdos e loja digital integrados.',
    subcopy:
      'Calendário editorial de 24 publicações mensais, vídeos curtos e página de assinatura sincronizados com lançamentos de safra.',
    ctaLabel: 'Ver Planeamento Mensal',
    navItems: ['Conteúdo', 'Redes', 'Loja'],
    highlightMetric: '24/mês',
    highlightLabel: 'peças planeadas e publicadas',
    interactiveTabs: [
      { label: 'Semana 1', title: 'Bastidores da torra · Reels + Carrossel', stat: '48 mil visualizações orgânicas' },
      { label: 'Semana 2', title: 'Guia de extração · Conteúdo educativo', stat: '1.340 salvamentos no Instagram' },
      { label: 'Semana 3', title: 'Campanha assinatura · Conversão direta', stat: '+64% novos assinantes' },
    ],
  },
  {
    id: 'vertice',
    name: 'Vértice Arquitetura',
    domain: 'verticearq.com',
    category: 'Tráfego & Marca',
    year: '2026',
    lcp: '0,5s',
    score: '99/100',
    conversionLift: 'ROAS 5,4x em mídia',
    theme: {
      canvas: '#FFFFFF',
      surface: '#F4F5FE',
      ink: '#0A026E',
      muted: '#4B4888',
      accent: '#1203BE',
      accentText: '#FFFFFF',
      border: '#D8DBF8',
    },
    headline: 'Novo logotipo, site de alta autoridade e tráfego pago segmentado.',
    subcopy:
      'Construímos a identidade visual da marca, o portfólio web e campanhas de pesquisa e LinkedIn para captar contratos corporativos.',
    ctaLabel: 'Ver Métricas de Tráfego',
    navItems: ['Logotipo', 'Site', 'Anúncios'],
    highlightMetric: '+184%',
    highlightLabel: 'pedidos de orçamento qualificados',
    interactiveTabs: [
      { label: 'Google Ads', title: 'Rede de Pesquisa · Intenção B2B', stat: 'CPL reduzido em 41%' },
      { label: 'Meta / LinkedIn', title: 'Anúncios para diretores de operações', stat: '5,4x retorno sobre mídia' },
      { label: 'Identidade', title: 'Logotipo e papelaria executiva', stat: 'Reposicionamento completo' },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'kinetik-case',
    index: '01',
    client: 'Kinetik Frota',
    category: 'Sites & Web Apps',
    year: '2026',
    duration: '24 dias',
    title: 'Site institucional e web app operacional para gestão de frotas',
    summary:
      'Desenvolvemos o site comercial e a primeira versão do web app de acompanhamento de veículos, reduzindo o carregamento para 0,5s.',
    primaryMetric: '+142%',
    metricContext: 'Em pedidos de demonstração B2B nos primeiros 90 dias',
    challenge:
      'A empresa apresentava o produto com apresentações em PDF e um site lento que não demonstrava o funcionamento real da plataforma.',
    solution:
      'Criamos o site em React e TypeScript com simulador de economia interativo e conectamos o formulário diretamente ao web app de demonstração.',
    deliverables: [
      'Site institucional completo',
      'Web app com painel em tempo real',
      'Calculadora de economia integrada',
      'SEO técnico e rastreamento de eventos',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'API REST'],
    previewAccent: '#1203BE',
    previewBg: '#F4F5FE',
    previewTitle: 'Site comercial e painel web app integrados.',
    previewSubtitle: 'Telemetria, recarga inteligente e conversão no mesmo ecossistema.',
    results: [
      { value: '+142%', label: 'Demos qualificadas' },
      { value: '0,5s', label: 'Carregamento inicial' },
      { value: '100/100', label: 'Performance técnica' },
    ],
  },
  {
    id: 'nomade-case',
    index: '02',
    client: 'Nómade Torra',
    category: 'Social & Conteúdo',
    year: '2026',
    duration: 'Gestão Contínua',
    title: 'Gestão de redes sociais, criação e planeamento mensal de conteúdos',
    summary:
      'Estruturamos um calendário mensal previsível com roteiros, direção visual de posts e ligação direta com a loja digital.',
    primaryMetric: '+210%',
    metricContext: 'Crescimento em alcance orgânico e visitas ao catálogo em 4 meses',
    challenge:
      'A marca publicava sem regularidade nem linha editorial definida, gerando pouco engajamento e baixa recorrência nas redes sociais.',
    solution:
      'Implementamos o planeamento mensal em quatro pilares de conteúdo, produzimos criativos visuais padronizados e integramos os links ao funil de compra.',
    deliverables: [
      'Planeamento mensal de 24 conteúdos',
      'Gestão diária de Instagram e TikTok',
      'Criação de peças e roteiros de vídeo',
      'Relatório mensal de crescimento',
    ],
    stack: ['Calendário Editorial', 'Design Social', 'Roteiros Curtos', 'Análise de Métricas'],
    previewAccent: '#1203BE',
    previewBg: '#1203BE',
    previewTitle: 'Conteúdo mensal planeado com consistência visual.',
    previewSubtitle: 'Do roteiro e design à publicação programada e resposta à comunidade.',
    results: [
      { value: '+210%', label: 'Alcance orgânico' },
      { value: '24/mês', label: 'Conteúdos entregues' },
      { value: '+64%', label: 'Vendas via redes' },
    ],
  },
  {
    id: 'vertice-case',
    index: '03',
    client: 'Vértice Arquitetura',
    category: 'Tráfego & Marca',
    year: '2026',
    duration: '20 dias + Mídia',
    title: 'Criação de logotipo, landing page e gestão de tráfego pago B2B',
    summary:
      'Redesenhamos o logotipo e a identidade visual, publicamos nova página de captura e escalamos campanhas no Google e Meta Ads.',
    primaryMetric: '5,4x',
    metricContext: 'Retorno sobre investimento em tráfego pago no trimestre',
    challenge:
      'A identidade antiga não transmitia solidez para contratos corporativos e os anúncios enviavam cliques para uma página genérica.',
    solution:
      'Criamos o novo logotipo geométrico, uma landing page de alta velocidade específica por segmento e segmentação de tráfego pago por cargo e região.',
    deliverables: [
      'Logotipo e manual de identidade',
      'Landing page dedicada por campanha',
      'Gestão de Google Ads e Meta Ads',
      'Painel de acompanhamento de CPL e ROAS',
    ],
    stack: ['Identidade Visual', 'Google Ads', 'Meta Ads', 'Landing Page'],
    previewAccent: '#1203BE',
    previewBg: '#F4F5FE',
    previewTitle: 'Identidade forte alinhada a anúncios de alta intenção.',
    previewSubtitle: 'Logotipo novo, página dedicada e tráfego pago orientado a lucro.',
    results: [
      { value: '5,4x', label: 'ROAS em mídia paga' },
      { value: '+184%', label: 'Orçamentos recebidos' },
      { value: '-41%', label: 'Custo por lead' },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Antes contratávamos um freelancer para o site, outro para o logotipo e outra agência para anúncios. Na Klyvo tudo conversou desde o primeiro dia e os pedidos de orçamento mais que dobraram.',
    author: 'Henrique Vasconcelos',
    role: 'Diretor Comercial',
    company: 'Kinetik Frota',
    outcome: '+142% em demos com site + web app integrados',
  },
  {
    id: 't2',
    quote:
      'O planeamento mensal de conteúdos tirou um peso enorme da nossa equipa. Recebemos o calendário fechado com antecedência, peças alinhadas à nossa identidade e tráfego pago trazendo clientes reais.',
    author: 'Marina Albuquerque',
    role: 'Sócia-Diretora',
    company: 'Vértice Arquitetura',
    outcome: '5,4x de retorno em campanhas de tráfego pago',
  },
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    step: '01',
    title: 'Knowledge · Diagnóstico e Estratégia',
    days: 'Dias 1 a 3',
    summary:
      'Analisamos seu mercado, público, concorrência e canais atuais para definir exatamente o que construir no site, web app, identidade ou campanhas.',
    deliverables: [
      'Mapa estratégico de posicionamento',
      'Arquitetura de páginas ou fluxo do web app',
      'Plano de canais para conteúdo e tráfego pago',
    ],
    clientAction: '1 reunião de alinhamento de 45 minutos',
  },
  {
    step: '02',
    title: 'Visual & Logic · Direção Criativa e Protótipo',
    days: 'Dias 4 a 10',
    summary:
      'Desenhamos o logotipo, sistema visual, telas navegáveis ou a primeira grade de planeamento mensal de conteúdos para aprovação direta.',
    deliverables: [
      'Logotipo, paleta e guia visual (quando contratado)',
      'Protótipo interativo desktop e mobile',
      'Linha editorial e calendário do primeiro mês',
    ],
    clientAction: 'Validação visual direta em link de preview',
  },
  {
    step: '03',
    title: 'Engenharia, Conteúdo e Implementação',
    days: 'Dias 11 a 20',
    summary:
      'Codificamos o site ou web app com carregamento instantâneo, produzimos as peças de conteúdo e configuramos pixels, APIs e campanhas de tráfego pago.',
    deliverables: [
      'Código limpo em produção com nota 95+ no Lighthouse',
      'Pacote de conteúdos prontos e agendados',
      'Campanhas estruturadas no Google e Meta Ads',
    ],
    clientAction: 'Revisão em ambiente de homologação',
  },
  {
    step: '04',
    title: 'Yield & Open · Publicação e Escala Contínua',
    days: 'Dia 21 em diante',
    summary:
      'Publicamos tudo com domínio, segurança e rastreamento no seu nome, acompanhando métricas semanais para otimizar retorno e planeamento mensal.',
    deliverables: [
      'Publicação oficial e entrega de acessos',
      'Relatório claro de leads, alcance e ROAS',
      'Ciclo mensal contínuo de conteúdo e tráfego',
    ],
    clientAction: 'Acesso aberto a todos os dados e contas',
  },
];

export const PROJECT_TYPES = [
  {
    id: 'site',
    label: 'Site Institucional ou Landing Page',
    basePrice: 11000,
    baseWeeks: 2,
    desc: 'Site sob medida focado em autoridade, velocidade e conversão.',
  },
  {
    id: 'webapp',
    label: 'Web App / Plataforma Sob Medida',
    basePrice: 18000,
    baseWeeks: 4,
    desc: 'Aplicação web interativa com painéis, áreas logadas e APIs.',
  },
  {
    id: 'growth-monthly',
    label: 'Redes Sociais + Conteúdo + Tráfego',
    basePrice: 7500,
    baseWeeks: 2,
    desc: 'Gestão mensal de redes, criação/planeamento de conteúdos e anúncios.',
  },
  {
    id: 'full-brand',
    label: 'Pacote Completo: Marca + Site + Growth',
    basePrice: 22000,
    baseWeeks: 4,
    desc: 'Logotipo, site profissional, calendário mensal e estrutura de tráfego.',
  },
] as const;

export const SCALE_OPTIONS = [
  { id: 'essential', label: 'Escopo Essencial', multiplier: 1.0, extraWeeks: 0 },
  { id: 'growth', label: 'Escopo Crescimento', multiplier: 1.22, extraWeeks: 1 },
  { id: 'scale', label: 'Escopo Escala Total', multiplier: 1.45, extraWeeks: 2 },
] as const;

export const ADDON_FEATURES = [
  { id: 'logo', label: 'Criação de Logotipo e Identidade Visual', price: 3000, weeks: 1 },
  { id: 'content-plan', label: 'Planeamento e Criação de Conteúdos Mensais', price: 2200, weeks: 0.5 },
  { id: 'paid-traffic', label: 'Gestão de Tráfego Pago (Google & Meta Ads)', price: 2500, weeks: 0.5 },
  { id: 'social-mgmt', label: 'Gestão Completa de Redes Sociais', price: 2100, weeks: 0.5 },
  { id: 'seo-analytics', label: 'SEO Técnico, Pixels e Painel de Conversão', price: 1800, weeks: 0 },
] as const;

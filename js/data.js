// Site content in both languages. Plain data: main.js renders it.

const COPY = {
  EN: {
    langLabel: 'PT', langAria: 'Mudar para português', menu: 'Menu',
    navAbout: 'About', navStack: 'Stack', navExperience: 'Experience',
    navProjects: 'Projects', navEngineering: 'Engineering', navContact: 'Contact',
    heroAvailable: 'Based in Chapecó, Brazil. Open to opportunities.',
    heroTitle: 'Building software that scales.',
    heroSub: 'Software Engineer specialized in Backend and Full Stack, passionate about architecture, distributed systems and building scalable products.',
    ctaWork: 'View my work', ctaContact: 'Get in touch',
    flowHint: 'The kind of system I work on: many channels, one inbox. Pick a channel to send something through.',
    flowServices: 'Services', flowData: 'Data', flowInbox: 'Inbox', flowWaiting: 'Waiting',
    aboutTitle: 'I ship features end to end, from the data layer to the interface.',
    aboutP1: 'Backend-focused full-stack engineer with three years of professional experience. I work on a large omnichannel customer-service platform in production — WhatsApp, Telegram, web chat and telephony, with AI assistants, CRM and scheduling.',
    aboutP2: 'Day to day that means Node.js and Express services over MongoDB and Redis, REST API design, real-time flows over Socket.io, and a React 19 / Next.js App Router frontend. I trace and fix defects in long-running services and rework data access paths so they scale with the dataset rather than with the records loaded into memory.',
    metricYears: 'Years experience', metricCompanies: 'Companies shipped for',
    metricIntegrations: 'ERP integrations', metricTechnologies: 'Technologies',
    stackTitle: 'The tools I reach for, grouped by where they sit.',
    stackSub: 'Depth over breadth: the backend and data rows are where I spend most of my time.',
    expTitle: 'Five teams, one constant: production systems with real users.',
    projTitle: 'Selected work — products, services and engineering studies.',
    badgePrivate: 'Private repo',
    viewRepo: 'View repository',
    dcDesc: 'SaaS that lets drivers measure the real profitability of each ride instead of guessing from gross earnings.',
    dcProblem: 'Ride-hailing apps report what a trip paid, not what it cost. Drivers need net margin per ride, per shift and per platform.',
    engTitle: 'Code is the output. The system is the work.',
    engSub: 'I design around explicit boundaries: business rules that do not know about HTTP, infrastructure that can be swapped, and data access that stays predictable as the dataset grows.',
    engFlowLabel: 'Request path', engPrinciplesLabel: 'Principles I build on',
    ghTitle: 'Public activity, pulled live from the GitHub API.',
    ghLanguages: 'Languages by repository', ghRecent: 'Recently updated', ghLoading: 'Loading from GitHub…',
    ghError: 'GitHub did not respond. The full list is on my profile.', ghProfile: 'See my GitHub profile',
    contactTitle: "Let's build something great.",
    contactSub: 'Open to backend and full-stack roles, and happy to talk architecture with anyone building something complex.'
  },
  PT: {
    langLabel: 'EN', langAria: 'Switch to English', menu: 'Menu',
    navAbout: 'Sobre', navStack: 'Stack', navExperience: 'Experiência',
    navProjects: 'Projetos', navEngineering: 'Engenharia', navContact: 'Contato',
    heroAvailable: 'Em Chapecó, SC. Aberto a oportunidades.',
    heroTitle: 'Construindo software que escala.',
    heroSub: 'Software Engineer especializado em Backend e Full Stack, apaixonado por arquitetura, sistemas distribuídos e construção de produtos escaláveis.',
    ctaWork: 'Ver projetos', ctaContact: 'Entrar em contato',
    flowHint: 'O tipo de sistema em que trabalho: vários canais, um só atendimento. Escolha um canal para enviar algo.',
    flowServices: 'Serviços', flowData: 'Dados', flowInbox: 'Atendimento', flowWaiting: 'Aguardando',
    aboutTitle: 'Entrego features de ponta a ponta, do banco de dados à interface.',
    aboutP1: 'Desenvolvedor full stack com foco em backend e três anos de experiência profissional. Trabalho em uma grande plataforma de atendimento omnichannel em produção — WhatsApp, Telegram, web chat e telefonia, com assistentes de IA, CRM e agendamentos.',
    aboutP2: 'No dia a dia isso significa serviços Node.js e Express sobre MongoDB e Redis, design de APIs REST, fluxos em tempo real com Socket.io e um frontend React 19 / Next.js App Router. Investigo e corrijo defeitos em serviços de longa execução e reescrevo caminhos de acesso a dados para que escalem com o tamanho do dataset, não com a quantidade de registros carregados em memória.',
    metricYears: 'Anos de experiência', metricCompanies: 'Empresas',
    metricIntegrations: 'Integrações com ERPs', metricTechnologies: 'Tecnologias',
    stackTitle: 'As ferramentas que uso, agrupadas por camada.',
    stackSub: 'Profundidade antes de amplitude: backend e dados são onde passo a maior parte do tempo.',
    expTitle: 'Cinco times, uma constante: sistemas em produção com usuários reais.',
    projTitle: 'Trabalhos selecionados — produtos, serviços e estudos de engenharia.',
    badgePrivate: 'Repo privado',
    viewRepo: 'Ver repositório',
    dcDesc: 'SaaS que permite ao motorista medir a rentabilidade real de cada corrida em vez de estimar pelo valor bruto.',
    dcProblem: 'Os aplicativos mostram quanto a viagem pagou, não quanto ela custou. O motorista precisa de margem líquida por corrida, por turno e por plataforma.',
    engTitle: 'Código é o resultado. O sistema é o trabalho.',
    engSub: 'Projeto em torno de fronteiras explícitas: regras de negócio que não conhecem HTTP, infraestrutura substituível e acesso a dados que permanece previsível conforme o dataset cresce.',
    engFlowLabel: 'Caminho da requisição', engPrinciplesLabel: 'Princípios que sigo',
    ghTitle: 'Atividade pública, direto da API do GitHub.',
    ghLanguages: 'Linguagens por repositório', ghRecent: 'Atualizados recentemente', ghLoading: 'Carregando do GitHub…',
    ghError: 'O GitHub não respondeu. A lista completa está no meu perfil.', ghProfile: 'Ver meu perfil no GitHub',
    contactTitle: 'Vamos construir algo bom.',
    contactSub: 'Aberto a vagas de backend e full stack, e sempre disponível para conversar sobre arquitetura com quem constrói sistemas complexos.'
  }
};

const STACK = {
  EN: [
    { name: 'Backend', items: ['Node.js', 'TypeScript', 'Fastify', 'Express', 'REST APIs', 'WebSockets'] },
    { name: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'React Query', 'Tailwind'] },
    { name: 'Data', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'Aggregations'] },
    { name: 'Infrastructure', items: ['Docker', 'Linux', 'Git', 'CI/CD', 'Cloudflare'] },
    { name: 'Architecture', items: ['Clean Architecture', 'SOLID', 'DDD', 'Distributed systems', 'Microservices'] }
  ],
  PT: [
    { name: 'Backend', items: ['Node.js', 'TypeScript', 'Fastify', 'Express', 'APIs REST', 'WebSockets'] },
    { name: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'React Query', 'Tailwind'] },
    { name: 'Dados', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'Aggregations'] },
    { name: 'Infraestrutura', items: ['Docker', 'Linux', 'Git', 'CI/CD', 'Cloudflare'] },
    { name: 'Arquitetura', items: ['Clean Architecture', 'SOLID', 'DDD', 'Sistemas distribuídos', 'Microsserviços'] }
  ]
};

const EXPERIENCE = [
  {
    company: 'IXC Soft · Opa! Suite', current: true, start: '2025-11', end: null,
    role: { EN: 'Software Engineer', PT: 'Software Engineer' },
    period: { EN: 'Nov 2025 — Present', PT: 'Nov 2025 — Atual' },
    place: 'Chapecó, SC',
    points: {
      EN: [
        'Designed and delivered department-wide internal calling and transfer end to end — from the Asterisk telephony layer through call-record persistence and REST endpoints to real-time events in the React interface, with EN/ES localization and unit tests.',
        'Reworked MongoDB access paths so queries scale with the size of the dataset instead of the number of records loaded into memory, using indexes and aggregation pipelines.',
        'Integrated five third-party ISP ERP providers, each with its own auth model, pagination rules and failure modes — including a migration to token-based authentication.',
        'Diagnosed and fixed reliability defects in long-running services, including a resource leak in an event-driven telephony integration that caused intermittent loss of connectivity.',
        "Delivered features across the product's AI environment: assistants, MCP servers, knowledge-base ingestion, spend budgeting and logging."
      ],
      PT: [
        'Projetei e entreguei ligação e transferência interna entre departamentos de ponta a ponta — da camada de telefonia Asterisk à persistência de registros, endpoints REST e eventos em tempo real na interface React, com localização EN/ES e testes unitários.',
        'Reescrevi caminhos de acesso ao MongoDB para que as consultas escalem com o tamanho do dataset, e não com a quantidade de registros carregados em memória, usando índices e aggregation pipelines.',
        'Integrei cinco ERPs de provedores terceiros, cada um com seu modelo de autenticação, regras de paginação e modos de falha — incluindo a migração para autenticação por token.',
        'Diagnostiquei e corrigi defeitos de confiabilidade em serviços de longa execução, incluindo um vazamento de recursos em uma integração de telefonia orientada a eventos que causava perda intermitente de conectividade.',
        'Entreguei features no ambiente de IA do produto: assistentes, servidores MCP, ingestão de base de conhecimento, controle de gastos e logging.'
      ]
    },
    tech: ['Node.js', 'Express', 'MongoDB', 'Redis', 'Socket.io', 'Asterisk (AMI/AGI)', 'Next.js', 'React 19', 'TypeScript', 'React Query', 'Vitest', 'Docker']
  },
  {
    company: 'ServeSoft Sistemas', current: false, start: '2024-05', end: '2025-10',
    role: { EN: 'Software Developer', PT: 'Software Developer' },
    period: { EN: 'May 2024 — Oct 2025', PT: 'Mai 2024 — Out 2025' },
    place: 'Campina Grande, PB',
    points: {
      EN: [
        'Built and maintained web, mobile and desktop applications with Java, Node.js and Dart, working the full delivery cycle from requirements to release.',
        'Built and consumed REST integrations with external systems, handling error propagation and data-format differences between providers.',
        'Collaborated with multidisciplinary teams on architecture and long-term maintenance decisions for scalable business software.'
      ],
      PT: [
        'Desenvolvi e mantive aplicações web, mobile e desktop com Java, Node.js e Dart, atuando em todo o ciclo de entrega, do requisito ao release.',
        'Construí e consumi integrações REST com sistemas externos, tratando propagação de erros e diferenças de formato entre provedores.',
        'Colaborei com times multidisciplinares em decisões de arquitetura e manutenção de longo prazo para software de negócio escalável.'
      ]
    },
    tech: ['Java', 'Node.js', 'Dart', 'REST APIs', 'Automated testing']
  },
  {
    company: 'eCondos', current: false, start: '2025-07', end: '2025-09',
    role: { EN: 'Full-stack Developer', PT: 'Desenvolvedor Full Stack' },
    period: { EN: 'Jul 2025 — Sep 2025', PT: 'Jul 2025 — Set 2025' },
    place: 'Campina Grande, PB',
    points: {
      EN: [
        'Delivered full-stack web features end to end, covering both API endpoints and the interfaces consuming them.',
        'Worked on a short engagement timeline, taking features from specification to working software.'
      ],
      PT: [
        'Entreguei features web full stack de ponta a ponta, cobrindo tanto os endpoints da API quanto as interfaces que os consomem.',
        'Atuei em um contrato de prazo curto, levando features da especificação ao software funcionando.'
      ]
    },
    tech: ['JavaScript', 'Node.js', 'React', 'REST APIs']
  },
  {
    company: 'Healz', current: false, start: '2025-04', end: '2025-06',
    role: { EN: 'Backend Developer / Backend Product Owner', PT: 'Backend Developer / Backend Product Owner' },
    period: { EN: 'Apr 2025 — Jun 2025', PT: 'Abr 2025 — Jun 2025' },
    place: 'Remote',
    points: {
      EN: [
        'Owned the backend scope of a partner-management MVP: defined the roadmap, prioritized features and led the project from concept to delivery.',
        'Designed the system architecture and business rules — approval workflows, partner configuration and commission models.',
        'Built modular Node.js services over PostgreSQL with explicit authentication and authorization boundaries, validating each iteration with stakeholders.'
      ],
      PT: [
        'Fui responsável pelo escopo de backend de um MVP de gestão de parceiros: defini o roadmap, priorizei features e conduzi o projeto do conceito à entrega.',
        'Desenhei a arquitetura do sistema e as regras de negócio — fluxos de aprovação, configuração de parceiros e modelos de comissão.',
        'Construí serviços Node.js modulares sobre PostgreSQL com fronteiras explícitas de autenticação e autorização, validando cada iteração com stakeholders.'
      ]
    },
    tech: ['Node.js', 'PostgreSQL', 'REST APIs', 'Modular architecture']
  },
  {
    company: 'Akasoft Tecnologia', current: false, start: '2023-12', end: '2024-05',
    role: { EN: 'Full-stack Developer', PT: 'Desenvolvedor Full Stack' },
    period: { EN: 'Dec 2023 — May 2024', PT: 'Dez 2023 — Mai 2024' },
    place: 'Campina Grande, PB',
    points: {
      EN: [
        'Built business-oriented full-stack web applications, delivering both server-side logic and user-facing interfaces.',
        'Focused on application performance and usability across active business projects.'
      ],
      PT: [
        'Desenvolvi aplicações web full stack orientadas a negócio, entregando tanto a lógica de servidor quanto as interfaces de usuário.',
        'Foco em performance e usabilidade da aplicação em projetos de negócio ativos.'
      ]
    },
    tech: ['JavaScript', 'Node.js', 'React']
  }
];

const DC_ARCH = {
  EN: [
    { layer: 'Monorepo', value: 'Turborepo + pnpm workspaces' },
    { layer: 'Web', value: 'Next.js App Router, shared UI package' },
    { layer: 'API', value: 'Fastify with end-to-end typed oRPC contracts' },
    { layer: 'Domain', value: 'api / auth / db packages, isolated business logic' },
    { layer: 'Data', value: 'Prisma over PostgreSQL' },
    { layer: 'Runtime', value: 'Docker Compose, Biome, Vitest' }
  ],
  PT: [
    { layer: 'Monorepo', value: 'Turborepo + pnpm workspaces' },
    { layer: 'Web', value: 'Next.js App Router, pacote de UI compartilhado' },
    { layer: 'API', value: 'Fastify com contratos oRPC tipados ponta a ponta' },
    { layer: 'Domínio', value: 'pacotes api / auth / db, lógica de negócio isolada' },
    { layer: 'Dados', value: 'Prisma sobre PostgreSQL' },
    { layer: 'Runtime', value: 'Docker Compose, Biome, Vitest' }
  ]
};

const PROJECTS = [
  { name: 'Arremata AI', url: '', visibility: { EN: 'Private', PT: 'Privado' },
    desc: { EN: 'Search over public auction property listings, with collection and ranking of new lots as they are published.', PT: 'Busca em anúncios de imóveis de leilão público, com coleta e ranqueamento de novos lotes conforme são publicados.' },
    tech: ['TypeScript', 'Node.js', 'Next.js', 'PostgreSQL'] },
  { name: 'Chat', url: 'https://github.com/arturmois/chat-react', visibility: { EN: 'Public', PT: 'Público' },
    desc: { EN: 'Real-time chat interface over WebSockets — rooms, presence and message streams on a React client.', PT: 'Interface de chat em tempo real sobre WebSockets — salas, presença e streams de mensagens em um cliente React.' },
    tech: ['React', 'TypeScript', 'Socket.io'] },
  { name: 'AWS Microservices', url: 'https://github.com/arturmois/aws-microservices', visibility: { EN: 'Public', PT: 'Público' },
    desc: { EN: 'Service decomposition study on AWS managed infrastructure: independent deploys, queues between services and infrastructure as code.', PT: 'Estudo de decomposição em serviços sobre infraestrutura gerenciada da AWS: deploys independentes, filas entre serviços e infraestrutura como código.' },
    tech: ['Node.js', 'AWS', 'IaC'] },
  { name: 'Cinema Microservice', url: 'https://github.com/arturmois/cinema-microservice', visibility: { EN: 'Public', PT: 'Público' },
    desc: { EN: 'Booking API split into independent services — catalog, showtimes and payment — communicating over HTTP contracts.', PT: 'API de reservas dividida em serviços independentes — catálogo, sessões e pagamento — comunicando-se por contratos HTTP.' },
    tech: ['Node.js', 'MongoDB', 'Docker'] },
  { name: 'Turborepo Template', url: 'https://github.com/arturmois/turborepo-template', visibility: { EN: 'Public', PT: 'Público' },
    desc: { EN: 'Monorepo starting point: pnpm workspaces, shared TypeScript and lint config, typed packages wired for incremental builds.', PT: 'Ponto de partida para monorepo: pnpm workspaces, configuração compartilhada de TypeScript e lint, pacotes tipados prontos para builds incrementais.' },
    tech: ['TypeScript', 'Turborepo', 'pnpm'] },
  { name: 'CryptoHodler', url: 'https://github.com/arturmois/cryptohodler', visibility: { EN: 'Public', PT: 'Público' },
    desc: { EN: 'Multicoin trading bot for Binance: strategy execution against the exchange API with position tracking.', PT: 'Bot de trading multimoeda para a Binance: execução de estratégia contra a API da exchange com acompanhamento de posições.' },
    tech: ['Node.js', 'Binance API'] },
  { name: 'Firebird Integration', url: 'https://github.com/arturmois/firebird-app', visibility: { EN: 'Public', PT: 'Público' },
    desc: { EN: 'Integration layer that exposes legacy Firebird databases through a modern API surface.', PT: 'Camada de integração que expõe bancos Firebird legados através de uma API moderna.' },
    tech: ['Node.js', 'Firebird'] },
  { name: 'Bora Treinar', url: '', visibility: { EN: 'Private · WIP', PT: 'Privado · WIP' },
    desc: { EN: 'Work in progress — description to be added.', PT: 'Em desenvolvimento — descrição a ser adicionada.' },
    tech: ['TypeScript'] }
];

const LAYERS = {
  EN: [
    { name: 'Client', note: 'Next.js · React' },
    { name: 'API', note: 'HTTP · WebSockets' },
    { name: 'Application', note: 'use cases' },
    { name: 'Domain', note: 'business rules' },
    { name: 'Infrastructure', note: 'adapters · integrations' },
    { name: 'Database', note: 'PostgreSQL · MongoDB · Redis' }
  ],
  PT: [
    { name: 'Client', note: 'Next.js · React' },
    { name: 'API', note: 'HTTP · WebSockets' },
    { name: 'Application', note: 'casos de uso' },
    { name: 'Domain', note: 'regras de negócio' },
    { name: 'Infrastructure', note: 'adapters · integrações' },
    { name: 'Database', note: 'PostgreSQL · MongoDB · Redis' }
  ]
};

const PRINCIPLES = {
  EN: [
    { name: 'Clean Architecture', note: 'Business rules that never import a framework.' },
    { name: 'SOLID', note: 'Boundaries drawn so a change lands in one place.' },
    { name: 'Domain-Driven Design', note: 'Names in the code that match names in the business.' },
    { name: 'Event-driven', note: 'Real-time flows over sockets and message queues.' },
    { name: 'API Design', note: 'Predictable contracts, versioned and documented.' },
    { name: 'Scalability', note: 'Queries that scale with the dataset, not the load.' },
    { name: 'Distributed systems', note: 'Retries, idempotency and provider failure modes.' },
    { name: 'Observability', note: 'Logs and traces that make defects reproducible.' }
  ],
  PT: [
    { name: 'Clean Architecture', note: 'Regras de negócio que nunca importam um framework.' },
    { name: 'SOLID', note: 'Fronteiras desenhadas para que a mudança caia em um só lugar.' },
    { name: 'Domain-Driven Design', note: 'Nomes no código que correspondem aos nomes do negócio.' },
    { name: 'Event-driven', note: 'Fluxos em tempo real sobre sockets e filas de mensagens.' },
    { name: 'API Design', note: 'Contratos previsíveis, versionados e documentados.' },
    { name: 'Escalabilidade', note: 'Consultas que escalam com o dataset, não com a carga.' },
    { name: 'Sistemas distribuídos', note: 'Retries, idempotência e modos de falha de provedores.' },
    { name: 'Observabilidade', note: 'Logs e traces que tornam defeitos reproduzíveis.' }
  ]
};

// Hero diagram: one entry per channel, in the order the wires are drawn.
const CHANNELS = [
  { id: 'whatsapp', name: { EN: 'WhatsApp', PT: 'WhatsApp' }, event: { EN: 'New message', PT: 'Nova mensagem' } },
  { id: 'telegram', name: { EN: 'Telegram', PT: 'Telegram' }, event: { EN: 'New message', PT: 'Nova mensagem' } },
  { id: 'webchat', name: { EN: 'Web chat', PT: 'Web chat' }, event: { EN: 'Chat started', PT: 'Conversa iniciada' } },
  { id: 'phone', name: { EN: 'Phone', PT: 'Telefone' }, event: { EN: 'Call transferred', PT: 'Ligação transferida' } }
];

const METRICS = { years: '3+', companies: '5', integrations: '5', technologies: '20+' };

const GITHUB_USER = 'arturmois';

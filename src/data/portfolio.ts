export type ProjectCaseStudy = {
  problem: string;
  decision: string;
  result: string;
  architecture: string[];
  codeLanguage: string;
  code: string[];
};

export type Project = {
  title: string;
  slug: string;
  status: 'En producción' | 'En desarrollo' | 'Proyecto técnico';
  description: string;
  impact: string;
  tags: string[];
  repository?: string;
  href?: string;
  featured?: boolean;
  caseStudy: ProjectCaseStudy;
};

export const profile = {
  name: 'Roger Cedeño',
  role: 'Full Stack Developer',
  location: 'Ecuador · GMT-5',
  email: 'grarogccee@gmail.com',
  github: 'https://github.com/R0ger130296',
  linkedin: 'https://www.linkedin.com/',
  summary:
    'Diseño y construyo productos web y móviles que convierten procesos complejos en experiencias claras, rápidas y mantenibles.',
};

export const projects: Project[] = [
  {
    title: 'allkaraoke',
    slug: 'allkaraoke',
    status: 'En producción',
    description: 'Plataforma web de karaoke en tiempo real con análisis de audio en navegador, arquitectura edge y sincronización P2P.',
    impact: 'Experiencia web interactiva en el borde mediante Cloudflare Workers, PartyKit y WebRTC para audio directo.',
    tags: ['React', 'TypeScript', 'Cloudflare', 'Tailwind CSS'],
    repository: 'allkaraoke',
    href: 'https://github.com/R0ger130296/allkaraoke',
    featured: true,
    caseStudy: {
      problem: 'Sincronizar letras, audio y análisis de pitch de usuarios concurrentes sin incurrir en infraestructura pesada de servidores tradicionales.',
      decision: 'Arquitectura edge-first en Cloudflare con PartyKit para mensajería en tiempo real, WebRTC para audio directo y pipeline con Oxc, Storybook 10 y Playwright.',
      result: 'El estándar frontend del ecosistema: cero sobrecosto de servidores dedicados, pruebas de regresión visual automatizadas y experiencia fluida.',
      architecture: ['React 19 UI', 'PartyKit Room', 'WebRTC P2P', 'Cloudflare Edge', 'Audio Engine'],
      codeLanguage: 'TypeScript',
      code: [
        'const room = usePartySocket({',
        '  host: PARTYKIT_HOST,',
        '  room: roomId,',
        '  onMessage: (evt) => syncTrack(JSON.parse(evt.data)),',
        '});',
        'return <KaraokePlayer room={room} pitch={pitch} />;',
      ],
    },
  },
  {
    title: 'Auriga',
    slug: 'auriga',
    status: 'En desarrollo',
    description: 'Plataforma retail y de talleres multimarca con Clean Architecture en .NET 8, CQRS, dominio desacoplado y UI en React 19.',
    impact: 'Estandariza flujos de órdenes, técnicos y facturación multisede con reglas de negocio aisladas de la infraestructura.',
    tags: ['React', '.NET 8', 'SQL Server', 'Azure'],
    featured: true,
    caseStudy: {
      problem: 'Gestionar operaciones complejas multisede sin que las reglas de negocio queden atrapadas en la base de datos o en la UI.',
      decision: 'Clean Architecture en .NET 8 con CQRS vía MediatR, FluentValidation en pipeline behaviors y persistencia con EF Core 8 sobre Azure SQL.',
      result: 'Una arquitectura enterprise desacoplada con dominio puro, pruebas unitarias aisladas y preparación para broker de eventos asíncronos.',
      architecture: ['React 19 UI', 'Web API (REST)', 'MediatR (CQRS)', 'Domain Core', 'Azure SQL / EF Core'],
      codeLanguage: 'C#',
      code: [
        'public async Task<Result<Guid>> Handle(',
        '    CreateOrderCommand cmd, CancellationToken ct) {',
        '  var order = Order.Create(cmd.Customer, cmd.BrandId);',
        '  await _orders.AddAsync(order, ct);',
        '  await _unitOfWork.CommitAsync(ct);',
        '  return Result.Success(order.Id);',
        '}',
      ],
    },
  },
  {
    title: 'FinanciaApp',
    slug: 'financia-app',
    status: 'En producción',
    description: 'Plataforma PWA para controlar ingresos, gastos, cuentas y presupuestos con sincronización local y experiencia móvil nativa.',
    impact: 'Producto orientado a hábitos financieros saludables con persistencia offline y rendimiento instantáneo.',
    tags: ['React', 'TypeScript', 'PWA'],
    repository: 'financiaApp',
    href: 'https://github.com/R0ger130296/financiaApp',
    featured: true,
    caseStudy: {
      problem: 'Registrar movimientos cotidianos y consultar presupuestos sin obligar al usuario a pensar como contador ni depender de conexión.',
      decision: 'Modelar una PWA instalable con acciones rápidas, estado persistido en el cliente, cálculo reactivo de balances y sincronización resiliente.',
      result: 'Una base de producto instalable, rápida y preparada para acompañar decisiones financieras en cualquier dispositivo.',
      architecture: ['PWA Shell', 'React UI', 'Domain State', 'Persistence'],
      codeLanguage: 'TypeScript',
      code: [
        'const balance = movements.reduce(',
        '  (total, item) => total + signed(item),',
        '  0,',
        ');',
        'return formatMoney(balance);',
      ],
    },
  },
  {
    title: 'App Colaboradores',
    slug: 'app-colaboradores',
    status: 'En producción',
    description: 'Aplicación móvil interna para comunicaciones, tareas, notificaciones y acceso rápido a servicios.',
    impact: 'Mejora la comunicación interna y lleva los flujos de trabajo al dispositivo móvil.',
    tags: ['React Native', 'Expo', 'Firebase'],
    featured: true,
    caseStudy: {
      problem: 'Llevar comunicaciones y tareas internas al canal que las personas realmente tienen disponible durante el día: el móvil.',
      decision: 'Priorizar navegación corta, notificaciones y componentes reutilizables con una capa de datos preparada para conectividad variable.',
      result: 'Menos pasos para acceder a información y una experiencia móvil coherente para tareas frecuentes.',
      architecture: ['Expo', 'React Native', 'Services', 'Firebase'],
      codeLanguage: 'TypeScript',
      code: [
        'const session = await getSession();',
        'const feed = await loadFeed(session.userId);',
        'setItems(feed);',
        'registerPushNotifications();',
      ],
    },
  },
  {
    title: 'DeepSeek Harness',
    slug: 'deepseek-harness',
    status: 'Proyecto técnico',
    description: 'Monorepo de alto rendimiento en TypeScript y Python para evaluación y benchmarking de modelos IA con pipeline en GitLab CI.',
    impact: 'Automatización de pruebas de rendimiento, regresión de inferencia y validación de calidad con herramientas Oxc y Vitest.',
    tags: ['TypeScript', 'Python', 'GitLab CI', 'Docker'],
    caseStudy: {
      problem: 'Evaluar prompts, benchmarks y rendimiento de modelos de lenguaje con consistencia entre entornos locales y CI/CD.',
      decision: 'Estructurar un monorepo pnpm con paquetes compartidos, bindings nativos, hooks con lefthook y verificación automatizada en GitLab CI.',
      result: 'Un arnés de pruebas reproducible con detección temprana de regresiones y tiempos de pipeline optimizados.',
      architecture: ['TypeScript CLI', 'Python Engine', 'Vitest Multi-Config', 'GitLab CI Pipeline'],
      codeLanguage: 'TypeScript',
      code: [
        'const suite = await Harness.benchmark({',
        '  model: "deepseek-coder",',
        '  dataset: "eval-samples.jsonl",',
        '  concurrency: 4,',
        '});',
        'assert(suite.passRate >= 0.95);',
      ],
    },
  },
  {
    title: 'Apollo GraphQL',
    slug: 'apollo-graphql',
    status: 'Proyecto técnico',
    description: 'Backend GraphQL modular con autenticación, autorización, documentación y despliegue en contenedores.',
    impact: 'Base reutilizable para APIs tipadas, seguras y fáciles de evolucionar.',
    tags: ['Node.js', 'GraphQL', 'MongoDB', 'Docker'],
    caseStudy: {
      problem: 'Evitar APIs rígidas cuando distintos clientes necesitan composiciones de datos diferentes.',
      decision: 'Usar un schema tipado con resolvers pequeños, autorización por contexto y módulos desacoplados.',
      result: 'Una base técnica reutilizable que reduce sobre-fetching y mantiene contratos explícitos.',
      architecture: ['Client', 'GraphQL', 'Resolvers', 'MongoDB', 'Docker'],
      codeLanguage: 'GraphQL',
      code: [
        'query Dashboard {',
        '  viewer {',
        '    name',
        '    projects { id status }',
        '  }',
        '}',
      ],
    },
  },
  {
    title: 'Portafolio',
    slug: 'portfolio',
    status: 'En producción',
    description: 'Arquitectura Jamstack moderna con Astro, SSR/SSG híbrido, Keycloak SSO e integración con GitHub API y Vercel.',
    impact: 'Rendimiento 100/100 en Core Web Vitals, tipado estricto de datos y diseño de componentes sin dependencias pesadas.',
    tags: ['Astro', 'TypeScript', 'Vercel', 'Keycloak'],
    repository: 'me_astro',
    href: 'https://github.com/R0ger130296/me_astro',
    caseStudy: {
      problem: 'Presentar experiencia técnica sin caer en un CV plano, demostrando criterio arquitectónico de producto y alto rendimiento.',
      decision: 'Construir una base SSG con islas interactivas ligeras en Astro, tipado exhaustivo en TypeScript y despliegue continuo en Vercel.',
      result: 'El propio portafolio funciona como evidencia del criterio aplicado a UX, frontend, PWA, contratos de datos y entrega continua.',
      architecture: ['Astro Pages', 'Typed Data', 'Static Islands', 'Vercel Edge'],
      codeLanguage: 'Astro',
      code: [
        '<ProjectCard project={project}>',
        '  <ArchitectureDiagram flow={project.caseStudy.architecture} />',
        '  <CodeSnippet language={project.caseStudy.codeLanguage} />',
        '</ProjectCard>',
      ],
    },
  },
];

export const capabilities = [
  { title: 'Frontend de producto', description: 'Interfaces accesibles, responsivas y medibles con React 19, Astro, TypeScript y Tailwind CSS.' },
  { title: 'Backend & Clean Architecture', description: 'APIs y reglas de negocio robustas con .NET 8, CQRS/MediatR, Node.js, SQL Server y Keycloak SSO.' },
  { title: 'Mobile & PWA', description: 'Experiencias móviles con React Native, Expo, PWA offline-first y sincronización resiliente.' },
  { title: 'Cloud, Edge & CI/CD', description: 'Despliegues en Azure, Cloudflare Workers, Docker, GitHub Actions y GitLab CI con pipelines reproducibles.' },
];

export const principles = [
  'Entender el problema y el contexto de negocio antes de elegir tecnologías.',
  'KISS y YAGNI con criterio: la menor complejidad posible para mantener y escalar.',
  'Separación de responsabilidades: desacoplar las reglas de negocio de los detalles de infraestructura.',
  'Calidad comprobable: pruebas automatizadas y pipelines reproducibles como parte integral del entregable.',
  'Diseñar estados vacíos, errores, offline y carga como parte del producto.',
  'Medir rendimiento, accesibilidad y valor real entregado.',
];

export const technologies = [
  'React', 'TypeScript', '.NET', 'Node.js', 'Astro', 'Azure',
  'Cloudflare', 'SQL Server', 'Keycloak', 'Docker', 'Git', 'Tailwind CSS', 'GraphQL', 'Python',
];

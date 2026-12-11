// Personal data in one place. Set `email` and `linkedin` to show them in the
// contact section; while they are null they are simply not rendered.
//
// Public-safe by design: no client names, no security details, no exact dates.
export const profile = {
  name: 'Mariano Guerrero',
  role: 'Desarrollador Full Stack',
  city: 'Buenos Aires',
  github: 'https://github.com/mariano115',
  linkedin: null,
  email: null,
};

export const summary = [
  'Desarrollador Full Stack con más de 8 años en IT, especializado en React, TypeScript, Java Spring Boot y Node.js. Trabajé en proyectos de seguros, banca, fintech y retail para Argentina, Chile y Uruguay.',
  'Vengo de QA y automatización, así que trabajo con testing desde la primera línea. Diseñé la arquitectura multi-portal de una aseguradora y hoy estoy a cargo del desarrollo front y back de un proyecto.',
];

export const experience = [
  {
    role: 'Desarrollador Full Stack',
    company: 'TECSO Cooperativa de Trabajo',
    period: '2021 – Presente',
    points: [
      'Portales de seguros en producción con React, TypeScript y Spring Boot.',
      'Diseñé una arquitectura multi-portal que reutiliza cerca del 50% del código entre productos.',
      'Desarrollo end-to-end: APIs REST, interfaces, pagos online, tests unitarios y reducción de deuda técnica.',
      'Dicté un workshop de React para 30 personas.',
    ],
  },
  {
    role: 'Desarrollador Full Stack',
    company: 'Tsoft',
    period: '2020 – 2021',
    points: [
      'Backoffice de gestión de productos para un retailer, con React y TypeScript.',
      'Reactivé en Java una herramienta que puntúa la calidad del código y le sumé funcionalidades.',
      'Herramienta de I+D que genera casos de prueba desde escenarios en lenguaje natural (Gherkin), con Java y JavaFX.',
    ],
  },
  {
    role: 'Consultor de Automatización QA',
    company: 'Tsoft',
    period: '2019',
    points: [
      'En un banco reemplacé herramientas pagas por open source (Selenium, Jenkins y JMeter en Docker): más de 100 casos automatizados, 75% menos de tiempo de regresión y sin costo de licencias.',
      'Capacité a 20 personas en Selenium.',
    ],
  },
  {
    role: 'Analista QA',
    company: 'Tsoft',
    period: '2018 – 2019',
    points: ['Pruebas funcionales y de regresión sobre sistemas de medios de pago.'],
  },
];

export const skills = [
  { group: 'Frontend', items: 'React, TypeScript, JavaScript, Angular, HTML5, CSS3' },
  { group: 'Backend', items: 'Java, Spring Boot, Node.js, Express, APIs REST, microservicios' },
  { group: 'Bases de datos', items: 'PostgreSQL, MySQL, SQL Server, MongoDB' },
  {
    group: 'Testing y DevOps',
    items: 'Jest, JUnit, Mockito, Selenium, JMeter, Postman, Docker, Jenkins, CI/CD, Git, Linux, AWS (básico)',
  },
  { group: 'IA y metodologías', items: 'GitHub Copilot, Cursor, Claude, Scrum, Kanban, Jira' },
];

export const education = {
  degree: 'Técnico Superior en Análisis de Sistemas · 2018 – 2020',
  courses: ['Cloud Computing (2025)', 'Programación Backend (2023)', 'React.js (2022)'],
  languages: 'Español nativo · Inglés B2 (intermedio avanzado)',
};

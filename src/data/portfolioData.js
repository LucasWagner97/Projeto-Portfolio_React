export const profile = {
  nome: 'Lucas Wagner da Silva Bighi',
  titulo: 'Desenvolvedor Front-end & Full Stack',
  localizacao: 'Rio de Janeiro, RJ',
  email: 'lucas.wpk97@gmail.com',
  telefone: '(21) 98644-5635',
  linkedin: 'https://www.linkedin.com/in/lucas-wagner-8918a528a',
  github: 'https://github.com/LucasWagner97',
  resumo:
    'Graduado em Análise e Desenvolvimento de Sistemas, estudante de Sistemas para Internet e formado em Front-end pelo SENAI. Experiência prática em ambiente corporativo de T.I., automação de processos em Python e desenvolvimento de aplicações Web modernas com React, Tailwind CSS, Java (Spring Boot) e bancos de dados SQL.',
};

export const skills = [
  {
    categoria: 'Front-end',
    itens: ['React', 'JavaScript (ES6+)', 'TypeScript', 'HTML5 & CSS3', 'Tailwind CSS', 'Next.js', 'Responsividade', 'Figma'],
  },
  {
    categoria: 'Back-end & APIs',
    itens: ['Java 17', 'Spring Boot', 'JPA / Hibernate', 'Node.js', 'Python', 'APIs RESTful', 'Swagger / OpenAPI'],
  },
  {
    categoria: 'Banco de Dados & DevTools',
    itens: ['SQL', 'MySQL', 'PostgreSQL', 'SQLite', 'Git & GitHub', 'Maven', 'npm', 'Linux & Windows'],
  },
];

export const projects = [
  {
    id: 1,
    titulo: 'API RESTful — Consultório Veterinário',
    categoria: 'Full Stack / Back-end',
    descricao:
      'Sistema back-end completo para gestão de clínicas veterinárias (clientes, animais, veterinários e histórico clínico), com validação Bean Validation, tratamento global de erros, documentação Swagger UI e relatórios em PDF.',
    tecnologias: ['Java 17', 'Spring Boot 3', 'Spring Data JPA', 'MySQL / H2', 'Swagger', 'iTextPDF'],
    githubUrl: 'https://github.com/LucasWagner97/Projeto-Back-End-Veterin-ria',
  },
  {
    id: 2,
    titulo: 'Buscador de Endereços ViaCEP',
    categoria: 'Front-end',
    descricao:
      'Aplicação Web responsiva em React e Tailwind CSS com consumo assíncrono da API REST ViaCEP, máscara dinâmica de CEP, tratamento de erros, cópia rápida e histórico persistente em localStorage.',
    tecnologias: ['React', 'Vite', 'Tailwind CSS', 'REST API', 'LocalStorage'],
    githubUrl: 'https://github.com/LucasWagner97/Projeto_ViaCEP_React',
  },
  {
    id: 3,
    titulo: 'Automação de Inventário em Python',
    categoria: 'Automação & Eficiência',
    descricao:
      'Automação corporativa construída com Python (Pandas e openpyxl) para substituir o registro manual de equipamentos devolvidos, reduzindo em cerca de 70% o tempo operacional da equipe.',
    tecnologias: ['Python', 'Pandas', 'openpyxl', 'Automação'],
    githubUrl: 'https://github.com/LucasWagner97',
  },
];

export const experiences = [
  {
    cargo: 'Assistente de Suporte e Infraestrutura de T.I. (promovido de Estagiário)',
    empresa: 'Grupo Soma',
    periodo: '10/2025 – Atual',
    destaques: [
      'Automatizei em Python o cadastro de equipamentos devolvidos, reduzindo o tempo do processo em cerca de 70%.',
      'Estruturei e mantenho a base de inventário de ativos de T.I., garantindo rastreabilidade e organização de dados.',
      'Atuação ágil na resolução de mais de 50 chamados técnicos mensais dentro do SLA.',
    ],
  },
  {
    cargo: 'Estagiário de Dados / T.I.',
    empresa: 'Grupo Cataratas',
    periodo: '11/2024 – 10/2025',
    destaques: [
      'Extração, tratamento e consolidação de dados utilizando consultas SQL em bancos relacionais.',
      'Padronização de bases, documentação e suporte direto às áreas de negócio.',
    ],
  },
];

export const education = [
  {
    curso: 'Tecnólogo em Sistemas para Internet',
    instituicao: 'Universidade Cruzeiro do Sul',
    status: 'Cursando (foco em Desenvolvimento Web)',
  },
  {
    curso: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    instituicao: 'Faculdade Descomplica',
    status: 'Concluído em 12/2026',
  },
  {
    curso: 'Desenvolvedor Front-end',
    instituicao: 'SENAI',
    status: 'Concluído',
  },
  {
    curso: 'Programação em Python & Desenvolvimento de Banco de Dados',
    instituicao: 'Senac Marechal Floriano',
    status: 'Concluído em 2025',
  },
];

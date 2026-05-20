// ── Tipos ──────────────────────────────────────────────────────────────────

export interface Experiencia {
  empresa: string
  cargo: string
  inicio: string
  fim: string
  descricao: string
}

export interface Formacao {
  instituicao: string
  curso: string
  inicio: string
  fim: string
}

export interface Curriculo {
  id: string
  nome: string
  cargoDesejado: string
  email: string
  telefone: string
  cpf: string
  resumoProfissional: string
  habilidades: string[]
  experiencias: Experiencia[]
  formacoes: Formacao[]
  foto?: string
}

// ── Dados mockados ─────────────────────────────────────────────────────────

export const CURRICULOS_MOCK: Curriculo[] = [
  {
    id: '1',
    nome: 'Emanoel Spanhol',
    cargoDesejado: 'Engenheiro de Software',
    email: 'emanoel.spanhol@email.com',
    telefone: '(11) 98765-4321',
    cpf: '123.456.789-00',
    resumoProfissional:
      'Desenvolvedor full-stack com 5 anos de experiência em sistemas distribuídos e arquitetura de microsserviços. Apaixonado por boas práticas e código limpo.',
    habilidades: ['React', 'Node.js', 'TypeScript', 'AWS', 'Docker'],
    experiencias: [
      {
        empresa: 'TechCorp',
        cargo: 'Desenvolvedor Pleno',
        inicio: '2021-01',
        fim: '2024-12',
        descricao: 'Liderou migração de monolito para microsserviços, reduzindo latência em 40%.',
      },
      {
        empresa: 'Startup XYZ',
        cargo: 'Desenvolvedor Junior',
        inicio: '2019-03',
        fim: '2021-01',
        descricao: 'Desenvolvimento de APIs REST e frontend React para plataforma de e-commerce.',
      },
    ],
    formacoes: [
      {
        instituicao: 'USP',
        curso: 'Bacharelado em Ciência da Computação',
        inicio: '2015-02',
        fim: '2019-12',
      },
    ],
  },
  {
    id: '2',
    nome: 'Luiz Covre',
    cargoDesejado: 'Designer UX/UI',
    email: 'luiz.covre@email.com',
    telefone: '(21) 99123-4567',
    cpf: '987.654.321-00',
    resumoProfissional:
      'Designer com foco em pesquisa de usuário e prototipagem. Experiência em produtos digitais para fintech e healthtech, sempre colocando o usuário no centro.',
    habilidades: ['Figma', 'Design Systems', 'User Research', 'Prototipagem', 'Acessibilidade'],
    experiencias: [
      {
        empresa: 'Nubank',
        cargo: 'UX Designer',
        inicio: '2022-06',
        fim: '',
        descricao: 'Design de fluxos de onboarding, cartão de crédito e área logada do app.',
      },
    ],
    formacoes: [
      {
        instituicao: 'ESPM',
        curso: 'Design Digital',
        inicio: '2017-02',
        fim: '2021-06',
      },
    ],
  },
  {
    id: '3',
    nome: 'Oscar Stefen',
    cargoDesejado: 'Gerente de Produto',
    email: 'oscar.stefen@email.com',
    telefone: '(31) 97654-3210',
    cpf: '456.789.123-00',
    resumoProfissional:
      'Product Manager com background técnico, especializado em produtos B2B SaaS e metodologias ágeis. Experiente em roadmap, discovery e métricas de produto.',
    habilidades: ['Roadmapping', 'Scrum', 'SQL', 'A/B Testing', 'OKRs'],
    experiencias: [
      {
        empresa: 'TOTVS',
        cargo: 'Product Manager',
        inicio: '2020-01',
        fim: '',
        descricao: 'Gestão de produto ERP para PMEs, com foco em automação fiscal.',
      },
    ],
    formacoes: [
      {
        instituicao: 'PUC-MG',
        curso: 'Sistemas de Informação',
        inicio: '2014-02',
        fim: '2018-12',
      },
      {
        instituicao: 'FGV',
        curso: 'MBA em Gestão de Negócios',
        inicio: '2019-03',
        fim: '2020-12',
      },
    ],
  },
]

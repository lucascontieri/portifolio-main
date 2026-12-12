export const profile = {
  name: 'Lucas Contieri',
  role: 'Software Engineer',
  location: 'Guarulhos, SP — Brasil',
  githubUser: 'lucascontieri', // usado para listar os repositórios automaticamente
  github: 'https://github.com/lucascontieri',
  linkedin: 'https://www.linkedin.com/in/lucas-contieri/',
  companyLinkedin: 'https://www.linkedin.com/company/contieri-labs/',
  email: 'contieri.labs@gmail.com',
}

export const stack = ['Java 21', 'Spring Boot', 'TypeScript', 'React', 'Next.js', 'Flutter', 'PostgreSQL', 'Docker', 'AWS', 'Flyway', 'Applied AI']

// Cards em destaque (os demais repositórios vêm do GitHub automaticamente)
export const projects = [
  {
    title: 'Contieri Labs',
    tag: 'Estúdio · Freelance',
    text: 'SaaS, micro SaaS, sites institucionais, landing pages e experiências 3D interativas sob demanda — do levantamento de requisitos ao deploy em produção.',
    tech: ['React', 'Next.js', 'TypeScript', 'AWS'],
    link: profile.companyLinkedin,
    cta: 'Ver página no LinkedIn →',
  },
  {
    title: 'Welltrack',
    tag: 'Full Stack Mobile · TCC',
    text: 'Ecossistema m-health que une treinos, nutrição, hidratação e rotina. API Java 21 + Spring Boot 3 com JWT e Google OAuth 2.0, análise nutricional por imagem com Gemini 2.5 Flash e app em Flutter.',
    tech: ['Spring Boot', 'Flutter', 'PostgreSQL', 'Docker', 'Gemini'],
    link: profile.github,
    cta: 'Ver no GitHub →',
  },
]

export const experience = [
  { when: 'dez/2026 — hoje', what: 'Founder & Software Engineer', where: 'Contieri Labs', text: 'Aplicações SaaS, sites 3D e landing pages, arquitetura de APIs REST e deploy em nuvem.' },
  { when: '2025 — hoje', what: 'Analista de Contas Médicas', where: "Rede D'Or", text: 'Análise de contas hospitalares, faturamento e envio de XML TISS/TUSS. Antes, estágio com automações (Power Automate, PowerShell, VBA) e dashboards.' },
  { when: '2023 — 2026', what: 'Análise e Desenvolvimento de Sistemas', where: 'FATEC Guarulhos', text: 'Graduação tecnóloga com foco em engenharia de software.' },
]

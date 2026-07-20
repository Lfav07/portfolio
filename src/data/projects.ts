export type Project = {
  name: string
  description: string
  stack: string[]
  links: {
    label: string
    href: string
  }[]
}

export const projects: Project[] = [
  {
    name: 'AgentScaffold',
    description:
      'Plataforma full-stack que gera estruturas de projetos para workflows baseados em agentes de IA, combinando backend em Java com uma interface React moderna.',
    stack: [ 'Java 25', 'Spring', 'React', 'TypeScript'],
    links: [
      { label: 'Vercel', href: 'https://agent-scaffold.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Lfav07/AgentScaffold' },
    ],
  },
  {
    name: 'Amerbank',
    description:
      'Sistema bancário baseado em microsserviços que simula operações financeiras reais, com foco em escalabilidade, segurança e comunicação entre serviços.',
    stack: ['Java 21', 'Spring', 'PostgreSQL', 'Kafka', 'Redis', 'Microservices'],
    links: [{ label: 'GitHub', href: 'https://github.com/Lfav07/amerbank-micro' }],
  },
  {
    name: 'Sprizza',
    description:
      'Plataforma de pedidos de pizza, desenvolvido com foco em Clean Architecture, boas práticas de engenharia de software e APIs REST bem estruturadas.',
    stack: ['Java 25', 'Spring', 'PostgreSQL', 'Clean Architecture', 'Modular Monolith'],
    links: [{ label: 'GitHub', href: 'https://github.com/Lfav07/sprizza' }],
  },
]

import type { Language } from '../locales/types'

export type SkillGroup = {
  title: {
    'pt-BR': string
    'en-US': string
  }
  items: string[]
}

export const skillGroupsData: SkillGroup[] = [
  {
    title: {
      'pt-BR': 'Linguagens',
      'en-US': 'Languages',
    },
    items: ['Java', 'TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: {
      'pt-BR': 'Backend',
      'en-US': 'Backend',
    },
    items: ['Spring Boot', 'Spring Security', 'Node.js', 'REST APIs', 'gRPC', 'JUnit', 'Testcontainers'],
  },
  {
    title: {
      'pt-BR': 'Frontend',
      'en-US': 'Frontend',
    },
    items: [
      'React',
      'React Router',
      'Tailwind CSS',
      'TanStack Query',
      'React Hook Form',
      'Zod',
      'Vite',
    ],
  },
  {
    title: {
      'pt-BR': 'Databases',
      'en-US': 'Databases',
    },
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    title: {
      'pt-BR': 'DevOps & Cloud',
      'en-US': 'DevOps & Cloud',
    },
    items: ['Docker', 'Git', 'GitHub Actions', 'AWS'],
  },
  {
    title: {
      'pt-BR': 'Mensageria',
      'en-US': 'Messaging',
    },
    items: ['Apache Kafka'],
  },
]

export function getSkillGroups(language: Language): { title: string; items: string[] }[] {
  return skillGroupsData.map((group) => ({
    title: group.title[language],
    items: group.items,
  }))
}

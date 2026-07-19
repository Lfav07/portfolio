export type SkillGroup = {
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Linguagens',
    items: ['Java', 'TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Backend',
    items: ['Spring Boot', 'Spring Security', 'REST APIs', 'gRPC', 'JUnit', 'Testcontainers'],
  },
  {
    title: 'Frontend',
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
    title: 'Databases',
    items: ['PostgreSQL', 'Redis'],
  },
  {
    title: 'DevOps & Cloud',
    items: ['Docker', 'Git', 'GitHub Actions', 'AWS'],
  },
  {
    title: 'Mensageria',
    items: ['Apache Kafka'],
  },
]

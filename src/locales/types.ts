export type Language = 'pt-BR' | 'en-US'

export interface Translations {
  header: {
    brandLabel: string
    nav: {
      sobre: string
      skills: string
      projetos: string
      contato: string
    }
  }
  hero: {
    greeting: string
    subtitle: string
    description: string
    cta: string
  }
  skills: {
    eyebrow: string
    title: string
  }
  projects: {
    eyebrow: string
    title: string
  }
  contact: {
    heading: string
    text: string
  }
  footer: {
    copyright: string
  }
}

import { ProjectCard } from '../components/ProjectCard'
import { SectionTitle } from '../components/SectionTitle'
import { useTranslation } from '../hooks/useTranslation'
import { getProjects } from '../data/projects'

export function ProjectsSection() {
  const { t, language } = useTranslation()
  const projects = getProjects(language)

  return (
    <section id="projetos" className="section-shell content-section">
      <SectionTitle
        eyebrow={t.projects.eyebrow}
        title={t.projects.title}
      />

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}

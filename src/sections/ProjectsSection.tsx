import { ProjectCard } from '../components/ProjectCard'
import { SectionTitle } from '../components/SectionTitle'
import { projects } from '../data/projects'

export function ProjectsSection() {
  return (
    <section id="projetos" className="section-shell content-section">
      <SectionTitle
        eyebrow="Projetos"
        title="Trabalhos selecionados com foco em clareza técnica e entrega."
      />

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}

import type { Project } from '../data/projects'
import { Icon } from './Icon'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div>
        <p className="project-kicker">Projeto</p>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
      </div>

      <div className="project-stack">
        {project.stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <div className="project-links">
        {project.links.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
            <Icon name={link.label === 'GitHub' ? 'github' : 'external'} />
          </a>
        ))}
      </div>
    </article>
  )
}

import { SectionTitle } from '../components/SectionTitle'
import { SkillGroup } from '../components/SkillGroup'
import { skillGroups } from '../data/skills'

export function SkillsSection() {
  return (
    <section id="skills" className="section-shell content-section">
      <SectionTitle
        eyebrow="Skills"
        title="Tecnologias que uso para construir produtos web completos."
      />

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <SkillGroup key={group.title} group={group} />
        ))}
      </div>
    </section>
  )
}

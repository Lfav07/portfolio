import { SectionTitle } from '../components/SectionTitle'
import { SkillGroup } from '../components/SkillGroup'
import { useTranslation } from '../hooks/useTranslation'
import { getSkillGroups } from '../data/skills'

export function SkillsSection() {
  const { t, language } = useTranslation()
  const skillGroups = getSkillGroups(language)

  return (
    <section id="skills" className="section-shell content-section">
      <SectionTitle
        eyebrow={t.skills.eyebrow}
        title={t.skills.title}
      />

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <SkillGroup key={group.title} group={group} />
        ))}
      </div>
    </section>
  )
}

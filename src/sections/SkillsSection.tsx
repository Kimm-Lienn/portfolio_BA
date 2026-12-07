import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import SkillCard from '../components/SkillCard'
import { skillGroups } from '../data/skills'

export default function SkillsSection() {
  return (
    <section className="section section-skills" id="skills" data-section>
      <div className="content-width">
        <Reveal>
          <SectionTitle
            className="centered-heading"
            title="Kỹ năng & công cụ"
            accent="cho IT Business Analyst Intern."
          />
        </Reveal>
        <div className="skill-grid">
          {skillGroups.map((group, index) => <SkillCard group={group} index={index} key={group.title} />)}
        </div>
      </div>
    </section>
  )
}

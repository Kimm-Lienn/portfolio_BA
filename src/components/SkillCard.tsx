import { Check, ClipboardList, Code2, Layers, Users } from 'lucide-react'
import Reveal from './Reveal'
import { type LearningState, type skillGroups } from '../data/skills'

type SkillGroup = (typeof skillGroups)[number]

const stateClass: Record<LearningState, string> = {
  'Nền tảng': 'state-foundation',
  'Đã học': 'state-completed',
  'Đang học': 'state-learning',
  'Dự định học': 'state-planned',
}

const icons = [ClipboardList, Code2, Layers, Users]

type SkillCardProps = {
  group: SkillGroup
  index: number
}

export default function SkillCard({ group, index }: SkillCardProps) {
  const Icon = icons[index] ?? Layers

  return (
    <Reveal className={`skill-card skill-card-${index + 1}`} delay={index * 0.08}>
      <div className="skill-card-heading">
        <span className={`skill-icon skill-icon-${index + 1}`}><Icon size={20} /></span>
        <span className="skill-index">0{index + 1}</span>
      </div>
      <h3>{group.title}</h3>
      <p>{group.description}</p>
      <div className="skill-list">
        {group.skills.map((skill) => (
          <div className="skill-row" key={skill.name}>
            <span className="skill-name"><Check size={14} />{skill.name}</span>
            {skill.state && <span className={`skill-state ${stateClass[skill.state]}`}>{skill.state}</span>}
          </div>
        ))}
      </div>
    </Reveal>
  )
}

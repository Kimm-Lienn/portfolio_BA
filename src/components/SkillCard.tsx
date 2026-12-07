import { Check, ClipboardList, Code2, Layers, Network, Users } from 'lucide-react'
import Reveal from './Reveal'
import type { SkillGroup, SkillToolId } from '../data/skills'

const icons = {
  featured: ClipboardList,
  tools: Layers,
  knowledge: Code2,
  soft: Users,
}

type SkillCardProps = {
  group: SkillGroup
  index: number
}

function ToolLogo({ tool }: { tool: SkillToolId }) {
  if (tool === 'figma') {
    return (
      <svg className="tool-logo-mark tool-logo-figma" viewBox="0 0 32 48" aria-hidden="true">
        <path fill="#f24e1e" d="M0 8a8 8 0 0 1 8-8h8v16H8a8 8 0 0 1-8-8Z" />
        <path fill="#ff7262" d="M16 0h8a8 8 0 1 1 0 16h-8Z" />
        <path fill="#a259ff" d="M0 24a8 8 0 0 1 8-8h8v16H8a8 8 0 0 1-8-8Z" />
        <path fill="#1abcfe" d="M16 16h8a8 8 0 1 1 0 16h-8Z" />
        <path fill="#0acf83" d="M0 40a8 8 0 0 1 8-8h8v8a8 8 0 1 1-16 0Z" />
      </svg>
    )
  }
  if (tool === 'github') {
    return (
      <svg className="tool-logo-mark" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.58.1.8-.25.8-.55V20.4c-3.2.7-3.9-1.55-3.9-1.55-.53-1.35-1.3-1.7-1.3-1.7-1.06-.73.08-.72.08-.72 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.76.4-1.27.73-1.56-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.3 1.2-3.11-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.2 1.19a11.1 11.1 0 0 1 5.83 0c2.22-1.5 3.2-1.2 3.2-1.2.64 1.6.24 2.8.12 3.09.75.8 1.2 1.84 1.2 3.12 0 4.43-2.7 5.41-5.28 5.7.42.37.78 1.09.78 2.2v3.27c0 .3.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    )
  }
  if (tool === 'postman') {
    return (
      <svg className="tool-logo-mark" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.6" />
        <path d="m9 15 6-6m-2-2 4 4" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" />
        <circle cx="8" cy="16" r="1.5" fill="currentColor" />
      </svg>
    )
  }
  if (tool === 'drawio') return <Network className="tool-logo-mark" aria-hidden="true" />
  return <span className="tool-logo-mark tool-logo-word-mark" aria-hidden="true">W</span>
}

export default function SkillCard({ group, index }: SkillCardProps) {
  const Icon = icons[group.variant]

  return (
    <Reveal className={`skill-card skill-card-${group.variant}`} delay={index * 0.08}>
      <div className="skill-card-heading">
        <span className={`skill-icon skill-icon-${group.variant}`}><Icon size={20} /></span>
        <span className="skill-index">0{index + 1}</span>
      </div>
      <h3>{group.title}</h3>
      <p>{group.description}</p>
      {group.variant === 'featured' && (
        <ul className="skill-list skill-list-featured">
          {group.skills.map((skill) => (
            <li className="skill-name" key={skill.name}><Check size={15} />{skill.name}</li>
          ))}
        </ul>
      )}
      {group.variant === 'tools' && (
        <div className="skill-tool-list">
          {group.skills.map((skill) => (
            <div className="skill-tool" key={skill.name}>
              {skill.tool && <span className={`tool-logo tool-logo-${skill.tool}`}><ToolLogo tool={skill.tool} /></span>}
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      )}
      {group.variant === 'knowledge' && (
        <ul className="skill-chip-list">
          {group.skills.map((skill) => <li key={skill.name}>{skill.name}</li>)}
        </ul>
      )}
      {group.variant === 'soft' && (
        <ul className="skill-soft-list">
          {group.skills.map((skill) => <li key={skill.name}><Check size={14} />{skill.name}</li>)}
        </ul>
      )}
    </Reveal>
  )
}

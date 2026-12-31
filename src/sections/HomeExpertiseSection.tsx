import {
  BadgeCheck,
  Boxes,
  Building2,
  ClipboardList,
  Code2,
  Database,
  FileText,
  GitBranch,
  GraduationCap,
  Layout,
  Network,
  Workflow,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import { profile } from '../data/profile'
import {
  coreCapabilities,
  foundationTopics,
  technologyGroups,
} from '../data/skills'

const capabilityIcons = {
  requirements: ClipboardList,
  process: Workflow,
  system: Network,
  documentation: FileText,
  wireframe: Layout,
  validation: BadgeCheck,
}

const groupIcons = {
  BA: Boxes,
  TECH: Database,
  DEV: Code2,
}

const foundationRows = [
  { label: 'Trường', value: 'Đại học Công nghiệp TP.HCM (IUH)', icon: Building2 },
  { label: 'Ngành', value: profile.major, icon: GraduationCap },
  { label: 'Định hướng', value: profile.role, icon: GitBranch },
]

function BAToolLogo({ tool }: { tool: string | undefined }) {
  if (tool === 'figma') {
    return (
      <svg className="expertise-tool-logo expertise-tool-logo-figma" viewBox="0 0 32 48" aria-hidden="true">
        <path fill="#f24e1e" d="M0 8a8 8 0 0 1 8-8h8v16H8A8 8 0 0 1 0 8Z" />
        <path fill="#ff7262" d="M16 0h8a8 8 0 1 1 0 16h-8Z" />
        <path fill="#a259ff" d="M0 24a8 8 0 0 1 8-8h8v16H8a8 8 0 0 1-8-8Z" />
        <path fill="#1abcfe" d="M16 16h8a8 8 0 1 1 0 16h-8Z" />
        <path fill="#0acf83" d="M0 40a8 8 0 0 1 8-8h8v8a8 8 0 1 1-16 0Z" />
      </svg>
    )
  }
  if (tool === 'drawio') {
    return <Network className="expertise-tool-logo expertise-tool-logo-drawio" aria-hidden="true" />
  }
  if (tool === 'word') {
    return <span className="expertise-tool-logo expertise-tool-logo-word" aria-hidden="true">W</span>
  }
  if (tool === 'postman') {
    return (
      <svg className="expertise-tool-logo expertise-tool-logo-postman" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.6" />
        <path d="m9 15 6-6m-2-2 4 4" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" />
        <circle cx="8" cy="16" r="1.5" fill="currentColor" />
      </svg>
    )
  }
  if (tool === 'github') {
    return (
      <svg className="expertise-tool-logo expertise-tool-logo-github" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.58.1.8-.25.8-.55V20.4c-3.2.7-3.9-1.55-3.9-1.55-.53-1.35-1.3-1.7-1.3-1.7-1.06-.73.08-.72.08-.72 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.76.4-1.27.73-1.56-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.3 1.2-3.11-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.2 1.19a11.1 11.1 0 0 1 5.83 0c2.22-1.5 3.2-1.2 3.2-1.2.64 1.6.24 2.8.12 3.09.75.8 1.2 1.84 1.2 3.12 0 4.43-2.7 5.41-5.28 5.7.42.37.78 1.09.78 2.2v3.27c0 .3.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    )
  }
  return null
}

export default function HomeExpertiseSection() {
  return (
    <section className="home-expertise" aria-label="Năng lực chuyên môn">
      <div className="content-width expertise-layout">
        <div className="expertise-panel expertise-core-panel">
          <div className="expertise-panel-heading">
            <p className="expertise-eyebrow">CHUYÊN MÔN</p>
            <h2>NĂNG LỰC CỐT LÕI</h2>
            <p>Các mảng kiến thức nền tảng trong công việc phân tích nghiệp vụ.</p>
          </div>
          <div className="expertise-capability-grid">
            {coreCapabilities.map((capability, index) => {
              const Icon = capabilityIcons[capability.icon]

              return (
                <Reveal
                  className="expertise-capability-reveal"
                  delay={index * 0.045}
                  key={capability.title}
                >
                  <article className="expertise-capability">
                    <div className="expertise-capability-top">
                      <span className="expertise-capability-number">0{index + 1}</span>
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <h3>{capability.title}</h3>
                    <p>{capability.description}</p>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>

        <div className="expertise-side-panels">
          <Reveal className="expertise-panel expertise-tools-panel">
            <div className="expertise-panel-heading">
              <p className="expertise-eyebrow">STACK KỸ THUẬT</p>
              <h2>CÔNG CỤ &amp; CÔNG NGHỆ</h2>
            </div>
            <div className="expertise-tool-groups">
              {technologyGroups.map((group) => {
                const Icon = groupIcons[group.label]

                return (
                  <div className="expertise-tool-group" key={group.title}>
                    <div className="expertise-tool-group-heading">
                      <Icon size={15} aria-hidden="true" />
                      <h3>{group.title}</h3>
                      <span>{group.label}</span>
                    </div>
                    {group.items.length > 0 ? (
                      <div className="expertise-tool-list">
                        {group.items.map((item) => (
                          <div className="expertise-tool-card" key={item.name}>
                            {'tool' in item && item.tool ? (
                              <>
                                <span className="expertise-tool-icon">
                                  <BAToolLogo tool={item.tool} />
                                </span>
                                <strong>{item.name}</strong>
                              </>
                            ) : (
                              <>
                                <strong>{item.name}</strong>
                                {item.state !== 'Đang học' && item.state && <span>{item.state}</span>}
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="expertise-tool-note">{group.note}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </Reveal>

          <Reveal className="expertise-panel expertise-foundation-panel" delay={0.12}>
            <div className="expertise-panel-heading">
              <p className="expertise-eyebrow">HỌC VẤN &amp; ĐỊNH HƯỚNG</p>
              <h2>NỀN TẢNG CHUYÊN MÔN</h2>
            </div>
            <div className="expertise-foundation-list">
              {foundationRows.map(({ label, value, icon: Icon }) => (
                <div className="expertise-foundation-row" key={label}>
                  <Icon size={17} aria-hidden="true" />
                  <span>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </span>
                </div>
              ))}
            </div>
            <div className="expertise-topic-list" aria-label="Nền tảng kiến thức">
              {foundationTopics.map((topic) => <span key={topic}>{topic}</span>)}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

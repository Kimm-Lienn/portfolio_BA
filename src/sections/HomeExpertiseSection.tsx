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
                            <strong>{item.name}</strong>
                            {item.state !== 'Đang học' && <span>{item.state}</span>}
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

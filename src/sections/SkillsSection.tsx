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
            eyebrow="KIẾN THỨC ĐANG PHÁT TRIỂN"
            title="Những kỹ năng"
            accent="đang từng bước rèn luyện."
            description="Không có thanh phần trăm — chỉ có nền tảng hiện tại và những điều mình đang tiếp tục học."
          />
        </Reveal>
        <div className="skill-grid">
          {skillGroups.map((group, index) => <SkillCard group={group} index={index} key={group.title} />)}
        </div>
        <p className="skills-footnote"><span className="status-dot" /> Trạng thái mô tả mức độ học tập, không phải đánh giá năng lực định lượng.</p>
      </div>
    </section>
  )
}

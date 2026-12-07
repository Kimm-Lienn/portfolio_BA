import { Check, Compass, GraduationCap, ListChecks, Sparkles } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import { learningPath } from '../data/learning'
import type { LearningState } from '../data/skills'

const stateClass: Record<LearningState, string> = {
  'Nền tảng': 'state-foundation',
  'Đã học': 'state-completed',
  'Đang học': 'state-learning',
  'Dự định học': 'state-planned',
}

const icons = [GraduationCap, Compass, ListChecks, Sparkles]

export default function LearningJourney() {
  return (
    <section className="section learning-page">
      <div className="content-width">
        <Reveal>
          <SectionTitle
            className="learning-heading"
            eyebrow="HÀNH TRÌNH HỌC TẬP"
            title="Từng bước xây dựng"
            accent="nền tảng IT BA."
            description="Các giai đoạn dưới đây phản ánh định hướng học tập hiện tại; không gắn mốc thời gian khi chưa có dữ liệu xác nhận."
          />
        </Reveal>
        <div className="learning-timeline">
          {learningPath.map((item, index) => {
            const Icon = icons[index] ?? Sparkles
            return (
              <Reveal className="learning-step" key={item.topic} delay={index * 0.06}>
                <span className={`learning-step-icon ${stateClass[item.state]}`} aria-hidden="true">
                  {item.state === 'Nền tảng' ? <Check size={18} /> : <Icon size={18} />}
                </span>
                <div>
                  <div className="learning-step-heading">
                    <h2>{item.topic}</h2>
                    <span className={`skill-state ${stateClass[item.state]}`}>{item.state}</span>
                  </div>
                  <p>{item.note}</p>
                </div>
                <span className="learning-step-index">0{index + 1}</span>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

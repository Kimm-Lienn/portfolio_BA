import { Compass, GraduationCap, ListChecks, Sparkles } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import { learningPath } from '../data/learning'
import { profile } from '../data/profile'

const futureLearning = learningPath.find((item) => item.state === 'Dự định học')

const developmentCards = [
  {
    label: 'Học vấn',
    value: profile.academicStatus,
    detail: `${profile.major} · ${profile.university}`,
    icon: GraduationCap,
  },
  {
    label: 'Đang tìm hiểu',
    value: 'Phân tích nghiệp vụ IT',
    detail: 'Yêu cầu & nhu cầu người dùng',
    icon: Compass,
  },
  {
    label: 'Học qua thực hành',
    value: 'Dự án học tập',
    detail: 'Thực hành, nhìn lại, cải thiện',
    icon: ListChecks,
  },
  ...(futureLearning
    ? [{
        label: 'Bước tiếp theo',
        value: futureLearning.topic,
        detail: futureLearning.note,
        icon: Sparkles,
      }]
    : []),
]

export default function DevelopmentSection() {
  return (
    <section className="section section-development" id="development" data-section>
      <div className="content-width">
        <Reveal>
          <SectionTitle
            className="centered-heading development-heading"
            eyebrow="HỌC VẤN & HÀNH TRÌNH PHÁT TRIỂN"
            title="Từng bước xây dựng"
            accent="nền tảng IT BA."
          />
        </Reveal>
        <div className="about-facts development-cards">
          {developmentCards.map(({ label, value, detail, icon: Icon }, index) => (
            <Reveal className="development-card-reveal" key={label} delay={index * 0.06}>
              <article className="fact-card development-card">
                <span>{`0${index + 1}`}</span>
                <div className="development-card-icon"><Icon size={18} /></div>
                <p>{label}</p>
                <strong>{value}</strong>
                <small>{detail}</small>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

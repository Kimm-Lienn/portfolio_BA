import Reveal from '../components/Reveal'
import ProjectCard from '../components/ProjectCard'
import SectionTitle from '../components/SectionTitle'

export default function ProjectsSection() {
  return (
    <section className="section section-projects" id="projects" data-section>
      <div className="content-width">
        <Reveal>
          <SectionTitle
            className="projects-heading"
            eyebrow="DỰ ÁN HỌC TẬP TIÊU BIỂU"
            title="Học qua"
            accent="những bài toán thực tế."
            description="Một dự án học tập, một góc nhìn BA đang phát triển — tập trung vào cách đặt câu hỏi và làm rõ quy trình."
            descriptionClassName="heading-aside"
          />
        </Reveal>
        <Reveal><ProjectCard /></Reveal>
      </div>
    </section>
  )
}

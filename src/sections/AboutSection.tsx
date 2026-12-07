import { Circle, Layers, Sparkles } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import { profile } from '../data/profile'

export default function AboutSection() {
  return (
    <section className="section section-about" id="about" data-section>
      <div className="content-width about-grid">
        <Reveal className="section-heading-block">
          <SectionTitle
            className="about-heading-title"
            eyebrow="ĐÔI ĐIỀU VỀ MÌNH"
            title="Tò mò về lý do"
            accent="đằng sau mỗi sản phẩm."
            description="Mình yêu thích việc tìm hiểu vấn đề trước khi nghĩ đến giải pháp — và muốn đưa sự tò mò đó vào lĩnh vực phân tích nghiệp vụ."
            descriptionClassName="section-lead"
          />
        </Reveal>
        <Reveal className="about-content" delay={0.1}>
          <p>
            Mình là sinh viên năm cuối chuyên ngành <strong>Kỹ thuật phần mềm</strong>. Qua các dự án học tập,
            mình có cơ hội quan sát cách một ý tưởng được chuyển thành sản phẩm phần mềm và hiểu hơn về quy
            trình phát triển.
          </p>
          <p>
            Điều khiến mình quan tâm đến Phân tích nghiệp vụ (Business Analysis) là sự giao thoa giữa con
            người, quy trình và công nghệ. Mình muốn học cách lắng nghe các bên liên quan, đặt câu hỏi đúng
            và diễn đạt yêu cầu sao cho đội ngũ có thể cùng hiểu.
          </p>
          <p>
            Hiện tại mình đang xây dựng nền tảng BA qua việc học và thực hành trên dự án học tập. Đây là bước
            đầu trong hành trình hướng đến vị trí IT Business Analyst.
          </p>
          <div className="about-values">
            <div><span className="value-icon"><Circle size={9} /></span><span><strong>Tò mò, ham phân tích</strong><small>Thích tìm hiểu vấn đề từ gốc</small></span></div>
            <div><span className="value-icon value-icon-blue"><Layers size={15} /></span><span><strong>Nền tảng phần mềm</strong><small>Hiểu cơ bản về vòng đời phát triển</small></span></div>
            <div><span className="value-icon value-icon-cyan"><Sparkles size={15} /></span><span><strong>Tinh thần học hỏi</strong><small>Sẵn sàng học và tiếp nhận phản hồi</small></span></div>
          </div>
        </Reveal>
      </div>
      <div className="content-width about-facts">
        <div className="fact-card"><span>01</span><p>Học vấn</p><strong>{profile.academicStatus}</strong><small>{profile.major} · {profile.university}</small></div>
        <div className="fact-card"><span>02</span><p>Đang tìm hiểu</p><strong>Phân tích nghiệp vụ IT</strong><small>Yêu cầu & nhu cầu người dùng</small></div>
        <div className="fact-card"><span>03</span><p>Học qua thực hành</p><strong>Dự án học tập</strong><small>Thực hành, nhìn lại, cải thiện</small></div>
      </div>
    </section>
  )
}

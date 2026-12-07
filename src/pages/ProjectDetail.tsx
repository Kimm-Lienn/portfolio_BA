import { ArrowLeft, Check, ChevronRight, Circle } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import { project } from '../data/projects'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { projectId } = useParams()
  if (projectId !== project.id) return <NotFound />

  return (
    <section className="section project-detail-page" id="project-detail" data-section>
      <div className="content-width">
        <Link className="text-link project-back-link" to="/projects"><ArrowLeft size={16} /> Quay lại dự án</Link>
        <SectionTitle
          className="project-detail-heading"
          eyebrow={project.type}
          title={project.name}
          accent="Hồ sơ phân tích"
        />
        <div className="modal-notice">
          <span>KHUNG PHÂN TÍCH · CẦN ĐỐI CHIẾU VỚI DỰ ÁN THỰC TẾ</span>
        </div>
        <div className="case-study-content">
          <p className="case-intro">{project.note}</p>
          <div className="case-block">
            <span>01 / BỐI CẢNH</span><h3>Vấn đề & mục tiêu</h3>
            <p>{project.challenge}</p><p>{project.objective}</p>
          </div>
          <div className="case-block">
            <span>02 / GIẢ ĐỊNH VỀ CÁC BÊN LIÊN QUAN</span><h3>Cần tham vấn những ai?</h3>
            <div className="stakeholder-list">{project.stakeholders.map((item) => (
              <div key={item.role}><strong>{item.role}</strong><p>{item.interest}</p><span>{item.status}</span></div>
            ))}</div>
          </div>
          <div className="case-block">
            <span>03 / PHẠM VI CẦN XÁC NHẬN</span><h3>Ranh giới dự án</h3>
            <div className="scope-columns">
              <div><strong>Phạm vi dự kiến</strong>{project.scopeIn.map((item) => <p key={item}><Check size={13} />{item}</p>)}</div>
              <div><strong>Chưa xác nhận / ngoài phạm vi</strong>{project.scopeOut.map((item) => <p key={item}><Circle size={11} />{item}</p>)}</div>
            </div>
          </div>
          <div className="case-block">
            <span>04 / QUY TRÌNH NGHIỆP VỤ ĐỀ XUẤT</span><h3>Hành trình mua sách</h3>
            <div className="process-flow">{project.process.map((step, index) => (
              <div className="process-step" key={step}>
                <span>{String(index + 1).padStart(2, '0')}</span><p>{step}</p>
                {index < project.process.length - 1 && <ChevronRight size={15} />}
              </div>
            ))}</div>
          </div>
          <div className="case-block">
            <span>05 / PHÁC THẢO USE CASE · ĐỀ XUẤT</span><h3>Tìm hiểu sách</h3>
            <div className="use-case-sketch" role="img" aria-label="Mô hình use case đề xuất cho người đọc tìm và xem sách">
              <span className="outline-label">TÁC NHÂN / MỤC TIÊU CẦN XÁC NHẬN</span>
              <div className="actor-row">
                <span className="actor-node">Người đọc<br /><small>giả định</small></span><i />
                <div className="use-case-list"><span>Duyệt sách</span><span>Tìm trong danh mục</span><span>Xem chi tiết sách</span><span>Gửi yêu cầu mua*</span></div>
              </div>
              <p>* Luồng gửi yêu cầu mua cần xác minh với phạm vi dự án thực tế.</p>
            </div>
          </div>
          <div className="case-block">
            <span>06 / YÊU CẦU · BẢN NHÁP</span><h3>Yêu cầu chức năng</h3>
            <p className="case-caption">Đề xuất để thảo luận, chưa được xác nhận với các bên liên quan.</p>
            <ul>{project.functionalRequirements.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="case-block">
            <span>07 / YÊU CẦU PHI CHỨC NĂNG</span><h3>Câu hỏi về chất lượng</h3>
            <p className="case-caption">Chưa tự đặt chỉ tiêu khi chưa có dữ liệu hoặc thỏa thuận.</p>
            <ul>{project.qualityQuestions.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="case-block">
            <span>08 / TÀI LIỆU AGILE · VÍ DỤ</span><h3>User Story & Acceptance Criteria</h3>
            <div className="story-card"><span>USER STORY · MẪU</span><p>{project.userStory}</p></div>
            <ul>{project.acceptanceCriteria.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="case-block">
            <span>09 / TEST CASE CƠ BẢN · BẢN NHÁP</span><h3>Kịch bản cần kiểm tra</h3>
            <ul>{project.testCases.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="case-block">
            <span>10 / NHÌN LẠI & BƯỚC TIẾP THEO</span><h3>Nội dung cần xác nhận tiếp</h3>
            <ul>
              <li>Đối chiếu luồng và phạm vi với sản phẩm EcoBook thực tế của nhóm.</li>
              <li>Làm rõ quy tắc nghiệp vụ, trạng thái sách và thông tin cần thu thập.</li>
              <li>Chuyển các giả định thành yêu cầu, sơ đồ và test case sau khi được xác nhận.</li>
            </ul>
          </div>
          <div className="case-footer-note">{project.note}</div>
        </div>
      </div>
    </section>
  )
}

import { ArrowRight, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import { project } from '../data/projects'

export default function ProjectCard() {
  return (
    <div className="project-feature">
      <div className="project-visual">
        <div className="project-visual-grid" />
        <div className="book-art">
          <div className="book-spine" />
          <div className="book-cover">
            <div className="book-mark">e</div>
            <span className="book-line line-short" /><span className="book-line" /><span className="book-line line-medium" />
            <span className="book-cover-label">ĐỌC<br />KHÁM PHÁ<br />PHÁT TRIỂN</span>
          </div>
          <div className="book-pages" />
        </div>
        <div className="project-sticker sticker-top"><BookOpen size={15} /> NHÀ SÁCH TRỰC TUYẾN</div>
        <div className="project-sticker sticker-bottom"><span className="status-dot" /> DỰ ÁN HỌC TẬP</div>
        <div className="visual-orbit orbit-project-one" />
        <div className="visual-orbit orbit-project-two" />
      </div>
      <div className="project-details">
        <div className="project-topline"><span className="project-number">01 / DỰ ÁN</span><span className="project-status"><i /> Dự án học tập</span></div>
        <h3>{project.name}</h3>
        <p className="project-subtitle">Website nhà sách trực tuyến</p>
        <p className="project-summary">{project.summary}</p>
        <div className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <div className="project-focus">
          <span className="focus-line" />
          <p><strong>Góc nhìn BA</strong> Phân tích Actor, quy tắc nghiệp vụ, hành trình mua hàng và mô hình hệ thống dựa trên tài liệu dự án.</p>
        </div>
        <Link className="button button-dark" to={`/projects/${project.id}`}>
          Xem phân tích chi tiết <ArrowRight size={16} />
        </Link>
        <p className="project-disclaimer">Nội dung vai trò cá nhân cần được xác nhận trước khi hoàn thiện hồ sơ Case Study.</p>
      </div>
    </div>
  )
}

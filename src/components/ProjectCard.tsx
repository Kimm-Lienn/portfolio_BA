import { Link } from 'react-router-dom'
import { project } from '../data/projects'
import projectHeroImage from '../assets/ecobook/ecobook-project-hero.png'

export default function ProjectCard() {
  return (
    <div className="project-feature">
      <Link
        className="project-visual"
        to={`/projects/${project.id}`}
        aria-label={`Xem phân tích chi tiết ${project.name}`}
      >
        <img className="project-hero-image" src={projectHeroImage} alt="Minh họa EcoBook và hành trình mua sách trực tuyến" />
      </Link>
      <div className="project-details">
        <div className="project-topline"><span className="project-status"><i /> Dự án học tập</span></div>
        <h3>{project.name}</h3>
        <p className="project-subtitle">Hệ thống Thương mại điện tử Nhà sách trực tuyến</p>
        <p className="project-summary">{project.summary}</p>
        <div className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <div className="project-focus">
          <span className="focus-line" />
          <p> Phân tích Actor, quy tắc nghiệp vụ, hành trình mua hàng và mô hình hệ thống dựa trên tài liệu dự án.</p>
        </div>
        <Link className="button button-dark" to={`/projects/${project.id}`}>
          Xem phân tích chi tiết
        </Link>
      </div>
    </div>
  )
}

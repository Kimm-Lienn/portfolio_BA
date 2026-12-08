import { useEffect, useState } from 'react'
import {
  ArrowLeft, ArrowRight, BarChart3, BookOpen, Check, ChevronRight,
  ExternalLink, LockKeyhole, Search, ShieldCheck, ShoppingCart,
  Store, UserRound, UsersRound, X
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { project } from '../data/projects'
import useCaseImage from '../assets/ecobook/image1.jpg'
import activityImage from '../assets/ecobook/image2.png'
import homeImage from '../assets/ecobook/image3.png'
import cartImage from '../assets/ecobook/image4.png'
import checkoutImage from '../assets/ecobook/image5.png'
import adminImage from '../assets/ecobook/image6.png'
import NotFound from './NotFound'

const overviewCards = [
  ['Loại dự án', 'Dự án học tập'],
  ['Ngành', 'Thương mại điện tử / Nhà sách trực tuyến'],
  ['Nhóm người dùng', 'Guest, Customer, Admin'],
  ['Phạm vi', 'Phân tích quy trình mua và quản lý sách'],
]

const stakeholders = [
  {
    name: 'Guest',
    label: 'Khách vãng lai',
    icon: Search,
    tone: 'guest',
    description: 'Người truy cập chưa đăng nhập, có thể khám phá sách và chuẩn bị giỏ hàng tạm.',
    items: ['Duyệt, tìm kiếm, lọc và xem chi tiết sách', 'Quản lý giỏ tạm bằng localStorage', 'Đăng ký và xác minh email bằng OTP', 'Đăng nhập trước khi đặt hàng'],
  },
  {
    name: 'Customer',
    label: 'Khách hàng',
    icon: UserRound,
    tone: 'customer',
    description: 'Người dùng đã đăng nhập bằng tài khoản hợp lệ và email đã xác minh.',
    items: ['Quản lý giỏ hàng theo tài khoản', 'Đặt hàng COD hoặc SePay', 'Quản lý hồ sơ và theo dõi đơn hàng', 'Đánh giá, yêu thích và gợi ý sách'],
  },
  {
    name: 'Admin',
    label: 'Quản trị viên',
    icon: ShieldCheck,
    tone: 'admin',
    description: 'Người quản trị dữ liệu và hoạt động vận hành trong khu vực dành riêng cho ADMIN.',
    items: ['Quản lý sách, thể loại và tài khoản', 'Quản lý đơn hàng và khuyến mãi', 'Kiểm duyệt đánh giá', 'Xem thống kê và quản lý đồng bộ vector AI'],
  },
]

const processSteps = [
  { title: 'Truy cập và tìm sách', description: 'Guest duyệt danh mục, tìm kiếm, lọc hoặc sắp xếp.', icon: Search },
  { title: 'Chọn sách vào giỏ', description: 'Giỏ Guest được lưu tạm bằng localStorage.', icon: ShoppingCart },
  { title: 'Đăng nhập', description: 'Customer xác minh tài khoản để tiếp tục đặt hàng.', icon: ShieldCheck },
  { title: 'Xác nhận đơn', description: 'Kiểm tra người nhận, địa chỉ và phương thức thanh toán.', icon: Check },
  { title: 'Tạo đơn và trừ tồn', description: 'Đơn, cập nhật tồn kho và giỏ hàng được xử lý trong cùng giao dịch.', icon: Store },
]

const businessRules = [
  ['01', 'Quyền truy cập', 'Guest chỉ dùng dịch vụ công khai; Admin không được đặt hàng bằng quyền ADMIN.'],
  ['02', 'Điều kiện đặt hàng', 'Customer cần đăng nhập, email đã xác minh và tài khoản không bị khóa.'],
  ['03', 'Thanh toán và giao hàng', 'COD giữ UNPAID đến khi giao thành công; SePay cần đối chiếu giao dịch.'],
  ['04', 'Trạng thái tách biệt', 'Trạng thái đơn hàng và trạng thái thanh toán là hai thông tin riêng biệt.'],
  ['05', 'Toàn vẹn dữ liệu', 'Tạo/hủy đơn có khóa bản ghi và Idempotency-Key để tránh lặp xử lý.'],
]

const functionalGroups = [
  { title: 'Sách và tìm kiếm', icon: Search, items: ['Quản lý và tìm/lọc/sắp xếp sách', 'Xem chi tiết, thể loại, tác giả và nhà xuất bản'] },
  { title: 'Giỏ hàng', icon: ShoppingCart, items: ['Quản lý giỏ Guest trên trình duyệt', 'Gộp giỏ và quản lý giỏ theo tài khoản'] },
  { title: 'Tài khoản', icon: LockKeyhole, items: ['Đăng ký, OTP và xác minh email', 'Đăng nhập, đăng xuất, hồ sơ và mật khẩu'] },
  { title: 'Đơn hàng', icon: Store, items: ['Đặt hàng COD hoặc SePay', 'Xem, theo dõi và hủy đơn theo điều kiện'] },
  { title: 'Quản trị', icon: ShieldCheck, items: ['Quản lý sách, thể loại, tài khoản và đơn hàng', 'Khuyến mãi, đánh giá, thống kê và vector AI'] },
  { title: 'Trải nghiệm bổ sung', icon: BarChart3, items: ['Đánh giá, yêu thích và gợi ý sách', 'Tìm kiếm ngữ nghĩa và trợ lý AI tư vấn'] },
]

const implemented = [
  'Trang chủ, danh mục sách, tìm kiếm, lọc, sắp xếp và chi tiết sách',
  'Giỏ hàng Guest/Customer, đăng ký OTP, đăng nhập và quản lý hồ sơ',
  'Tạo đơn COD/SePay, cập nhật tồn kho và theo dõi đơn',
  'Quản lý sách, thể loại, tài khoản, đơn hàng và khuyến mãi',
  'Đánh giá, yêu thích, voucher, thống kê, gợi ý và tìm kiếm ngữ nghĩa',
]

const unfinished = [
  'Chưa có CRUD tác giả và nhà xuất bản đầy đủ',
  'Chưa có quản trị nội dung giới thiệu, banner hoặc CMS riêng',
  'Yêu thích chưa đồng bộ từ máy chủ giữa các thiết bị',
  'Chưa tích hợp vận chuyển; chưa có xuất báo cáo',
  'Email xác nhận đơn hàng chưa được hiện thực',
]

const limitations = [
  'Lịch sử đơn Customer chưa hỗ trợ phân trang.',
  'Gợi ý vẫn chấm điểm danh mục còn hàng trong bộ nhớ và chưa tối ưu cho dữ liệu lớn.',
  'Chưa có số đo phản hồi/thử tải để xác nhận chỉ tiêu hiệu năng.',
  'Chưa có kiểm thử bảo mật hoặc quy trình sao lưu/khôi phục tự động.',
]

const lessons = [
  ['01', 'Phân tích nhu cầu người dùng', 'Xác định nhu cầu tìm kiếm, lựa chọn, mua hàng và quản trị từ góc nhìn thực tế.'],
  ['02', 'Xác định Actor và phạm vi', 'Phân biệt rõ Guest, Customer và Admin để tránh gộp quyền hoặc quy trình.'],
  ['03', 'Xây dựng Business Rules', 'Biến điều kiện nghiệp vụ thành quy tắc kiểm tra rõ ràng và có thể hiện thực.'],
  ['04', 'Làm rõ yêu cầu hệ thống', 'Tách yêu cầu chức năng, phi chức năng và giới hạn mà tài liệu hỗ trợ.'],
  ['05', 'Mô hình hóa bằng UML', 'Dùng Use Case và Activity để liên kết tác nhân, luồng chính và điểm quyết định.'],
  ['06', 'Liên kết nghiệp vụ và dữ liệu', 'Hiểu cách quy trình, trạng thái, giao dịch và ràng buộc dữ liệu hỗ trợ nhau.'],
]

export default function ProjectDetail() {
  const { projectId } = useParams()
  const [activeSection, setActiveSection] = useState('overview')
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null)

  useEffect(() => {
    const sections = ['overview', 'stakeholders', 'process', 'requirements', 'showcase']
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section))

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible?.target.id) setActiveSection(visible.target.id)
    }, { rootMargin: '-25% 0px -55%', threshold: [0.05, 0.25, 0.5] })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!lightbox) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && setLightbox(null)
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [lightbox])

  if (projectId !== project.id) return <NotFound />

  const openLightbox = (src: string, title: string) => setLightbox({ src, title })

  return (
    <div className="ecobook-case-study">
      <nav className="ecobook-case-nav" aria-label="Mục lục Case Study EcoBook">
        <div className="ecobook-case-nav-inner">
          <Link className="ecobook-brand" to="/projects/ecobook" aria-label="EcoBook Case Study">
            <span><BookOpen size={20} /></span>
            <strong>EcoBook</strong>
          </Link>
          <div className="ecobook-case-links">
          {[
            ['overview', 'Tổng quan'],
            ['stakeholders', 'Người dùng'],
            ['process', 'Quy trình'],
            ['requirements', 'Yêu cầu'],
            ['showcase', 'Kết quả'],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''}>{label}</a>
          ))}
          </div>
        </div>
      </nav>

      <header className="ecobook-hero">
        <div className="ecobook-hero-orb orb-one" /><div className="ecobook-hero-orb orb-two" />
        <div className="ecobook-hero-dots hero-dots-top" aria-hidden="true" />
        <div className="ecobook-hero-dots hero-dots-bottom" aria-hidden="true" />
        <svg className="ecobook-hero-leaf leaf-top" viewBox="0 0 112 112" aria-hidden="true">
          <path d="M13 100C16 48 46 15 103 9 101 62 73 94 13 100Z" fill="#0F8F5F" />
          <path d="M16 98C43 76 68 48 99 14M34 83 30 55m28 10 1-28m-25 46 27 3" fill="none" stroke="#D8F7E5" strokeLinecap="round" strokeWidth="2" />
          <path d="M17 94C3 68 10 44 39 29 47 57 39 78 17 94Z" fill="#70C98C" />
          <path d="M17 92 37 34" fill="none" stroke="#D8F7E5" strokeLinecap="round" strokeWidth="1.5" />
        </svg>
        <svg className="ecobook-hero-leaf leaf-bottom" viewBox="0 0 112 112" aria-hidden="true">
          <path d="M13 100C16 48 46 15 103 9 101 62 73 94 13 100Z" fill="#0F8F5F" />
          <path d="M16 98C43 76 68 48 99 14M34 83 30 55m28 10 1-28m-25 46 27 3" fill="none" stroke="#D8F7E5" strokeLinecap="round" strokeWidth="2" />
          <path d="M17 94C3 68 10 44 39 29 47 57 39 78 17 94Z" fill="#70C98C" />
          <path d="M17 92 37 34" fill="none" stroke="#D8F7E5" strokeLinecap="round" strokeWidth="1.5" />
        </svg>
        <div className="ecobook-container ecobook-hero-grid">
          <Reveal className="ecobook-hero-copy">
            <Link className="ecobook-back" to="/projects"><ArrowLeft size={16} /> Quay lại dự án</Link>
            <div className="ecobook-hero-pills">
              <span>CASE STUDY</span>
              <span>• BUSINESS ANALYSIS</span>
            </div>
            <h1>EcoBook – <span>Phân tích nghiệp vụ</span> website bán sách trực tuyến</h1>
            <p>Case Study về hành trình mua sách, phân quyền người dùng, quy tắc nghiệp vụ và mô hình hóa hệ thống từ góc nhìn IT Business Analyst.</p>
            <div className="ecobook-hero-actions">
              <a className="ecobook-primary-action" href="#overview">Khám phá ngay <ArrowRight size={18} /></a>
              <a className="ecobook-secondary-action" href="#showcase"><ExternalLink size={16} /> Xem báo cáo dự án</a>
            </div>
          </Reveal>
          <Reveal className="ecobook-hero-media" delay={0.08}>
            <div className="ecobook-browser-frame">
              <div className="ecobook-browser-dots"><i /><i /><i /></div>
              <button type="button" className="ecobook-hero-image" onClick={() => openLightbox(homeImage, 'Trang chủ và danh sách sách EcoBook')} aria-label="Phóng to trang chủ EcoBook">
                <img src={homeImage} alt="Giao diện trang chủ và danh sách sách EcoBook" />
              </button>
              <div className="ecobook-browser-pagination"><i /><i /><i /><i /></div>
            </div>
          </Reveal>
        </div>
      </header>

      <main>
        <section className="ecobook-section" id="overview">
          <div className="ecobook-container">
            <Reveal>
              <div className="ecobook-section-heading"><span>01 · Project Overview</span><h2>Tổng quan dự án</h2></div>
              <p className="ecobook-section-lead">EcoBook là website giới thiệu và bán sách trực tuyến gồm giao diện React, backend Spring Boot và cơ sở dữ liệu MariaDB. Dự án phục vụ mục đích học tập và trình diễn nghiệp vụ nhà sách.</p>
            </Reveal>
            <div className="ecobook-overview-grid">
              {overviewCards.map(([label, value], index) => (
                <Reveal key={label} delay={index * 0.04}>
                  <div className="ecobook-info-card"><span>0{index + 1}</span><small>{label}</small><strong>{value}</strong></div>
                </Reveal>
              ))}
            </div>
            <Reveal className="ecobook-goal-grid" delay={0.06}>
              <div><span><Store size={20} /></span><h3>Mục tiêu nghiệp vụ</h3><p>Giúp người đọc tìm và xem thông tin sách, lựa chọn mua hàng thuận tiện; hỗ trợ quản trị viên quản lý dữ liệu và hoạt động kinh doanh.</p></div>
              <div><span><UsersRound size={20} /></span><h3>Vai trò cá nhân</h3><p>[Cần xác nhận và cập nhật]</p></div>
            </Reveal>
            <Reveal className="ecobook-context-grid">
              {[
                ['Bối cảnh nghiệp vụ', 'Khách hàng có xu hướng tìm kiếm và mua sách trực tuyến thay vì phụ thuộc hoàn toàn vào cửa hàng vật lý.', 'context'],
                ['Nhu cầu người dùng', 'Tra cứu sách theo tên, tác giả, thể loại hay nhà xuất bản; xem giá, tồn kho và chọn mua dễ dàng.', 'need'],
                ['Mục tiêu EcoBook', 'Kết nối chức năng duyệt sách, giỏ hàng, đặt hàng, thanh toán và quản trị trong một quy trình nhất quán.', 'goal'],
              ].map(([title, text, tone]) => (
                <article className={`ecobook-context-card ${tone}`} key={title}><span /><h3>{title}</h3><p>{text}</p></article>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="ecobook-section ecobook-section-tint" id="stakeholders">
          <div className="ecobook-container">
            <Reveal><div className="ecobook-section-heading"><span>02 · Stakeholder & User Analysis</span><h2>Ba nhóm người dùng chính</h2></div></Reveal>
            <div className="ecobook-stakeholder-grid">
              {stakeholders.map((stakeholder, index) => {
                const Icon = stakeholder.icon
                return (
                  <Reveal key={stakeholder.name} delay={index * 0.06}>
                    <article className={`ecobook-stakeholder-card ${stakeholder.tone}`}>
                      <div className="ecobook-stakeholder-icon"><Icon size={22} /></div>
                      <small>{stakeholder.label}</small><h3>{stakeholder.name}</h3>
                      <p>{stakeholder.description}</p>
                      <ul>{stakeholder.items.map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul>
                    </article>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        <section className="ecobook-section" id="process">
          <div className="ecobook-container">
            <Reveal>
              <div className="ecobook-section-heading"><span>03 · Business Process</span><h2>Hành trình mua sách tổng quan</h2></div>
              <p className="ecobook-section-lead">Sơ đồ mô tả hành trình từ truy cập website đến theo dõi đơn hàng, làm rõ bước chuyển từ Guest sang Customer trước khi đặt hàng.</p>
            </Reveal>
            <Reveal className="ecobook-process-wrap">
              <div className="ecobook-process">
                {processSteps.map((step, index) => {
                  const Icon = step.icon
                  return (
                    <article className="ecobook-process-step" key={step.title}>
                      <div className="ecobook-process-node">
                        {index === 2 ? <Icon size={22} /> : <span className="ecobook-node-index">{index + 1}</span>}
                      </div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </article>
                  )
                })}
              </div>
            </Reveal>

            <Reveal>
              <div className="ecobook-subheading"><span>04 · Business Rules</span><h2>Quy tắc nghiệp vụ chọn lọc</h2></div>
              <div className="ecobook-rules-grid">
                {businessRules.map(([code, title, description]) => (
                  <article className="ecobook-rule-card" key={code}><span>{code}</span><h3>{title}</h3><p>{description}</p></article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="ecobook-section ecobook-section-tint" id="requirements">
          <div className="ecobook-container">
            <Reveal>
              <div className="ecobook-section-heading"><span>05 · Requirements & Modeling</span><h2>Yêu cầu và mô hình hệ thống</h2></div>
            </Reveal>
            <div className="ecobook-requirement-layout">
              <Reveal className="ecobook-functional">
                <h3>Functional Requirements</h3>
                <div className="ecobook-function-grid">
                  {functionalGroups.map((group) => {
                    const Icon = group.icon
                    return <article key={group.title}><Icon size={18} /><h4>{group.title}</h4><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></article>
                  })}
                </div>
              </Reveal>
              <Reveal className="ecobook-nfr" delay={0.05}>
                <h3>Non-functional Requirements</h3>
                {[
                  ['Usability', 'Giao diện trực quan, dễ nhận biết các chức năng và thông báo lỗi rõ nguyên nhân.'],
                  ['Performance', 'Danh mục, đánh giá và quản trị có phân trang; chưa có số đo thời gian phản hồi được kiểm chứng.'],
                  ['Security', 'Kiểm tra quyền ở phía server, bảo vệ tài khoản, API và đơn hàng theo chủ sở hữu.'],
                  ['Data Integrity', 'Dữ liệu liên kết, tồn kho, đơn hàng và giao dịch được bảo vệ bằng ràng buộc và transaction.'],
                ].map(([title, text]) => <article key={title}><Check size={15} /><div><strong>{title}</strong><p>{text}</p></div></article>)}
              </Reveal>
            </div>

            <div className="ecobook-diagram-grid">
              <Reveal>
                <article className="ecobook-diagram-card">
                  <div className="ecobook-diagram-title"><div><span>MÔ HÌNH TỔNG QUÁT</span><h3>Use Case Diagram</h3></div><button type="button" onClick={() => openLightbox(useCaseImage, 'Use Case Diagram tổng quát EcoBook')}><ExternalLink size={16} /> Phóng to</button></div>
                  <button type="button" className="ecobook-diagram-viewer" onClick={() => openLightbox(useCaseImage, 'Use Case Diagram tổng quát EcoBook')} aria-label="Phóng to Use Case Diagram">
                    <img src={useCaseImage} alt="Use Case Diagram tổng quát của EcoBook" />
                  </button>
                  <p>Thể hiện ba Actor: Guest, Customer và Admin cùng các nhóm chức năng chính.</p>
                </article>
              </Reveal>
              <Reveal delay={0.06}>
                <article className="ecobook-diagram-card">
                  <div className="ecobook-diagram-title"><div><span>QUY TRÌNH MUA HÀNG</span><h3>Activity Diagram – Thanh toán</h3></div><button type="button" onClick={() => openLightbox(activityImage, 'Activity Diagram quy trình thanh toán EcoBook')}><ExternalLink size={16} /> Phóng to</button></div>
                  <button type="button" className="ecobook-diagram-viewer" onClick={() => openLightbox(activityImage, 'Activity Diagram quy trình thanh toán EcoBook')} aria-label="Phóng to Activity Diagram thanh toán">
                    <img src={activityImage} alt="Activity Diagram quy trình thanh toán EcoBook" />
                  </button>
                  <p>Mô tả luồng thanh toán COD và SePay; trạng thái đơn hàng và thanh toán được xử lý riêng biệt.</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="ecobook-section" id="showcase">
          <div className="ecobook-container">
            <Reveal>
              <div className="ecobook-section-heading"><span>06 · Project Showcase</span><h2>Giao diện và kết quả dự án</h2></div>
            </Reveal>
            <div className="ecobook-gallery">
              {[
                [homeImage, 'Trang chủ và danh sách sách', 'Tìm kiếm, duyệt danh mục và xem sách từ dữ liệu website.'],
                [cartImage, 'Giỏ hàng', 'Xem và chỉnh sửa giỏ hàng, voucher và tổng thanh toán.'],
                [checkoutImage, 'Trang thanh toán', 'Xác nhận nhận hàng, chọn phương thức và tạo đơn.'],
                [adminImage, 'Trang quản trị Admin', 'Quản lý danh mục sách, thể loại, tài khoản, đơn hàng và thống kê.'],
              ].map(([src, title, text], index) => (
                <Reveal key={title} delay={index * 0.04}>
                  <figure className="ecobook-gallery-item">
                    <button type="button" onClick={() => openLightbox(src, title)} aria-label={`Phóng to ${title}`}>
                      <img src={src} alt={`Giao diện EcoBook – ${title}`} />
                      <span><ExternalLink size={16} /></span>
                    </button>
                    <figcaption><h3>{title}</h3><p>{text}</p></figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>

            <div className="ecobook-outcome-grid">
              <Reveal>
                <article className="ecobook-outcome-card"><span>ĐÃ HIỆN THỰC</span><h3>Nhóm chức năng có thể kiểm chứng</h3><ul>{implemented.map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul></article>
              </Reveal>
              <Reveal delay={0.05}>
                <article className="ecobook-outcome-card"><span>CHƯA HOÀN THIỆN / NGOÀI PHẠM VI</span><h3>Ranh giới dự án</h3><ul>{unfinished.map((item) => <li key={item}><ArrowRight size={14} />{item}</li>)}</ul></article>
              </Reveal>
              <Reveal delay={0.1}>
                <article className="ecobook-outcome-card ecobook-limitations"><span>HẠN CHẾ</span><h3>Điểm cần cải thiện</h3><ul>{limitations.map((item) => <li key={item}><ChevronRight size={14} />{item}</li>)}</ul></article>
              </Reveal>
            </div>

            <Reveal>
              <div className="ecobook-subheading ecobook-lessons-heading"><span>Lessons Learned</span><h2>Bài học rút ra</h2></div>
              <div className="ecobook-lessons-grid">
                {lessons.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="ecobook-footer">
        <div className="ecobook-container ecobook-footer-inner">
          <div><BookOpen size={24} /><div><span>EcoBook</span><p>Business Analysis Case Study</p></div></div>
          <Link className="ecobook-footer-link" to="/projects"><ArrowLeft size={16} /> Quay lại Portfolio</Link>
        </div>
      </footer>

      {lightbox && (
        <div className="ecobook-lightbox" role="dialog" aria-modal="true" aria-label={lightbox.title} onMouseDown={(event) => event.target === event.currentTarget && setLightbox(null)}>
          <button type="button" className="ecobook-lightbox-close" onClick={() => setLightbox(null)} aria-label="Đóng ảnh"><X size={22} /></button>
          <figure>
            <img src={lightbox.src} alt={lightbox.title} />
            <figcaption>{lightbox.title}</figcaption>
          </figure>
        </div>
      )}
    </div>
  )
}

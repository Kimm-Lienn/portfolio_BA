import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section not-found-page">
      <div className="content-width">
        <p className="eyebrow"><span className="eyebrow-line" /> KHÔNG TÌM THẤY TRANG</p>
        <h1>Không tìm thấy trang này.</h1>
        <p>Đường dẫn có thể đã thay đổi hoặc không tồn tại.</p>
        <Link className="button button-dark" to="/">Về trang chủ</Link>
      </div>
    </section>
  )
}

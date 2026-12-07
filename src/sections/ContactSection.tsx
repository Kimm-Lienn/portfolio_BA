import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpRight, AtSign, Send, Sparkles } from 'lucide-react'
import Reveal from '../components/Reveal'
import CVStatusButton from '../components/CVStatusButton'
import { profile } from '../data/profile'

const isConfigured = (value: string) => value.trim().length > 0 && !value.startsWith('TODO:')

export default function ContactSection() {
  const [draftHref, setDraftHref] = useState('')
  const [formStatus, setFormStatus] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isConfigured(profile.email)) {
      setFormStatus('Email nhận liên hệ chưa được cập nhật.')
      return
    }

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '')
    const email = String(formData.get('email') ?? '')
    const subject = String(formData.get('subject') ?? '')
    const message = String(formData.get('message') ?? '')
    const body = `Họ tên: ${name}\nEmail: ${email}\n\n${message}`
    setDraftHref(`mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
    setFormStatus('Đã tạo bản nháp. Hãy mở ứng dụng email và nhấn Gửi để hoàn tất; website không gửi dữ liệu thay bạn.')
  }

  return (
    <section className="contact-section" id="contact" data-section>
      <div className="contact-orb contact-orb-one" />
      <div className="contact-orb contact-orb-two" />
      <div className="content-width contact-content">
        <Reveal>
          <p className="eyebrow contact-eyebrow"><span className="eyebrow-line" /> KẾT NỐI VỚI MÌNH</p>
          <h2>Mọi cuộc trò chuyện<br /><span>bắt đầu từ một câu hỏi.</span></h2>
          <p className="contact-lead">Mình luôn sẵn sàng học hỏi và kết nối với những người cùng quan tâm đến sản phẩm công nghệ và phân tích nghiệp vụ.</p>
          <div className="contact-links">
            <div className="contact-item">
              <span className="contact-icon contact-icon-email"><AtSign size={18} /></span>
              <span><small>EMAIL</small><strong>{isConfigured(profile.email) ? profile.email : 'Chưa cập nhật'}</strong></span>
              {isConfigured(profile.email) && <a href={`mailto:${profile.email}`} aria-label="Gửi email"><ArrowUpRight className="contact-item-arrow" size={17} /></a>}
              {!isConfigured(profile.email) && <span className="contact-pending">Chưa cập nhật</span>}
            </div>
            <div className="contact-item">
              <span className="contact-icon contact-icon-github" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.42 7.87 10.96.58.1.79-.25.79-.56v-2.16c-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.3-1.7-1.3-1.7-1.07-.73.08-.72.08-.72 1.18.08 1.8 1.22 1.8 1.22 1.05 1.79 2.76 1.27 3.43.97.1-.76.41-1.27.75-1.56-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.3 1.2-3.12-.12-.29-.52-1.48.11-3.08 0 0 .98-.31 3.2 1.19a11.1 11.1 0 0 1 5.83 0c2.22-1.5 3.2-1.19 3.2-1.19.63 1.6.23 2.79.11 3.08.75.82 1.2 1.86 1.2 3.12 0 4.43-2.7 5.4-5.27 5.69.42.36.8 1.06.8 2.14v3.18c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
              </span>
              <span><small>GITHUB</small><strong>{isConfigured(profile.github) ? profile.github : 'Chưa cập nhật'}</strong></span>
              {isConfigured(profile.github) && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Mở GitHub"><ArrowUpRight className="contact-item-arrow" size={17} /></a>}
              {!isConfigured(profile.github) && <span className="contact-pending">Chưa cập nhật</span>}
            </div>
            <div className="contact-item">
              <span className="contact-icon contact-icon-linkedin" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
                </svg>
              </span>
              <span><small>LINKEDIN</small><strong>{isConfigured(profile.linkedin) ? profile.linkedin : 'Chưa cập nhật'}</strong></span>
              {isConfigured(profile.linkedin) && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Mở LinkedIn"><ArrowUpRight className="contact-item-arrow" size={17} /></a>}
              {!isConfigured(profile.linkedin) && <span className="contact-pending">Chưa cập nhật</span>}
            </div>
            <a className="contact-item contact-item-link" href={profile.zalo} target="_blank" rel="noreferrer" aria-label={`Liên hệ Zalo: ${profile.zaloLabel}`}>
              <span className="contact-icon contact-icon-zalo" aria-hidden="true">
                <svg viewBox="0 0 32 32" focusable="false">
                  <path d="M16 3C8.82 3 3 8.16 3 14.53c0 3.11 1.39 5.91 3.67 7.98L5.5 28l6.03-3.02c1.4.46 2.9.71 4.47.71 7.18 0 13-5.17 13-11.54S23.18 3 16 3Z" fill="currentColor" />
                  <text x="16" y="17.5" fill="#0068ff" fontSize="7.5" fontWeight="800" textAnchor="middle">Zalo</text>
                </svg>
              </span>
              <span><small>ZALO</small><strong>{profile.zaloLabel}</strong></span>
              <ArrowUpRight className="contact-item-arrow" size={17} aria-hidden="true" />
            </a>
            <a className="contact-item contact-item-link" href={profile.facebook} target="_blank" rel="noreferrer" aria-label="Mở trang Facebook của Kim Liên">
              <span className="contact-icon contact-icon-facebook" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path fill="currentColor" d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.019 4.388 11.008 10.125 11.854v-8.385H7.078v-3.469h3.047V9.429c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.491 0-1.956.925-1.956 1.874v2.251h3.328l-.532 3.469h-2.796v8.385C19.612 23.081 24 18.092 24 12.073Z" />
                </svg>
              </span>
              <span><small>FACEBOOK</small><strong>Facebook</strong></span>
              <ArrowUpRight className="contact-item-arrow" size={17} aria-hidden="true" />
            </a>
          </div>
          <CVStatusButton className="button button-light" label="Thông tin CV" />
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-heading">
              <h3>Gửi lời nhắn</h3>
              <p>Thông tin sẽ được đưa vào bản nháp email trên thiết bị của bạn.</p>
            </div>
            <div className="contact-form-grid">
              <label>Họ tên<input name="name" autoComplete="name" required /></label>
              <label>Email<input name="email" type="email" autoComplete="email" required /></label>
              <label className="contact-form-wide">Tiêu đề<input name="subject" required /></label>
              <label className="contact-form-wide">Nội dung<textarea name="message" rows={4} required /></label>
            </div>
            <button className="button button-light" type="submit">Tạo bản nháp email <Send size={16} /></button>
            {draftHref && <a className="contact-draft-link" href={draftHref}>Mở ứng dụng email <ArrowUpRight size={15} /></a>}
            {formStatus && <p className="contact-form-status" role="status">{formStatus}</p>}
          </form>
        </Reveal>
        <Reveal className="contact-art" delay={0.15}>
          <div className="contact-art-circle circle-back" />
          <div className="contact-art-circle circle-front" />
          <div className="contact-note">
            <span className="contact-note-icon"><Send size={19} /></span>
            <span className="contact-note-label">CÙNG KẾT NỐI</span>
            <strong>Tò mò<br />để sáng rõ.</strong>
            <span className="contact-note-line" />
            <span className="contact-note-caption">{profile.name} · Định hướng IT BA</span>
          </div>
          <div className="contact-art-sparkle"><Sparkles size={20} /></div>
        </Reveal>
      </div>
    </section>
  )
}

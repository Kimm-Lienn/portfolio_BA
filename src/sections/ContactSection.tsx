import { AtSign, BarChart3, Mail, MessageSquare, UsersRound } from 'lucide-react'
import Reveal from '../components/Reveal'
import CVStatusButton from '../components/CVStatusButton'
import MiniPlanet from '../components/MiniPlanet'
import { profile } from '../data/profile'

export default function ContactSection() {
  return (
    <section className="contact-section" id="contact" data-section>
      <div className="content-width contact-content">
        <Reveal className="contact-copy">
          <p className="eyebrow contact-eyebrow"><span className="eyebrow-line" /> KẾT NỐI VỚI MÌNH</p>
          <h2>Mọi cuộc trò chuyện<br /><span>bắt đầu từ một câu hỏi.</span></h2>
          <p className="contact-lead">
            Mình luôn sẵn sàng kết nối, trao đổi và học hỏi từ những cơ hội mới. Nếu bạn quan tâm đến phân tích nghiệp vụ, sản phẩm công nghệ, đừng ngần ngại liên hệ với mình nhé!
          </p>

          <div className="contact-links">
            <a className="contact-item contact-item-link" href={`mailto:${profile.email}`}>
              <span className="contact-icon contact-icon-email"><AtSign size={19} /></span>
              <span><small>EMAIL</small><strong>{profile.email}</strong></span>
            </a>
            <a className="contact-item contact-item-link" href={profile.zalo} target="_blank" rel="noreferrer">
              <span className="contact-icon contact-icon-zalo" aria-hidden="true">
                <svg viewBox="0 0 32 32" focusable="false">
                  <path d="M16 3C8.82 3 3 8.16 3 14.53c0 3.11 1.39 5.91 3.67 7.98L5.5 28l6.03-3.02c1.4.46 2.9.71 4.47.71 7.18 0 13-5.17 13-11.54S23.18 3 16 3Z" fill="currentColor" />
                  <text x="16" y="17.5" fill="#0068ff" fontSize="7.5" fontWeight="800" textAnchor="middle">Zalo</text>
                </svg>
              </span>
              <span><small>ZALO</small><strong>{profile.zaloLabel}</strong></span>
            </a>
            <a className="contact-item contact-item-link" href={profile.facebook} target="_blank" rel="noreferrer">
              <span className="contact-icon contact-icon-facebook" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path fill="currentColor" d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.019 4.388 11.008 10.125 11.854v-8.385H7.078v-3.469h3.047V9.429c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.491 0-1.956.925-1.956 1.874v2.251h3.328l-.532 3.469h-2.796v8.385C19.612 23.081 24 18.092 24 12.073Z" />
                </svg>
              </span>
              <span><small>FACEBOOK</small><strong>Facebook</strong></span>
            </a>
          </div>

          <CVStatusButton className="button contact-download" label="Tải CV (PDF)" />
        </Reveal>

        <Reveal className="contact-art" delay={0.15}>
          <svg className="contact-globe" viewBox="0 0 620 540" role="img" aria-label="Địa cầu dữ liệu phát sáng với các quỹ đạo kết nối">
            <defs>
              <radialGradient id="globe-surface" cx="32%" cy="28%" r="76%">
                <stop offset="0%" stopColor="#518eff" />
                <stop offset="48%" stopColor="#263c9d" />
                <stop offset="82%" stopColor="#151b58" />
                <stop offset="100%" stopColor="#090f36" />
              </radialGradient>
              <linearGradient id="globe-edge" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop stopColor="#84efff" />
                <stop offset="50%" stopColor="#7183ff" />
                <stop offset="100%" stopColor="#c183ff" />
              </linearGradient>
              <linearGradient id="orbit-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop stopColor="#8a6cff" />
                <stop offset="52%" stopColor="#67dfff" />
                <stop offset="100%" stopColor="#8a6cff" />
              </linearGradient>
              <radialGradient id="platform-glow">
                <stop stopColor="#57dfff" stopOpacity=".72" />
                <stop offset="100%" stopColor="#6072ff" stopOpacity="0" />
              </radialGradient>
              <clipPath id="globe-clip">
                <circle cx="310" cy="234" r="132" />
              </clipPath>
              <filter id="globe-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="13" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <radialGradient id="globe-shade" cx="48%" cy="42%" r="66%">
                <stop offset="56%" stopColor="#08102f" stopOpacity="0" />
                <stop offset="83%" stopColor="#08102f" stopOpacity=".12" />
                <stop offset="100%" stopColor="#04091f" stopOpacity=".48" />
              </radialGradient>
              <g id="globe-surface-details">
                <path d="M194 162l17-12 21 4 9 15-12 10-2 17-17 13-9 24-17-10 5-23-9-17 14-21zm55 48 18-11 20 9 5 19-12 17-5 25-16 20-11-11 3-22-12-17 10-15zm67-93 17-7 11 8 19-2 8 17-10 13-19 4-11 14-19-7-10-19 8-21zm53 41 21 5 15 18-7 16-17 3-10-14-12-4 10-24zm-9 65 19-14 21 8 13 22-9 21-18 6-12-17-17-9 3-17zm-65 59 12-10 15 9-4 19-16 12-13-10 6-20z" fill="#7aa6ff" opacity=".44" />
                <path d="M178 235h264M185 197h250M185 273h250M201 159h218M201 311h218" fill="none" stroke="#90dfff" strokeOpacity=".23" strokeWidth="1" />
                <ellipse cx="310" cy="234" rx="58" ry="132" fill="none" stroke="#93d9ff" strokeOpacity=".28" strokeWidth="1.2" />
                <ellipse cx="310" cy="234" rx="102" ry="132" fill="none" stroke="#93d9ff" strokeOpacity=".18" strokeWidth="1" />
                <path d="M180 234h260" stroke="#b09bff" strokeOpacity=".35" strokeWidth="1.3" />
                <circle cx="229" cy="183" r="2" fill="#bcf7ff" /><circle cx="270" cy="292" r="1.8" fill="#9deaff" />
                <circle cx="340" cy="164" r="2" fill="#dbb7ff" /><circle cx="375" cy="254" r="1.8" fill="#a9efff" />
                <circle cx="293" cy="219" r="1.6" fill="#fff" /><circle cx="354" cy="302" r="1.5" fill="#fff" />
                <circle cx="246" cy="255" r="1.4" fill="#c6a9ff" /><circle cx="328" cy="274" r="1.7" fill="#b9f5ff" />
              </g>
            </defs>

            <ellipse cx="310" cy="459" rx="190" ry="25" fill="url(#platform-glow)" opacity=".55" />
            <ellipse className="contact-orbit contact-orbit-ground" cx="310" cy="455" rx="218" ry="30" fill="none" stroke="#7669ff" strokeOpacity=".62" strokeWidth="1.5" />
            <ellipse cx="310" cy="455" rx="164" ry="20" fill="none" stroke="#7b86ff" strokeOpacity=".7" strokeWidth="2" />
            <ellipse cx="310" cy="455" rx="118" ry="13" fill="none" stroke="#61ddff" strokeOpacity=".58" strokeWidth="2" />
            <path d="M206 365h208l-31 70H237z" fill="url(#orbit-gradient)" opacity=".09" />
            <ellipse className="contact-orbit contact-orbit-back" cx="310" cy="234" rx="249" ry="100" fill="none" stroke="url(#orbit-gradient)" strokeOpacity=".62" strokeWidth="2" transform="rotate(-17 310 234)" />
            <ellipse className="contact-orbit contact-orbit-inner" cx="310" cy="234" rx="202" ry="151" fill="none" stroke="#818dff" strokeOpacity=".22" strokeWidth="1.3" transform="rotate(33 310 234)" />

            <circle cx="310" cy="234" r="144" fill="#506dff" opacity=".2" filter="url(#globe-glow)" />
            <circle cx="310" cy="234" r="132" fill="url(#globe-surface)" stroke="url(#globe-edge)" strokeWidth="2" />
            <g clipPath="url(#globe-clip)">
              <g className="contact-globe-texture">
                <use href="#globe-surface-details" />
                <use href="#globe-surface-details" x="-264" />
              </g>
            </g>
            <circle cx="310" cy="234" r="132" fill="url(#globe-shade)" />
            <circle cx="310" cy="234" r="132" fill="none" stroke="#c2dcff" strokeOpacity=".34" strokeWidth="1" />

            <ellipse className="contact-orbit contact-orbit-front" cx="310" cy="234" rx="249" ry="100" fill="none" stroke="url(#orbit-gradient)" strokeWidth="2.4" transform="rotate(-17 310 234)" />
            <g className="contact-satellite contact-satellite-outer">
              <g transform="rotate(-17 310 234) translate(310 234) scale(1 .402) translate(-310 -234)">
                <circle className="contact-orbit-dot" cx="559" cy="234" r="5" fill="#b18aff" />
              </g>
            </g>
            <g className="contact-satellite contact-satellite-inner">
              <g transform="rotate(33 310 234) translate(310 234) scale(1 .748) translate(-310 -234)">
                <circle className="contact-orbit-dot" cx="512" cy="234" r="5.5" fill="#7cecff" />
              </g>
            </g>
            <g className="contact-satellite contact-satellite-ground">
              <g transform="translate(310 455) scale(1 .138) translate(-310 -455)">
                <circle className="contact-orbit-dot" cx="528" cy="455" r="4.5" fill="#b18aff" />
              </g>
            </g>
            <MiniPlanet
              className="contact-mini-planet-track"
              depthClassName="contact-mini-planet-depth"
              idPrefix="contact-mini-planet"
              path="M528 455 A218 30 0 1 1 92 455 A218 30 0 1 1 528 455"
              duration="10s"
            />
            <circle cx="493" cy="346" r="2.4" fill="#8feaff" /><circle cx="131" cy="410" r="2" fill="#b18aff" />
            <path d="M108 112h20M500 400h20" stroke="#8da7ff" strokeOpacity=".55" strokeLinecap="round" />
          </svg>

          <div className="contact-float-card contact-float-mail" aria-hidden="true"><Mail size={24} /></div>
          <div className="contact-float-card contact-float-people" aria-hidden="true"><UsersRound size={25} /></div>
          <div className="contact-float-card contact-float-message" aria-hidden="true"><MessageSquare size={24} /></div>
          <div className="contact-float-card contact-float-chart" aria-hidden="true"><BarChart3 size={25} /></div>
          <span className="contact-art-star contact-art-star-one" />
          <span className="contact-art-star contact-art-star-two" />
        </Reveal>
      </div>
    </section>
  )
}

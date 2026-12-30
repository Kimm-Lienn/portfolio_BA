import { ArrowUp, Mail, Star } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { profile } from '../data/profile'

const isConfigured = (value: string) => value.trim().length > 0 && !value.startsWith('TODO:')

const contactItems = [
  { id: 'email', label: 'EMAIL', value: profile.email, href: `mailto:${profile.email}` },
  { id: 'zalo', label: 'ZALO', value: profile.zaloLabel, href: profile.zalo },
  { id: 'facebook', label: 'FACEBOOK', value: 'Facebook', href: profile.facebook },
].filter((item) => isConfigured(item.value) && isConfigured(item.href))

export default function Footer() {
  const { pathname } = useLocation()
  const pageTheme = pathname === '/'
    ? 'site-footer-home'
    : pathname === '/projects/ecobook'
      ? 'site-footer-ecobook'
      : 'site-footer-inherit'

  return (
    <footer className={`site-footer ${pageTheme}`}>
      <div className="content-width footer-content">
        <button
          className="footer-back-to-top"
          type="button"
          aria-label="Cuộn lên đầu trang"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={19} />
        </button>

        <section className="footer-contact" aria-labelledby="footer-contact-title">
          <h2 className="footer-column-heading" id="footer-contact-title">LIÊN HỆ VỚI TÔI</h2>
          <div className="footer-contact-list">
            {contactItems.map((item) => (
              <a
                className="footer-contact-card"
                href={item.href}
                key={item.id}
                target={item.id === 'email' ? undefined : '_blank'}
                rel={item.id === 'email' ? undefined : 'noreferrer'}
              >
                <span className={`footer-contact-icon footer-contact-icon-${item.id}`} aria-hidden="true">
                  {item.id === 'email' && <Mail size={18} />}
                  {item.id === 'zalo' && (
                    <svg viewBox="0 0 32 32" focusable="false">
                      <path d="M16 3C8.82 3 3 8.16 3 14.53c0 3.11 1.39 5.91 3.67 7.98L5.5 28l6.03-3.02c1.4.46 2.9.71 4.47.71 7.18 0 13-5.17 13-11.54S23.18 3 16 3Z" fill="currentColor" />
                      <text x="16" y="17.5" fill="#0068ff" fontSize="7.5" fontWeight="800" textAnchor="middle">Zalo</text>
                    </svg>
                  )}
                  {item.id === 'facebook' && (
                    <svg viewBox="0 0 24 24" focusable="false">
                      <path fill="currentColor" d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.019 4.388 11.008 10.125 11.854v-8.385H7.078v-3.469h3.047V9.429c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.491 0-1.956.925-1.956 1.874v2.251h3.328l-.532 3.469h-2.796v8.385C19.612 23.081 24 18.092 24 12.073Z" />
                    </svg>
                  )}
                </span>
                <span className="footer-contact-copy"><small>{item.label}</small><strong>{item.value}</strong></span>
              </a>
            ))}
          </div>
        </section>

        <div className="footer-bottom">
          <p>© 2026 Kim Liên. All rights reserved.</p>
          <p><Star size={16} fill="currentColor" aria-hidden="true" /> Cùng nhau kiến tạo những giải pháp tốt hơn.</p>
        </div>
      </div>
    </footer>
  )
}

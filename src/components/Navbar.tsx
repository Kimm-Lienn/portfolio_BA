import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { navigation } from '../data/navigation'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 24)
    updateScrolled()
    window.addEventListener('scroll', updateScrolled, { passive: true })
    return () => window.removeEventListener('scroll', updateScrolled)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuToggleRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  return (
    <header
      className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}
      ref={headerRef}
    >
      <Link className="brand" to="/#home" aria-label="Kim Liên, về đầu trang">
        <span className="brand-mark">KL</span>
        <span className="brand-copy">
          <strong>Kim Liên</strong>
          <small>Portfolio · IT BA</small>
        </span>
      </Link>
      <button
        className="menu-toggle"
        ref={menuToggleRef}
        type="button"
        aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav
        id="main-navigation"
        className={`main-nav${menuOpen ? ' nav-open' : ''}`}
        aria-label="Điều hướng chính"
      >
        {navigation.map(({ label, id, path }) => {
          const isActive = id === 'projects'
            ? location.pathname.startsWith('/projects')
            : location.pathname === path
          return (
            <Link
              key={id}
              className={isActive ? 'nav-link active' : 'nav-link'}
              aria-current={isActive ? 'page' : undefined}
              to={path}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          )
        })}
        <Link className="nav-cta" to="/contact" onClick={() => setMenuOpen(false)}>
          Kết nối <ArrowUpRight size={15} />
        </Link>
      </nav>
    </header>
  )
}

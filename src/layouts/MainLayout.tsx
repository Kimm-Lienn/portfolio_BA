import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import HeroBackground from '../components/HeroBackground'

function ScrollToHash() {
  const { pathname, hash } = useLocation()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        const sectionId = decodeURIComponent(hash.slice(1))
        document.getElementById(sectionId)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    })
    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash, reduceMotion])

  return null
}

export default function MainLayout() {
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()
  const isHome = pathname === '/'

  return (
    <div className={`site-shell${isHome ? '' : ' inner-page'}`}>
      <HeroBackground global />
      <ScrollToHash />
      <Navbar />
      <motion.main
        key={pathname}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.24, ease: 'easeOut' }}
      >
        <Outlet />
      </motion.main>
      {pathname !== '/contact' && <Footer />}
    </div>
  )
}

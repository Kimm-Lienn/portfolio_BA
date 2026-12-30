import { motion, useReducedMotion, useSpring } from 'framer-motion'
import {
  GraduationCap,
  Package,
  Sparkles,
  UserRound,
  Workflow,
} from 'lucide-react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import CVStatusButton from '../components/CVStatusButton'
import HeroBackground from '../components/HeroBackground'
import MiniPlanet from '../components/MiniPlanet'
import avatarImage from '../assets/avatar.jpg'

export default function HeroSection() {
  const reduceMotion = useReducedMotion()
  const rotateX = useSpring(0, { stiffness: 140, damping: 22 })
  const rotateY = useSpring(0, { stiffness: 140, damping: 22 })

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return

    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    rotateX.set(-y * 8)
    rotateY.set(x * 8)
  }

  const resetTilt = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <>
      <section className="hero-section" id="home" data-section>
        <HeroBackground />
        <div className="hero-inner content-width">
          <div className="hero-copy">
            <motion.p
              className="eyebrow hero-eyebrow"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.08 }}
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>XIN CHÀO, MÌNH LÀ {profile.name.toUpperCase()}</span>
            </motion.p>
            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.12 }}
            >
              {profile.headlineLines[0]}
              {' '}
              <span>{profile.headlineLines[1]}</span>
              <i className="hero-title-swoosh" aria-hidden="true" />
            </motion.h1>
            <motion.p
              className="hero-statement"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.22 }}
            >
              Kết nối nhu cầu nghiệp vụ
              <br className="desktop-break" /> với giải pháp công nghệ.
            </motion.p>
            <motion.p
              className="hero-description"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.52, delay: 0.3 }}
            >
              Sinh viên năm cuối ngành Kỹ thuật phần mềm, nuôi dưỡng tư duy phân tích và học cách biến nhu cầu
              người dùng thành yêu cầu rõ ràng.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link className="button button-primary" to="/projects">
                Xem dự án
              </Link>
              <CVStatusButton className="button button-outline" label="Tải CV" />
            </motion.div>
          </div>

          <motion.div
            className="hero-art"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, x: 16 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="hero-art-scene"
              style={{ rotateX, rotateY, transformPerspective: 1100 }}
              onPointerMove={handlePointerMove}
              onPointerLeave={resetTilt}
            >
              <div className="hero-portrait-orbit" aria-hidden="true">
                <span className="hero-first-planet-orbit">
                  <svg className="hero-mini-planet-path" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <MiniPlanet
                      className="hero-mini-planet-motion"
                      depthClassName="hero-mini-planet-depth hero-mini-planet-depth-first"
                      idPrefix="hero-first-planet"
                      path="M100 50 A50 50 0 1 0 0 50 A50 50 0 1 0 100 50"
                      duration="12s"
                      scale={0.22}
                    />
                  </svg>
                </span>
                <span className="hero-mini-planet-orbit">
                  <svg className="hero-mini-planet-path" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <MiniPlanet
                      className="hero-mini-planet-motion"
                      depthClassName="hero-mini-planet-depth"
                      idPrefix="hero-second-planet"
                      path="M100 50 A50 50 0 1 1 0 50 A50 50 0 1 1 100 50"
                      duration="10s"
                      scale={0.22}
                    />
                  </svg>
                </span>
              </div>
              <div className="hero-orbit-labels" aria-hidden="true">
                <span className="hero-orbit-node orbit-node-process"><Workflow size={17} /><span>Quy trình</span></span>
              </div>
              <div className="hero-portrait-shell">
                <img
                  className="hero-portrait"
                  src={avatarImage}
                  alt="Ảnh chân dung Kim Liên"
                  width={440}
                  height={550}
                />
                <div className="hero-portrait-identity">
                  <span className="hero-identity-icon" aria-hidden="true">
                    <UserRound size={20} />
                  </span>
                  <span className="hero-identity-copy">
                    <strong>{profile.name}</strong>
                    <span>{profile.role}</span>
                  </span>
                </div>
              </div>
              <div className="hero-badge hero-badge-student">
                <GraduationCap size={17} />
                <span>Sinh viên Kỹ thuật phần mềm</span>
              </div>
              <div className="hero-badge hero-badge-product">
                <Package size={17} />
                <span>Sản phẩm</span>
              </div>
              <div className="hero-badge hero-badge-approach">
                <span>Hỏi · Làm rõ · Kết nối</span>
              </div>
              <p className="art-caption">Bắt đầu bằng sự tò mò và tinh thần học hỏi.</p>
            </motion.div>
          </motion.div>
        </div>
        <Link className="scroll-cue" to="/about"><span /> Khám phá thêm</Link>
      </section>
    </>
  )
}

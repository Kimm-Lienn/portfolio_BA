import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BookOpen, Check, Download, FileText, Sparkles, X } from 'lucide-react'
import { profile } from '../data/profile'

type CVStatusButtonProps = {
  className: string
  label: string
}

export default function CVStatusButton({ className, label }: CVStatusButtonProps) {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const cvPath = profile.cvPath.trim()
  const hasCv = cvPath.length > 0 && !cvPath.startsWith('TODO:')

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = ''
    }
  }, [open])

  if (hasCv) {
    return (
      <a className={className} href={cvPath} download>
        {label} <Download size={16} />
      </a>
    )
  }

  return (
    <>
      <button className={className} type="button" onClick={() => setOpen(true)}>
        {label} <Download size={16} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setOpen(false)
            }}
          >
            <motion.div
              className="preview-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cv-modal-title"
              initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.99 }}
              transition={{ duration: reduceMotion ? 0 : 0.24 }}
            >
              <div className="modal-top">
                <div className="modal-icon"><FileText size={19} /></div>
                <button type="button" className="modal-close" aria-label="Đóng" onClick={() => setOpen(false)}><X size={19} /></button>
              </div>
              <span className="modal-kicker">Chưa có tệp đính kèm</span>
              <h2 id="cv-modal-title">CV của Kim Liên</h2>
              <p className="modal-context">Trạng thái tài liệu</p>
              <div className="modal-notice"><Sparkles size={16} /><span>HƯỚNG DẪN CẬP NHẬT TỆP</span></div>
              <div className="template-preview">
                <p>CV chưa được thêm vào website. Sau khi chuẩn bị file, đặt PDF tại public/CV_LeThiKimLien_IT_BA_Intern.pdf rồi cập nhật cvPath trong src/data/profile.ts để bật tải xuống.</p>
                <div className="cv-file-hint"><Download size={17} /><span><strong>public/CV_LeThiKimLien_IT_BA_Intern.pdf</strong><small>PDF · Thay bằng CV của bạn</small></span></div>
              </div>
              <div className="modal-actions">
                <button className="button button-dark" type="button" onClick={() => setOpen(false)}>Đã hiểu <Check size={16} /></button>
                <span><BookOpen size={15} /> Portfolio học tập · EcoBook</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

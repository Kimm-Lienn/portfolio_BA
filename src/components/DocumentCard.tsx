import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, BookOpen, Check, FileText, Sparkles, X } from 'lucide-react'
import { documents } from '../data/documents'

type DocumentItem = (typeof documents)[number]['items'][number]

type DocumentCardProps = {
  category: string
  item: DocumentItem
}

export default function DocumentCard({ category, item: [title, description] }: DocumentCardProps) {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()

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

  return (
    <>
      <article className="document-row">
        <span className="document-file-icon"><FileText size={16} /></span>
        <div className="document-info"><h4>{title}</h4><p>{description}</p></div>
        <span className="template-label">Chưa cập nhật</span>
        <button
          type="button"
          className="doc-open"
          aria-label={`Xem khung ${title}`}
          onClick={() => setOpen(true)}
        >
          <ArrowUpRight size={17} />
        </button>
      </article>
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
              aria-labelledby="document-modal-title"
              initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.99 }}
              transition={{ duration: reduceMotion ? 0 : 0.24 }}
            >
              <div className="modal-top">
                <div className="modal-icon"><FileText size={19} /></div>
                <button type="button" className="modal-close" aria-label="Đóng" onClick={() => setOpen(false)}><X size={19} /></button>
              </div>
              <span className="modal-kicker">{category}</span>
              <h2 id="document-modal-title">{title}</h2>
              <p className="modal-context">EcoBook · Dự án học tập</p>
              <div className="modal-notice"><Sparkles size={16} /><span>KHUNG THAM KHẢO · CHƯA PHẢI TÀI LIỆU HOÀN THIỆN</span></div>
              <div className="template-preview">
                <p>{description}</p>
                <div className="template-outline">
                  <span className="outline-label">GỢI Ý CẤU TRÚC</span>
                  <div><span>01</span><strong>Bối cảnh & mục tiêu</strong><small>Mục tiêu tài liệu và bối cảnh sử dụng</small></div>
                  <div><span>02</span><strong>Phạm vi & giả định</strong><small>Phạm vi và các điểm cần xác nhận</small></div>
                  <div><span>03</span><strong>Nội dung cần xác nhận</strong><small>Nội dung mẫu cần bổ sung từ dự án thực tế</small></div>
                </div>
                <p className="template-footnote">Chưa có file PDF hoặc tài liệu dự án đính kèm. Hãy thay nội dung mẫu bằng tài liệu đã được kiểm chứng trước khi công bố.</p>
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

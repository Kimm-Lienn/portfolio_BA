import { ChevronRight, Compass, Database, FileText, Layers, LayoutGrid, Workflow } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import DocumentCard from '../components/DocumentCard'
import { documents } from '../data/documents'

const groupIcons = {
  requirement: FileText,
  modeling: Workflow,
  process: Compass,
  design: LayoutGrid,
  specification: Layers,
  database: Database,
}

export default function DocumentsSection() {
  return (
    <section className="section section-documents" id="documents" data-section>
      <div className="content-width">
        <Reveal>
          <SectionTitle
            className="docs-heading"
            eyebrow="TÀI LIỆU PHÂN TÍCH NGHIỆP VỤ"
            title="Thể hiện tư duy"
            accent="qua tài liệu."
          >
            <div className="docs-notice">
              <span><FileText size={17} /></span>
              <p><strong>Xem trước bản mẫu</strong><br />Các thẻ mở khung nội dung để tham khảo — chưa phải tài liệu dự án đã hoàn thiện.</p>
            </div>
          </SectionTitle>
        </Reveal>
        <div className="document-groups">
          {documents.map((group, index) => {
            const GroupIcon = groupIcons[group.icon]
            return (
              <Reveal className="document-group" key={group.category} delay={index * 0.04}>
                <div className="document-group-heading">
                  <span className={`doc-group-icon doc-icon-${index + 1}`}><GroupIcon size={18} /></span>
                  <div><h3>{group.category}</h3><span>{String(group.items.length).padStart(2, '0')} bản mẫu học tập</span></div>
                  <ChevronRight className="group-chevron" size={18} />
                </div>
                <div className="document-list">
                  {group.items.map((item) => (
                    <DocumentCard category={group.category} item={item} key={item[0]} />
                  ))}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

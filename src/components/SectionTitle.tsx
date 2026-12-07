import type { ReactNode } from 'react'

type SectionTitleProps = {
  eyebrow?: string
  title: string
  accent?: string
  description?: string
  className?: string
  descriptionClassName?: string
  children?: ReactNode
}

export default function SectionTitle({
  eyebrow,
  title,
  accent,
  description,
  className = '',
  descriptionClassName = '',
  children,
}: SectionTitleProps) {
  return (
    <div className={`section-heading ${className}`.trim()}>
      <div>
        {eyebrow && <p className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</p>}
        <h2>{title}{accent && <><br /><span>{accent}</span></>}</h2>
      </div>
      {description && <p className={descriptionClassName}>{description}</p>}
      {children}
    </div>
  )
}

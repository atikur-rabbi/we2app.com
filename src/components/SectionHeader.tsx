import type { ReactNode } from 'react'

type Props = {
  eyebrow?: string
  title: ReactNode
  lead?: ReactNode
  align?: 'center' | 'left'
  variant?: 'pill' | 'plain'
}

export default function SectionHeader({ eyebrow, title, lead, align = 'center', variant = 'pill' }: Props) {
  return (
    <div className={`section-header align-${align}`} data-reveal>
      {eyebrow ? <span className={`eyebrow${variant === 'plain' ? ' plain' : ''}`}>{eyebrow}</span> : null}
      <h2>{title}</h2>
      {lead ? <p className="section-lead">{lead}</p> : null}
    </div>
  )
}

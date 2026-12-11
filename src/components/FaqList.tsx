import { ChevronDown } from 'lucide-react'

type Props = {
  items: { q: string; a: string }[]
  openFirst?: boolean
}

export default function FaqList({ items, openFirst = false }: Props) {
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <details key={item.q} className="faq-item" open={openFirst && index === 0} data-reveal>
          <summary>
            {item.q}
            <ChevronDown size={17} aria-hidden="true" />
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  )
}

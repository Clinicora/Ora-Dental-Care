import { useState } from 'react'
import type { FaqItem } from '../../content/types'
import { useLanguage } from '../../i18n/language'
import { Icon } from './Icon'

type Props = {
  items: FaqItem[]
  initialOpen?: number | null
  idPrefix?: string
}

export function FaqAccordion({ items, initialOpen = 0, idPrefix = 'faq' }: Props) {
  const { t } = useLanguage()
  const [openIndex, setOpenIndex] = useState<number | null>(initialOpen)

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const buttonId = `${idPrefix}-button-${index}`
        const panelId = `${idPrefix}-panel-${index}`

        return (
          <div key={item.question.en} className={`accordion__item${isOpen ? ' is-open' : ''}`}>
            <h3 className="accordion__heading">
              <button
                type="button"
                id={buttonId}
                className="accordion__button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{t(item.question)}</span>
                <span className="accordion__toggle" aria-hidden="true">
                  <Icon name={isOpen ? 'minus' : 'plus'} size={20} />
                </span>
              </button>
            </h3>
            <div
              className="accordion__panel"
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
            >
              <div className="accordion__panel-inner" inert={!isOpen}>
                <p>{t(item.answer)}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

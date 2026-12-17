import { useCallback, useEffect, useRef, useState } from 'react'
import type { FocusEvent, PointerEvent, UIEvent } from 'react'
import { testimonials, testimonialsSection } from '../../content/home'
import { placeholders } from '../../content/site'
import { useLanguage } from '../../i18n/language'
import { Icon } from './Icon'

const AUTO_ADVANCE_MS = 20_000

export function Testimonials() {
  const { dir, t } = useLanguage()
  const trackRef = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [isPageVisible, setIsPageVisible] = useState(() => !document.hidden)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  const scrollToSlide = useCallback((target: number) => {
    const track = trackRef.current
    if (!track) return
    const slide = track.children[target] as HTMLElement | undefined
    if (!slide) return

    // Scroll only the horizontal track so auto-advancing never moves the page.
    const trackRect = track.getBoundingClientRect()
    const slideRect = slide.getBoundingClientRect()
    const delta =
      getComputedStyle(track).direction === 'rtl'
        ? slideRect.right - trackRect.right
        : slideRect.left - trackRect.left

    track.scrollTo({ left: track.scrollLeft + delta, behavior: 'smooth' })
    setIndex(target)
  }, [])

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setPrefersReducedMotion(query.matches)
    query.addEventListener('change', updatePreference)
    return () => query.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    const updateVisibility = () => setIsPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', updateVisibility)
    return () => document.removeEventListener('visibilitychange', updateVisibility)
  }, [])

  useEffect(() => {
    if (!isPageVisible || isHovered || isFocused || prefersReducedMotion) return

    const timer = window.setTimeout(() => {
      const track = trackRef.current
      if (!track) return

      const atEnd = Math.abs(track.scrollLeft) + track.clientWidth >= track.scrollWidth - 1
      scrollToSlide(atEnd ? 0 : Math.min(index + 1, testimonials.length - 1))
    }, AUTO_ADVANCE_MS)

    return () => window.clearTimeout(timer)
  }, [index, isFocused, isHovered, isPageVisible, prefersReducedMotion, scrollToSlide])

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') setIsHovered(true)
  }

  const handlePointerLeave = () => setIsHovered(false)

  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).matches(':focus-visible')) setIsFocused(true)
  }

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const nextFocused = event.relatedTarget as Node | null
    if (!nextFocused || !event.currentTarget.contains(nextFocused)) setIsFocused(false)
  }

  const onScroll = (event: UIEvent<HTMLUListElement>) => {
    const track = event.currentTarget
    const firstSlide = track.firstElementChild as HTMLElement | null
    if (!firstSlide) return
    const width = firstSlide.getBoundingClientRect().width
    if (!width) return
    const next = Math.round(Math.abs(track.scrollLeft) / width)
    if (next !== index) setIndex(Math.min(next, testimonials.length - 1))
  }

  const step = (direction: 1 | -1) => {
    const target = Math.min(Math.max(index + direction, 0), testimonials.length - 1)
    scrollToSlide(target)
  }

  const prevIcon = dir === 'rtl' ? 'chevronRight' : 'chevronLeft'
  const nextIcon = dir === 'rtl' ? 'chevronLeft' : 'chevronRight'

  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section-heading section-heading--center">
          <p className="badge">
            <Icon name="chat" size={16} />
            <span>{t(testimonialsSection.badge)}</span>
          </p>
          <h2 id="testimonials-title" className="section-heading__title">
            {t(testimonialsSection.title.lead)}{' '}
            <span className="accent">{t(testimonialsSection.title.accent)}</span>
          </h2>
          <p className="section-heading__lead">{t(testimonialsSection.lead)}</p>
          <p className="section-note">{t(placeholders.testimonials)}</p>
        </div>

        <div
          className="testimonials__carousel"
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onFocus={handleFocus}
          onBlur={handleBlur}
        >
          <button
            type="button"
            className="carousel-arrow carousel-arrow--prev"
            onClick={() => step(-1)}
            aria-label={dir === 'rtl' ? 'التالي' : 'Previous testimonial'}
            aria-disabled={index === 0}
            disabled={index === 0}
          >
            <Icon name={prevIcon} size={20} />
          </button>

          <ul className="testimonials__track" ref={trackRef} onScroll={onScroll} tabIndex={0}>
            {testimonials.map((item, itemIndex) => {
              const rating = Math.max(0, Math.min(5, Math.round(item.rating)))
              const ratingLabel = t({
                ar: `${rating} من 5 نجوم`,
                en: `${rating} out of 5 stars`,
              })

              return (
                <li key={item.quote.en} className="testimonial-slide">
                  <article className="testimonial">
                    <span className="testimonial__mark" aria-hidden="true">
                      <Icon name="quote" size={22} />
                    </span>
                    <p className="testimonial__text" dir="auto">{t(item.quote)}</p>
                    <footer className="testimonial__footer">
                      <div className="testimonial__rating" role="img" aria-label={ratingLabel}>
                        {Array.from({ length: 5 }, (_, starIndex) => (
                          <Icon
                            key={starIndex}
                            name={starIndex < rating ? 'starSolid' : 'star'}
                            size={18}
                          />
                        ))}
                      </div>
                      <div className="testimonial__author">
                        <span className="avatar" aria-hidden="true">
                          <Icon name="users" size={18} />
                        </span>
                        <span>
                          <strong dir="auto">{t(item.name)}</strong>
                          <span className="testimonial__role">{t(item.role)}</span>
                        </span>
                      </div>
                    </footer>
                    <span className="testimonial__index" aria-hidden="true">
                      {String(itemIndex + 1).padStart(2, '0')}
                    </span>
                  </article>
                </li>
              )
            })}
          </ul>

          <button
            type="button"
            className="carousel-arrow carousel-arrow--next"
            onClick={() => step(1)}
            aria-label={dir === 'rtl' ? 'السابق' : 'Next testimonial'}
            aria-disabled={index === testimonials.length - 1}
            disabled={index === testimonials.length - 1}
          >
            <Icon name={nextIcon} size={20} />
          </button>
        </div>

        <div className="carousel-dots" role="group" aria-label={t(testimonialsSection.badge)}>
          {testimonials.map((item, dotIndex) => (
            <button
              key={item.quote.en}
              type="button"
              className={`carousel-dot${dotIndex === index ? ' is-active' : ''}`}
              onClick={() => scrollToSlide(dotIndex)}
              aria-label={`${dotIndex + 1}`}
              aria-current={dotIndex === index ? 'true' : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

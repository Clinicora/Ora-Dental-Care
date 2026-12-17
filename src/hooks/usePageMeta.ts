import { useEffect } from 'react'
import type { Localized } from '../content/types'
import { useLanguage } from '../i18n/language'

function setMetaDescription(content: string) {
  let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (!tag) {
    tag = document.createElement('meta')
    tag.name = 'description'
    document.head.appendChild(tag)
  }
  tag.content = content
}

function setMetaProperty(property: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('property', property)
    document.head.appendChild(tag)
  }
  tag.content = content
}

/** Keeps the document title and description in sync with the active language. */
export function usePageMeta(title: Localized, description: Localized) {
  const { lang, t } = useLanguage()

  useEffect(() => {
    const localizedTitle = t(title)
    const localizedDescription = t(description)
    document.title = localizedTitle
    setMetaDescription(localizedDescription)
    setMetaProperty('og:title', localizedTitle)
    setMetaProperty('og:description', localizedDescription)
    // lang is a dependency so the metadata refreshes when the language changes.
  }, [lang, t, title, description])
}

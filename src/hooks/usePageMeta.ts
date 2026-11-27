import { useEffect } from 'react'
import { siteConfig } from '../config/site.ts'
import { useI18n } from '../i18n/useI18n.ts'

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attribute}="${key}"]`
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let element = document.head.querySelector('link[rel="canonical"]')
  if (!href) {
    element?.remove()
    return
  }
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', 'canonical')
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

export function usePageMeta(title: string, description: string, robots = 'index,follow') {
  const { locale } = useI18n()

  useEffect(() => {
    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', robots)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:site_name', siteConfig.name)
    upsertMeta('property', 'og:locale', locale === 'en' ? 'en_US' : 'pt_BR')
    const canonical = siteConfig.siteUrl ? `${siteConfig.siteUrl}${window.location.pathname}` : ''
    upsertCanonical(canonical)
  }, [title, description, robots, locale])
}

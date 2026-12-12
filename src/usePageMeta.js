import { useEffect } from 'react'

const SITE = 'https://exorasol.com'
const NAME = 'Exora Solutions'
const DEFAULT_IMAGE = `${SITE}/images/3183150.jpg`

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    const [key, keyValue] = selector.replace('meta[', '').replace(']', '').split('=')
    el.setAttribute(key, keyValue.replace(/"/g, ''))
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export default function usePageMeta({ title, description, path = '/' }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${NAME}` : `${NAME} | One Partner. Multiple Solutions. Measurable Results.`
    const url = `${SITE}${path}`
    const desc = description || 'Exora Solutions is a business solutions, technology and consulting company delivering measurable results.'

    document.title = fullTitle
    setMeta('meta[name="description"]', 'content', desc)
    setMeta('meta[property="og:title"]', 'content', fullTitle)
    setMeta('meta[property="og:description"]', 'content', desc)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[property="og:image"]', 'content', DEFAULT_IMAGE)
    setMeta('meta[name="twitter:title"]', 'content', fullTitle)
    setMeta('meta[name="twitter:description"]', 'content', desc)
    setMeta('meta[name="twitter:image"]', 'content', DEFAULT_IMAGE)
    setLink('canonical', url)
  }, [title, description, path])
}

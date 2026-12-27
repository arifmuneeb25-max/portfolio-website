import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import pageMeta from '../data/pageMeta.json'

const pages: Record<string, { title: string; description: string }> = pageMeta

/**
 * Keeps the browser tab title, description and canonical address right when a
 * visitor moves between pages inside the site. The first page someone opens
 * already has them in its HTML: vite.config.ts writes one HTML file per page
 * from the same src/data/pageMeta.json.
 */
export default function PageHead() {
  const { pathname } = useLocation()

  useEffect(() => {
    const path = pathname.toLowerCase().replace(/\/+$/, '') || '/'
    const known = pages[path]
    const { title, description } = known ?? pages['/']

    document.title = title
    const setMeta = (selector: string, content: string) =>
      document.head.querySelector(selector)?.setAttribute('content', content)
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!known) {
      canonical?.remove()
      return
    }
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = `https://muneebarifai.com${path}`
  }, [pathname])

  return null
}

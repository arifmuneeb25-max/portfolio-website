import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import pageMeta from './src/data/pageMeta.json'

type Meta = { title: string; description: string }

const site = 'https://muneebarifai.com'
const pages: Record<string, Meta> = pageMeta

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** index.html with its title, description and canonical swapped. No canonical when path is null. */
function withHead(html: string, { title, description }: Meta, path: string | null) {
  const swap = (pattern: RegExp, value: string) => {
    if (!pattern.test(html)) throw new Error(`page heads: ${pattern} not found in index.html`)
    html = html.replace(pattern, () => value)
  }
  const t = escapeHtml(title)
  const d = escapeHtml(description)
  swap(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
  swap(/<meta\s+name="description"[^>]*>/, `<meta name="description" content="${d}" />`)
  swap(/<meta\s+property="og:title"[^>]*>/, `<meta property="og:title" content="${t}" />`)
  swap(/<meta\s+property="og:description"[^>]*>/, `<meta property="og:description" content="${d}" />`)
  swap(/<link\s+rel="canonical"[^>]*>/, path ? `<link rel="canonical" href="${site}${path}" />` : '')
  return html
}

/**
 * Writes one HTML file per page, so Google and link previews get each page's own
 * title, description and canonical address without running any script. All of them
 * load the same app. Wording lives in src/data/pageMeta.json.
 *
 * work/more.html keeps old /work/more links working. 404.html is what Cloudflare
 * Pages serves for an unknown address (it would otherwise serve the home page).
 */
function pageHeads(): Plugin {
  return {
    name: 'page-heads',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const index = bundle['index.html']
      if (!index || index.type !== 'asset') throw new Error('page heads: no index.html in the build')
      const html = String(index.source)
      const emit = (fileName: string, meta: Meta, path: string | null) =>
        this.emitFile({ type: 'asset', fileName, source: withHead(html, meta, path) })

      index.source = withHead(html, pages['/'], '/')
      for (const path of Object.keys(pages)) {
        if (path !== '/') emit(`${path.slice(1)}.html`, pages[path], path)
      }
      emit('work/more.html', pages['/work'], '/work')
      emit('404.html', pages['/'], null)
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), pageHeads()],
})

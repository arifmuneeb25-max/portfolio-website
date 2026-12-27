// Runs on Cloudflare Pages before a page is served. Sends www.muneebarifai.com to
// muneebarifai.com (same path and query) so Google sees one site, not two copies.
// Static files skip this: see public/_routes.json.
export function onRequest(context) {
  const url = new URL(context.request.url)
  if (url.hostname === 'www.muneebarifai.com') {
    url.hostname = 'muneebarifai.com'
    url.protocol = 'https:'
    url.port = ''
    return Response.redirect(url.toString(), 301)
  }
  return context.next()
}

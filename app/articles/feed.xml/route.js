import { SITE_URL, NAME } from '../../site'
import { getSortedArticles } from '../../../content/writing/articles'

export const dynamic = 'force-static'

const escape = (s = '') =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function GET() {
  const items = getSortedArticles()
    .map((a) => {
      const url = `${SITE_URL}/articles/${a.slug}/`
      return `    <item>
      <title>${escape(a.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${a.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escape(a.subtitle ?? a.description)}</description>
${(a.tags ?? []).map((t) => `      <category>${escape(t)}</category>`).join('\n')}
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(NAME)}: Articles</title>
    <link>${SITE_URL}/articles/</link>
    <atom:link href="${SITE_URL}/articles/feed.xml" rel="self" type="application/rss+xml" />
    <description>Technical write-ups on machine learning, computer vision and engineering.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}

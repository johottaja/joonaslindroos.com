import { SITE_URL } from './site'
import { getSortedArticles } from '../content/writing/articles'

export default function sitemap() {
  const articles = getSortedArticles()
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/articles/`, lastModified: articles[0]?.date, changeFrequency: 'monthly', priority: 0.8 },
    ...articles.map((a) => ({
      url: `${SITE_URL}/articles/${a.slug}/`,
      lastModified: a.updated ?? a.date,
      changeFrequency: 'yearly',
      priority: 0.7,
    })),
    ...['/snake/comp/', '/snake/pvp/', '/textspread/'].map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: 'yearly',
      priority: 0.3,
    })),
  ]
}

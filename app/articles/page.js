import Link from 'next/link'
import { getSortedArticles } from '../../content/writing/articles'
import { formatDate } from './format'

export const metadata = {
  title: 'Articles',
  description: 'Technical write-ups on machine learning, computer vision and engineering by Joonas Lindroos.',
  alternates: { canonical: '/articles/' },
  openGraph: { title: 'Articles | Joonas Lindroos', url: '/articles/', images: ['/opengraph-image.jpg'] },
  twitter: { card: 'summary_large_image', title: 'Articles | Joonas Lindroos', images: ['/opengraph-image.jpg'] },
}

export default function ArticlesIndex() {
  const articles = getSortedArticles()

  return (
    <main className="writing-index">
      <h1>Articles</h1>
      <ul>
        {articles.map((a) => (
          <li key={a.slug}>
            <Link href={`/articles/${a.slug}/`} className="writing-index-item">
              {a.cover ? <img src={a.cover} alt="" loading="lazy" /> : null}
              <div>
                <time dateTime={a.date}>{formatDate(a.date)}</time>
                <h2>{a.title}</h2>
                {a.subtitle ?? a.description ? <p>{a.subtitle ?? a.description}</p> : null}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}

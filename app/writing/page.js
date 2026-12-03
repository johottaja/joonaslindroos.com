import Link from 'next/link'
import { getSortedArticles } from '../../content/writing/articles'
import { formatDate } from './format'

export const metadata = {
  title: 'Writing | Joonas Lindroos',
  description: 'Technical write-ups and research by Joonas Lindroos.',
}

export default function WritingIndex() {
  const articles = getSortedArticles()

  return (
    <main className="writing-index">
      <h1>Writing</h1>
      <ul>
        {articles.map((a) => (
          <li key={a.slug}>
            <Link href={`/writing/${a.slug}/`} className="writing-index-item">
              {a.cover ? <img src={a.cover} alt="" loading="lazy" /> : null}
              <div>
                <time dateTime={a.date}>{formatDate(a.date)}</time>
                <h2>{a.title}</h2>
                {a.subtitle ? <p>{a.subtitle}</p> : null}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}

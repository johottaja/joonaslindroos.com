import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { notFound } from 'next/navigation'
import { articles, getArticle } from '../../../content/writing/articles'
import { formatDate } from '../format'
import TableOfContents from '../components/TableOfContents'
import HeroParallax from '../components/HeroParallax'

const DEFAULT_HERO = '/writing/hero.webp'
const humanize = (tag) => tag.replace(/-/g, ' ')

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return {}
  return {
    title: `${article.title} | Joonas Lindroos`,
    description: article.subtitle ?? article.description,
    authors: [{ name: 'Joonas Lindroos' }],
    keywords: article.tags,
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.subtitle ?? article.description,
      publishedTime: article.date,
      url: `https://joonaslindroos.com/writing/${slug}/`,
      images: article.cover ? [article.cover] : undefined,
    },
    twitter: { card: 'summary_large_image', title: article.title },
  }
}

async function readingTime(slug) {
  const src = await readFile(path.join(process.cwd(), 'content/writing', `${slug}.mdx`), 'utf8')
  const words = src
    .replace(/^export .*$/gm, '')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round(words / 230))
}

export default async function ArticlePage({ params }) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) notFound()

  const { default: Content } = await import(`../../../content/writing/${slug}.mdx`)
  const minutes = await readingTime(slug)

  return (
    <article className="article">
      <header className="article-header">
        <HeroParallax src={article.hero ?? DEFAULT_HERO} />
        <div className="article-header-inner">
          {article.tags?.length ? (
            <p className="article-eyebrow">{article.tags.slice(0, 3).map(humanize).join(' · ')}</p>
          ) : null}
          <h1>{article.title}</h1>
          {article.subtitle ? <p className="article-subtitle">{article.subtitle}</p> : null}
          <p className="article-meta">
            <span>Joonas Lindroos</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{minutes} min read</span>
          </p>
        </div>
      </header>

      <div className="article-main">
        <div className="toc-column">
          <TableOfContents />
        </div>
        <div className="article-body">
          <Content />
        </div>
      </div>

      {article.tags?.length ? (
        <footer className="article-footer">
          <ul className="article-tags">
            {article.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </footer>
      ) : null}
    </article>
  )
}

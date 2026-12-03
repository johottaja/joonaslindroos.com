import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { notFound } from 'next/navigation'
import { articles, getArticle } from '../../../content/writing/articles'
import { formatDate } from '../format'
import { personJsonLd, jsonLd, SITE_URL } from '../../site'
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
  const description = article.subtitle ?? article.description
  const image = article.ogImage ?? article.cover
  const images = image ? [{ url: image, alt: article.title }] : undefined
  return {
    title: article.title,
    description,
    authors: [{ name: 'Joonas Lindroos', url: SITE_URL }],
    keywords: article.tags,
    alternates: { canonical: `/articles/${slug}/` },
    openGraph: {
      type: 'article',
      title: article.title,
      description,
      publishedTime: article.date,
      modifiedTime: article.updated ?? article.date,
      authors: [SITE_URL],
      tags: article.tags,
      url: `/articles/${slug}/`,
      images,
    },
    twitter: { card: 'summary_large_image', title: article.title, description, images },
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

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.subtitle ?? article.description,
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    url: `${SITE_URL}/articles/${slug}/`,
    mainEntityOfPage: `${SITE_URL}/articles/${slug}/`,
    image: (article.ogImage ?? article.cover) ? `${SITE_URL}${article.ogImage ?? article.cover}` : undefined,
    keywords: article.tags?.join(', '),
    timeRequired: `PT${minutes}M`,
    author: { '@type': 'Person', name: personJsonLd.name, url: SITE_URL, sameAs: personJsonLd.sameAs },
  }

  return (
    <article className="article">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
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

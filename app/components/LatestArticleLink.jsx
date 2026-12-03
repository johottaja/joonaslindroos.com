import Link from 'next/link'
import { getSortedArticles } from '../../content/writing/articles'

// Lives outside <Hero>: the hero is stacked at a negative z-index, which makes its children unclickable.
export default function LatestArticleLink() {
  const article = getSortedArticles()[0]
  if (!article) return null

  return (
    <Link
      href={`/articles/${article.slug}/`}
      className="group absolute top-[72px] right-4 left-4 sm:left-auto z-40 flex items-center gap-3 max-w-md rounded-full bg-black/55 backdrop-blur-md border border-white/15 pl-2 pr-4 py-2 text-white hover:bg-black/70 hover:border-white/30 transition-colors animate-[hero-pill-in_0.9s_ease-out_0.6s_both]"
    >
      <span className="shrink-0 rounded-full bg-white text-black font-newamsterdam tracking-wider text-sm px-3 py-1">New article</span>
      <span className="truncate font-sans text-sm">{article.title}</span>
      <span aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1">→</span>
    </Link>
  )
}

import Link from 'next/link'
import { getSortedArticles } from '../../content/writing/articles'
import { formatDate } from '@/articles/format'

const SHOWN = 3

export default function ArticlesSection() {
  const all = getSortedArticles()
  if (all.length === 0) return null
  const [lead, ...rest] = all.slice(0, SHOWN)

  return (
    <section id="articles" aria-labelledby="articles-heading" className="relative bg-neutral-950 px-4 pt-16 pb-32 md:pb-44 font-sans">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-16">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">Articles</p>
            <h2 id="articles-heading" className="mt-3 font-newamsterdam text-5xl md:text-7xl tracking-wider text-white">
              Notes from the climb
            </h2>
          </div>
          <Link href="/articles/" className="shrink-0 pb-2 text-sm text-white/60 hover:text-white transition-colors">
            All articles <span aria-hidden="true">→</span>
          </Link>
        </div>

        <Link
          href={`/articles/${lead.slug}/`}
          className="group mt-12 grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] hover:border-white/25 transition-colors md:grid-cols-[1.15fr_1fr]"
        >
          {lead.cover ? (
            <div className="relative aspect-[16/9] md:aspect-auto md:min-h-72 overflow-hidden">
              <img src={lead.cover} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            </div>
          ) : null}
          <div className="flex flex-col justify-center gap-3 p-6 md:p-8">
            <time dateTime={lead.date} className="text-xs text-white/50">{formatDate(lead.date)}</time>
            <h3 className="text-xl md:text-2xl font-semibold leading-snug text-white">{lead.title}</h3>
            {lead.description ? <p className="leading-relaxed text-white/65">{lead.description}</p> : null}
            <span className="mt-2 text-sm text-white/80 group-hover:text-white transition-colors">
              Read article <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </span>
          </div>
        </Link>

        {rest.length ? (
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {rest.map(a => (
              <li key={a.slug}>
                <Link href={`/articles/${a.slug}/`} className="group flex h-full flex-col gap-2 rounded-2xl border border-white/10 p-6 hover:border-white/25 transition-colors">
                  <time dateTime={a.date} className="text-xs text-white/50">{formatDate(a.date)}</time>
                  <h3 className="text-lg font-semibold leading-snug text-white">{a.title}</h3>
                  {a.description ? <p className="text-sm leading-relaxed text-white/65">{a.description}</p> : null}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}

import Link from 'next/link'
import Video from './Video'

/*
 * Building blocks usable inside any article .mdx file, without importing them.
 *
 * Layout widths (articles use a 3-track grid, see article.css):
 *   default -> reading column (~680px)
 *   "wide"  -> breaks out to ~1040px
 *   "full"  -> edge to edge
 * Any element can opt in with className="wide" or className="full",
 * including raw HTML you write directly in the .mdx file.
 */

export function Figure({ src, alt = '', width, height, size, children, className = '', imgClassName = '' }) {
  return (
    <figure className={[size, className].filter(Boolean).join(' ')}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className={imgClassName} />
      {children ? <figcaption>{children}</figcaption> : null}
    </figure>
  )
}

/** Iframe embed (YouTube, CodePen, an interactive demo hosted on this site, ...). */
export function Embed({ src, title, aspect = '16 / 9', size, children }) {
  return (
    <figure className={size}>
      <iframe src={src} title={title} loading="lazy" allowFullScreen style={{ aspectRatio: aspect }} />
      {children ? <figcaption>{children}</figcaption> : null}
    </figure>
  )
}

export function Callout({ title, children }) {
  return (
    <aside className="callout">
      {title ? <p className="callout-title">{title}</p> : null}
      {children}
    </aside>
  )
}

function SmartLink({ href = '', ...props }) {
  if (href.startsWith('/') || href.startsWith('#')) return <Link href={href} {...props} />
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
}

export const articleComponents = {
  a: SmartLink,
  Figure,
  Video,
  Embed,
  Callout,
}
